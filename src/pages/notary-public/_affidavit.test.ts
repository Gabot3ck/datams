import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './affidavit.astro';

const render = () => renderPage(Page, '/notary-public/affidavit');

describe('/notary-public/affidavit', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Affidavit o Declaración Jurada en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu ID y tu documento', 'Revisamos que esté completo', 'Confirmamos tu identidad', 'Juras y firmas']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/carta-poder', '/notary-public/correccion-nombre', '/notary-public/contrato-pago'])
      expect(main).toContain(`href="${href}"`);
  });
  it('menciona declaración jurada y manda el I-864 a su propia página (DECISIONES §4.2)', async () => {
    const main = mainOf(await render());
    expect(main).toMatch(/declaración jurada/i);
    expect(main).toContain('href="/inmigracion/affidavit-of-support"');
  });
});
