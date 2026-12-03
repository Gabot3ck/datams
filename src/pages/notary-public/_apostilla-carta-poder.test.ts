import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './apostilla-carta-poder.astro';

const render = () => renderPage(Page, '/notary-public/apostilla-carta-poder');

describe('/notary-public/apostilla-carta-poder', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Apostilla de Carta Poder en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu carta y tu ID', 'Revisamos tu carta y tu destino', 'Te ayudamos a tramitar la apostilla', 'Recibes tu carta apostillada']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/carta-poder', '/notary-public/power-of-attorney', '/notary-public/apostillas-documentos'])
      expect(main).toContain(`href="${href}"`);
  });
  it('apostilla la Secretaría de Estado, menciona La Haya, sin prometer validez mundial', async () => {
    const main = mainOf(await render());
    expect(main).toContain('Convenio de La Haya');
    expect(main).toContain('Secretaría de Estado de Nevada');
    expect(main).toContain('firmada ante notary public de Nevada');
    expect(main).not.toMatch(/apostillamos|en todo el mundo|cualquier país/i);
  });
});
