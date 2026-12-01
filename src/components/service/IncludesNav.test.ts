import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import IncludesNav from './IncludesNav.astro';
import { CHECK_PATH, X_PATH } from './icons';

const groups = [
  {
    id: 'servicios',
    nav: 'Servicios',
    title: 'Servicios incluidos',
    items: [{ text: 'Enmiendas', href: '/taxes/enmiendas', description: 'Si hubo un error, la corregimos.' }],
  },
  {
    id: 'no-hacemos',
    nav: 'Lo que no hacemos',
    title: 'Fuera de alcance',
    tone: 'exclude',
    items: [{ text: 'Cobranza' }],
  },
];
const render = async (props: Record<string, unknown> = {}) =>
  (await AstroContainer.create()).renderToString(IncludesNav, { props: { heading: 'H', groups, ...props } });

describe('IncludesNav', () => {
  it('hrefs de la nav = ids de los grupos (funciona sin JS)', async () => {
    const html = await render();
    for (const g of groups) {
      expect(html).toContain(`href="#incluye-${g.id}"`);
      expect(html).toContain(`id="incluye-${g.id}"`);
    }
  });
  it('el primer enlace arranca activo', async () => {
    expect(await render()).toMatch(/<a[^>]*aria-current="true"[^>]*>[^<]*Servicios/);
  });
  it('tone exclude usa la X gris; include el check vino', async () => {
    const html = await render();
    expect(html).toContain('text-accent-light');
    expect(html).toContain(X_PATH);
    expect(html).toContain(CHECK_PATH);
  });
  it('ítem con href: enlace + descripción', async () => {
    const html = await render();
    expect(html).toContain('href="/taxes/enmiendas"');
    expect(html).toContain('la corregimos');
  });
  it('ids con prefijo por instancia', async () => {
    expect(await render({ id: 'otro' })).toContain('id="otro-servicios"');
  });
  it('h2 con id por instancia y aria-labelledby, acento en <em>', async () => {
    const html = await render({ id: 'otro', headingAccent: 'acento' });
    expect(html).toMatch(/<h2[^>]*id="otro-heading"/);
    expect(html).toContain('aria-labelledby="otro-heading"');
    expect(html).toMatch(/<em[^>]*>acento<\/em>/);
  });
  it('touch targets: enlaces de la nav y de los ítems con min-h-11', async () => {
    const html = await render();
    expect(html).toMatch(/<a[^>]*href="#incluye-servicios"[^>]*class="[^"]*min-h-11/);
    expect(html).toMatch(/<a[^>]*href="\/taxes\/enmiendas"[^>]*class="[^"]*min-h-11/);
  });
  it('script: ResizeObserver y guarda de step 0', () => {
    const src = readFileSync(new URL('./IncludesNav.astro', import.meta.url), 'utf8');
    expect(src).toContain('new ResizeObserver(fitHeight)');
    expect(src).toContain('if (!step) return 0;');
  });
  it('script por instancia, solo dentro de su raíz', () => {
    const src = readFileSync(new URL('./IncludesNav.astro', import.meta.url), 'utf8');
    expect(src).toContain("querySelectorAll<HTMLElement>('[data-includes]')");
    expect(src).toContain('panels.length < 2');
    expect(src).not.toMatch(/document\.querySelector(All)?(<[^>]*>)?\('\[data-includes-/);
  });
});
