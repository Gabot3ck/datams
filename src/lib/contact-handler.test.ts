import { describe, expect, it, vi } from 'vitest';
import { handleContact, type ContactEnv } from './contact-handler';

const env: ContactEnv = {
  TURNSTILE_SECRET_KEY: 'secret',
  RESEND_API_KEY: 're_test',
  CONTACT_TO: 'oficina@example.com',
  CONTACT_FROM: "Data's & Multiservices <web@example.com>",
};

const validFields: Record<string, string> = {
  lang: 'es',
  name: 'María José Pérez',
  email: 'maria@example.com',
  country: 'US',
  phone: '(702) 555-1234',
  subject: 'taxes-personal',
  message: 'Quiero declarar mis taxes de este año. <b>gracias</b>',
  policy: 'on',
  'cf-turnstile-response': 'token-ok',
  company: '',
};

const request = (fields: Record<string, string>) =>
  new Request('https://example.com/api/contact', {
    method: 'POST',
    headers: { 'CF-Connecting-IP': '203.0.113.7' },
    body: new URLSearchParams(fields),
  });

/** fetch falso: Turnstile y Resend responden según lo indicado. */
function fakeFetch({ turnstile = true, resend = 200 } = {}) {
  return vi.fn(async (url: string | URL | Request, _init?: RequestInit) => {
    const u = String(url);
    if (u.includes('turnstile')) return Response.json({ success: turnstile });
    if (u.includes('resend')) return new Response('{}', { status: resend });
    throw new Error(`URL inesperada: ${u}`);
  });
}

describe('handleContact', () => {
  it('verifica Turnstile y envía el correo con Resend', async () => {
    const f = fakeFetch();
    const res = await handleContact(request(validFields), env, f);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });

    const [tsUrl, tsInit] = f.mock.calls[0] as [string, RequestInit];
    expect(tsUrl).toContain('challenges.cloudflare.com/turnstile');
    const tsBody = tsInit.body as FormData;
    expect(tsBody.get('secret')).toBe('secret');
    expect(tsBody.get('response')).toBe('token-ok');
    expect(tsBody.get('remoteip')).toBe('203.0.113.7');

    const [rsUrl, rsInit] = f.mock.calls[1] as [string, RequestInit];
    expect(rsUrl).toBe('https://api.resend.com/emails');
    expect((rsInit.headers as Record<string, string>).Authorization).toBe('Bearer re_test');
    const mail = JSON.parse(String(rsInit.body));
    expect(mail.to).toEqual(['oficina@example.com']);
    expect(mail.reply_to).toBe('maria@example.com');
    expect(mail.subject).toContain('Taxes personales');
    expect(mail.text).toContain('+17025551234');
    // El HTML escapa lo que escribió la persona
    expect(mail.html).toContain('&lt;b&gt;gracias&lt;/b&gt;');
    expect(mail.html).not.toContain('<b>gracias</b>');
  });

  it('devuelve 400 con los errores por campo y no llama a Turnstile ni a Resend', async () => {
    const f = fakeFetch();
    const res = await handleContact(request({ ...validFields, email: 'x', phone: '12' }), env, f);
    expect(res.status).toBe(400);
    const body = (await res.json()) as { ok: boolean; errors: Record<string, string> };
    expect(body.ok).toBe(false);
    expect(Object.keys(body.errors).sort()).toEqual(['email', 'phone']);
    expect(f).not.toHaveBeenCalled();
  });

  it('responde los errores en inglés si lang=en', async () => {
    const res = await handleContact(request({ ...validFields, lang: 'en', name: 'Ana' }), env, fakeFetch());
    const body = (await res.json()) as { errors: Record<string, string> };
    expect(body.errors.name).toMatch(/first and last name/);
  });

  it('envía aunque la casilla de privacidad (opcional) no esté marcada', async () => {
    const res = await handleContact(request({ ...validFields, policy: '' }), env, fakeFetch());
    expect(res.status).toBe(200);
  });

  it('rechaza si Turnstile falla (403) sin enviar el correo', async () => {
    const f = fakeFetch({ turnstile: false });
    const res = await handleContact(request(validFields), env, f);
    expect(res.status).toBe(403);
    expect(f).toHaveBeenCalledTimes(1);
  });

  it('rechaza si falta el token de Turnstile', async () => {
    const f = fakeFetch();
    const res = await handleContact(request({ ...validFields, 'cf-turnstile-response': '' }), env, f);
    expect(res.status).toBe(403);
    expect(f).not.toHaveBeenCalled();
  });

  it('honeypot: si un bot llena "company", responde ok sin enviar nada', async () => {
    const f = fakeFetch();
    const res = await handleContact(request({ ...validFields, company: 'Spam Inc' }), env, f);
    expect(res.status).toBe(200);
    expect(f).not.toHaveBeenCalled();
  });

  it('502 si Resend falla', async () => {
    const res = await handleContact(request(validFields), env, fakeFetch({ resend: 500 }));
    expect(res.status).toBe(502);
    expect(((await res.json()) as { ok: boolean }).ok).toBe(false);
  });

  it('500 si faltan variables de entorno', async () => {
    const res = await handleContact(request(validFields), { ...env, RESEND_API_KEY: '' }, fakeFetch());
    expect(res.status).toBe(500);
  });
});
