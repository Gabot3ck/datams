import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './index.astro';

const render = () => renderPage(Page, '/itin-ein/');

describe('/itin-ein/', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'ITIN y EIN en Español en Las Vegas',
      pillarHref: '/',
      noCubreTitle: 'Lo que no hacemos',
    });
  });
  it('incluye los textos de exclusión y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven a la oficina', 'Te decimos qué número necesitas', 'Preparamos tu solicitud contigo']);
  });
  it('es indexable y emite ItemList', async () => {
    const html = await render();
    expect(html).not.toMatch(/noindex/);
    expect(html).toContain('"@type":"ItemList"');
  });
  it('enlaza a las 3 hijas dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const href of ['/itin-ein/solicitar-itin', '/itin-ein/renovar-itin', '/itin-ein/solicitar-ein'])
      expect(main).toContain(`href="${href}"`);
  });
  it('no usa lenguaje de CAA', async () => {
    const main = mainOf(await render());
    expect(main).not.toMatch(/pasaporte original|mismo día|Acceptance Agent|\bCAA\b/i);
  });
});
