import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './carta-poder.astro';

const render = () => renderPage(Page, '/notary-public/carta-poder');

describe('/notary-public/carta-poder', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Carta Poder en Español en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu ID y los datos del trámite', 'Llenamos la carta contigo', 'Revisas todo antes de firmar', 'Firmas ante notary public']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/apostilla-carta-poder', '/notary-public/power-of-attorney', '/notary-public/affidavit'])
      expect(main).toContain(`href="${href}"`);
  });
  it('enlaza a la apostilla de carta poder y no promete apostillar', async () => {
    const main = mainOf(await render());
    expect(main).toContain('href="/notary-public/apostilla-carta-poder"');
    expect(main).not.toMatch(/apostillamos|en todo el mundo|cualquier país/i);
  });
});
