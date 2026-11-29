// Lógica del endpoint POST /api/contact (Cloudflare Pages Function: functions/api/contact.ts).
// Separada del entry point para poder testearla con Vitest: recibe `fetch` por parámetro.
//
// Flujo: honeypot → validación (misma regla que el navegador, src/config/contact.ts)
//        → Cloudflare Turnstile → correo con Resend.
import {
  type ContactInput,
  type Lang,
  subjectLabel,
  toE164,
  validateContact,
} from '../config/contact';

export interface ContactEnv {
  /** Secreto de Cloudflare Turnstile (panel de Cloudflare → Turnstile). */
  TURNSTILE_SECRET_KEY: string;
  /** API key de Resend (resend.com → API Keys). */
  RESEND_API_KEY: string;
  /** Correo del negocio que recibe los mensajes. */
  CONTACT_TO: string;
  /** Remitente verificado en Resend, ej. "Data's & Multiservices <web@dominio.com>". */
  CONTACT_FROM: string;
}

type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

const TURNSTILE_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const RESEND_URL = 'https://api.resend.com/emails';

const MSG = {
  es: {
    captcha: 'No pudimos verificar que eres una persona. Recarga la página e inténtalo de nuevo.',
    send: 'No pudimos enviar tu mensaje. Inténtalo de nuevo o llámanos.',
    config: 'El formulario no está disponible en este momento. Por favor, llámanos.',
  },
  en: {
    captcha: "We couldn't verify you're a person. Reload the page and try again.",
    send: "We couldn't send your message. Please try again or call us.",
    config: 'The form is not available right now. Please call us.',
  },
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function handleContact(request: Request, env: ContactEnv, fetchImpl: FetchLike = fetch): Promise<Response> {
  const form = await request.formData();
  const get = (k: string) => String(form.get(k) ?? '').trim();
  const lang: Lang = get('lang') === 'en' ? 'en' : 'es';

  // Honeypot: campo oculto que una persona no ve. Si viene lleno, es un bot:
  // se responde "ok" para no darle pistas, y no se envía nada.
  if (get('company')) return json({ ok: true });

  const data: ContactInput = {
    name: get('name'),
    email: get('email'),
    country: get('country'),
    phone: get('phone'),
    subject: get('subject'),
    message: get('message'),
    policy: get('policy'),
  };
  const { ok, errors } = validateContact(data, lang);
  if (!ok) return json({ ok: false, errors }, 400);

  if (!env.TURNSTILE_SECRET_KEY || !env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    return json({ ok: false, error: MSG[lang].config }, 500);
  }

  const token = get('cf-turnstile-response');
  if (!token) return json({ ok: false, error: MSG[lang].captcha }, 403);
  const verify = new FormData();
  verify.append('secret', env.TURNSTILE_SECRET_KEY);
  verify.append('response', token);
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) verify.append('remoteip', ip);
  const outcome = (await (await fetchImpl(TURNSTILE_URL, { method: 'POST', body: verify })).json()) as { success?: boolean };
  if (!outcome.success) return json({ ok: false, error: MSG[lang].captcha }, 403);

  const subject = subjectLabel(data.subject!, 'es');
  const phone = toE164(data.country!, data.phone!);
  const rows: [string, string][] = [
    ['Nombre', data.name!],
    ['Correo', data.email!],
    ['Teléfono', phone],
    ['Asunto', subject],
    ['Idioma de la página', lang === 'en' ? 'Inglés' : 'Español'],
  ];
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nMensaje:\n${data.message}`;
  const html = `<table cellpadding="4">${rows
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join('')}</table><p><strong>Mensaje:</strong></p><p style="white-space:pre-wrap">${escapeHtml(data.message!)}</p>`;

  const sent = await fetchImpl(RESEND_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      reply_to: data.email,
      subject: `Nuevo mensaje web: ${subject} — ${data.name}`,
      text,
      html,
    }),
  });
  if (!sent.ok) return json({ ok: false, error: MSG[lang].send }, 502);

  return json({ ok: true });
}
