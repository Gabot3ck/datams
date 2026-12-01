import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
import { getContainerRenderer } from '@astrojs/react';
import { describe, expect, it } from 'vitest';
import Page from './contacto.astro';
import { BUSINESS } from '@config/site';

// /contacto → BaseLayout → Navbar → MegaMenu (React client:load).
// El Container necesita el renderer de React registrado o lanza NoMatchingRenderer.
const renderers = await loadRenderers([getContainerRenderer()]);

const render = async () =>
  (await AstroContainer.create({ renderers })).renderToString(Page, {
    request: new Request('http://example.com/contacto'),
  });

describe('/contacto', () => {
  it('un solo <h1> "Contáctanos" en vino y mayúsculas, con el texto debajo', async () => {
    const html = await render();
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1);
    expect(html).toMatch(/<h1[^>]*class="[^"]*text-brand[^"]*uppercase[^"]*"[^>]*>\s*Contáctanos\s*<\/h1>/);
    expect(html).toContain('Déjanos tu mensaje y te respondemos en español.');
    expect(html).toMatch(/<header[^>]*class="[^"]*mx-auto[^"]*text-center/);
  });

  it('formulario y oficina al 50% desde desktop', async () => {
    expect(await render()).toMatch(/class="[^"]*grid[^"]*lg:grid-cols-2/);
  });

  it('muestra teléfono, dirección y el mapa de la oficina, sin WhatsApp', async () => {
    const html = await render();
    expect(html).toContain(BUSINESS.phoneDisplay);
    const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
    expect(main).not.toMatch(/whatsapp|wa\.me/i);
    expect(html).toContain(BUSINESS.address.street);
    expect(html).toMatch(/<iframe[^>]*src="https:\/\/www\.google\.com\/maps\?q=235[^"]*output=embed"[^>]*title="[^"]+"[^>]*loading="lazy"/);
  });

  it('formulario: envía a /api/contact con los 6 campos, +1/+52 y los 9 asuntos', async () => {
    const html = await render();
    expect(html).toMatch(/<form[^>]*id="contact-form"[^>]*action="\/api\/contact"/);
    for (const name of ['name', 'email', 'country', 'phone', 'subject', 'message', 'policy']) {
      expect(html).toContain(`name="${name}"`);
    }
    expect(html).toContain('+1');
    expect(html).toContain('+52');
    expect(html.match(/<option value="[a-z-]+"[\s>]/g)?.length).toBe(9);
    expect(html).toContain('Servicios DMV');
  });

  it('cada campo tiene <label> y su mensaje de error enlazado (a11y)', async () => {
    const html = await render();
    for (const id of ['cf-name', 'cf-email', 'cf-phone', 'cf-subject', 'cf-message']) {
      expect(html).toContain(`for="${id}"`);
      expect(html).toMatch(new RegExp(`id="${id}"[^>]*aria-describedby="[^"]*${id}-error`));
    }
  });

  it('la casilla de privacidad es opcional (sin required)', async () => {
    const html = await render();
    expect(html).toContain('for="cf-policy"');
    expect(html).not.toMatch(/id="cf-policy"[^>]*required/);
  });

  it('enlaza la Política de Privacidad desde el checkbox', async () => {
    expect(await render()).toContain('href="/politica-de-privacidad"');
  });

  it('honeypot oculto y sin "agendar cita" (atención por orden de llegada)', async () => {
    const html = await render();
    expect(html).toMatch(/name="company"[^>]*tabindex="-1"/);
    expect(html).not.toMatch(/agenda(r)? (una |tu )?cita/i);
  });

  it('emite JSON-LD ContactPage con el LocalBusiness', async () => {
    const html = await render();
    expect(html).toContain('"@type":"ContactPage"');
    expect(html).toContain('"@type":"LocalBusiness"');
  });
});
