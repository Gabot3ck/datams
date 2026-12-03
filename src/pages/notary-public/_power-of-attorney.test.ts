import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './power-of-attorney.astro';

const render = () => renderPage(Page, '/notary-public/power-of-attorney');

describe('/notary-public/power-of-attorney', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Power of Attorney en Español en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu ID y tus datos', 'Llenamos el formato contigo', 'Revisas todo antes de firmar', 'Firmas ante notary public']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/carta-poder', '/notary-public/apostilla-carta-poder', '/notary-public/testamentos'])
      expect(main).toContain(`href="${href}"`);
  });
  it('contiene Power of Attorney', async () => {
    expect(mainOf(await render())).toContain('Power of Attorney');
  });
});
