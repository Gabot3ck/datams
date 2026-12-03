import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './resolucion-cartas.astro';

const render = () => renderPage(Page, '/irs/resolucion-cartas');

describe('/irs/resolucion-cartas', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: '¿Te Llegó una Carta del IRS? Te Ayudamos en Español',
      pillarHref: '/irs/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu carta', 'Te explicamos qué dice', 'Revisamos tus documentos', 'Te decimos tus opciones']);
  });
  it('explica las cartas más comunes', async () => {
    const main = mainOf(await render());
    for (const code of ['CP2000', 'CP14', 'LT11', 'CP49']) expect(main).toContain(code);
  });
  it('no promete resolver ni representar en cobranza', async () => {
    const main = mainOf(await render());
    expect(main).not.toMatch(/te la resolvemos|negociamos|te representamos en (?!cobranza|apelaciones)/i);
  });
  it('enlaza a verificación de identidad, deudas, auditorías y reembolso', async () => {
    const main = mainOf(await render());
    for (const href of ['/irs/verificacion-identidad', '/irs/solucion-deudas', '/irs/auditorias', '/taxes/seguimiento-reembolso'])
      expect(main).toContain(`href="${href}"`);
  });
});
