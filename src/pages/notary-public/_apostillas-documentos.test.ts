import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './apostillas-documentos.astro';

const render = () => renderPage(Page, '/notary-public/apostillas-documentos');

describe('/notary-public/apostillas-documentos', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Apostilla de Documentos Oficiales en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu documento y tu ID', 'Revisamos tu documento y tu destino', 'Te ayudamos a tramitar la apostilla', 'Recibes tu documento apostillado']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/apostillas-actas', '/notary-public/apostilla-carta-poder', '/notary-public/correccion-nombre'])
      expect(main).toContain(`href="${href}"`);
  });
  it('apostilla la Secretaría de Estado, menciona La Haya, sin prometer validez mundial', async () => {
    const main = mainOf(await render());
    expect(main).toContain('Convenio de La Haya');
    expect(main).toContain('Secretaría de Estado de Nevada');
    expect(main).toContain('No tramitamos documentos federales ni de otros estados.');
    expect(main).not.toMatch(/apostillamos|en todo el mundo|cualquier país/i);
  });
});
