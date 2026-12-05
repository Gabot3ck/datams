import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { renderPage, mainOf } from '../../test/service-page';
import TaxesPillar from '../../pages/taxes/index.astro';
import TaxesChild from '../../pages/taxes/extension.astro';

// Transición tarjeta → hero (public/scripts/view-transitions.js + @view-transition en global.css).
describe('view transitions entre páginas de servicio', () => {
  it('el pilar marca sus tarjetas con data-vt-card y un solo hero con data-vt-hero', async () => {
    const html = await renderPage(TaxesPillar, '/taxes/');
    const main = mainOf(html);
    expect(main).toMatch(/<a href="\/taxes\/[a-z0-9-]+" data-vt-card/);
    expect(main.match(/data-vt-hero/g)).toHaveLength(1);
    expect(main).toMatch(/<img[^>]*data-vt-hero/);
  });

  it('la hija también tiene su hero marcado (destino de la transición)', async () => {
    const html = await renderPage(TaxesChild, '/taxes/extension');
    expect(mainOf(html).match(/data-vt-hero/g)).toHaveLength(1);
  });

  it('el script se carga en <head> y el CSS activa la navegación con respeto a reduced-motion', async () => {
    const html = await renderPage(TaxesChild, '/taxes/extension');
    const head = html.slice(0, html.indexOf('</head>'));
    expect(head).toContain('src="/scripts/view-transitions.js"');
    const css = readFileSync('src/styles/global.css', 'utf8');
    expect(css).toMatch(/@view-transition\s*\{\s*navigation:\s*auto;/);
    expect(css).toMatch(/prefers-reduced-motion: reduce\)\s*\{\s*@view-transition\s*\{\s*navigation:\s*none;/);
  });
});
