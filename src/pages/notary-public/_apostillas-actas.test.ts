import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './apostillas-actas.astro';

const render = () => renderPage(Page, '/notary-public/apostillas-actas');

describe('/notary-public/apostillas-actas', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Apostilla de Acta de Nacimiento en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu acta y tu ID', 'Revisamos tu acta y tu destino', 'Te ayudamos a tramitar la apostilla', 'Recibes tu acta apostillada']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/correccion-nombre', '/notary-public/apostillas-documentos', '/notary-public/apostilla-permiso-viaje-menores'])
      expect(main).toContain(`href="${href}"`);
  });
  it('apostilla la Secretaría de Estado, menciona La Haya y México, sin prometer validez mundial', async () => {
    const main = mainOf(await render());
    expect(main).toContain('Convenio de La Haya');
    expect(main).toContain('México');
    expect(main).toContain('Secretaría de Estado de Nevada');
    expect(main).toContain('se apostilla en México');
    expect(main).not.toMatch(/apostillamos|en todo el mundo|cualquier país/i);
  });
  it('con un acta mexicana solo ofrece la traducción, sin llamarla certificada ni oficial (pregunta 49)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('traducirla al inglés');
    expect(main).not.toMatch(/traducci[oó]n(es)? (certificada|oficial)/i);
  });
});
