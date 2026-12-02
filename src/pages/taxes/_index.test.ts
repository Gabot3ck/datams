import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
import { getContainerRenderer } from '@astrojs/react';
import { describe, expect, it } from 'vitest';
import Page from './index.astro';

// /taxes/ → ServiceLayout → BaseLayout → Navbar → MegaMenu (React client:load).
// El Container necesita el renderer de React registrado o lanza NoMatchingRenderer.
const renderers = await loadRenderers([getContainerRenderer()]);

const render = async () =>
  (await AstroContainer.create({ renderers })).renderToString(Page, {
    request: new Request('http://example.com/taxes/'),
  });

describe('/taxes/', () => {
  it('tiene un solo <h1> con el H1 de estrategia', async () => {
    const html = await render();
    expect((html.match(/<h1/g) ?? []).length).toBe(1);
    expect(html).toContain('Taxes en Español');
    expect(html).toContain('en Las Vegas');
    expect(html).not.toContain('Sin Sorpresas');
  });
  it('el <main> no usa rayas largas', async () => {
    const html = await render();
    expect(html.indexOf('<main')).toBeGreaterThan(-1);
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    expect(main.length).toBeGreaterThan(0);
    expect(main).not.toMatch(/—/);
    expect(main).not.toMatch(/sin sorpresas/i);
  });
  it('tiene el bloque "Lo que no hacemos", la tarjeta de visita y los pasos', async () => {
    const html = await render();
    expect(html).toContain('Lo que no hacemos');
    expect(html).toContain('Ven sin cita');
    expect(html).toContain('¿Cómo');
    expect(html).not.toContain('¿Listo para declarar');
  });
  it('emite un solo FAQPage', async () => {
    const html = await render();
    expect((html.match(/"@type":"FAQPage"/g) ?? []).length).toBe(1);
  });
  it('enlaza a las 7 hijas con slugs finales', async () => {
    const html = await render();
    for (const href of [
      '/taxes/declaracion-personal', '/taxes/declaracion-negocio', '/taxes/todos-los-estados',
      '/taxes/extension', '/taxes/enmiendas', '/taxes/seguimiento-reembolso', '/taxes/formularios-1099',
    ]) expect(html).toContain(`href="${href}"`);
  });
  it('no contiene los links obsoletos', async () => {
    const html = await render();
    expect(html).not.toContain('/taxes/seguimiento"');
    expect(html).not.toContain('/taxes/transcripciones-irs');
    expect(html).not.toContain('href="/irs"'); // debe ser /irs/
  });
  it('emite JSON-LD Service + FAQPage + ItemList', async () => {
    const html = await render();
    expect(html).toContain('"@type":"Service"');
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toContain('"@type":"ItemList"');
  });
});
