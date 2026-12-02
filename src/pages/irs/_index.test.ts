import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './index.astro';

const render = () => renderPage(Page, '/irs/');

describe('/irs/', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Ayuda con el IRS en Español en Las Vegas',
      pillarHref: '/taxes/',
      noCubreTitle: 'Lo que no hacemos',
    });
  });
  it('incluye los textos de exclusión y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu carta', 'Te explicamos qué dice', 'Tú decides el siguiente paso']);
  });
  it('es indexable y emite ItemList', async () => {
    const html = await render();
    expect(html).not.toMatch(/noindex/);
    expect(html).toContain('"@type":"ItemList"');
  });
  it('enlaza a las 6 hijas IRS y al seguimiento de reembolso', async () => {
    const main = mainOf(await render());
    for (const href of [
      '/irs/resolucion-cartas', '/irs/verificacion-identidad', '/irs/auditorias',
      '/irs/solucion-deudas', '/irs/acuerdos-pago', '/irs/transcripciones', '/taxes/seguimiento-reembolso',
    ]) expect(main).toContain(`href="${href}"`);
  });
});
