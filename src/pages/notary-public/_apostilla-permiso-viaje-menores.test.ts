import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './apostilla-permiso-viaje-menores.astro';

const render = () => renderPage(Page, '/notary-public/apostilla-permiso-viaje-menores');

describe('/notary-public/apostilla-permiso-viaje-menores', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Apostilla de Permiso de Viaje para Menores en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Verifica si te piden la apostilla', 'Revisamos tu permiso y tu destino', 'Te ayudamos a tramitar la apostilla', 'Recibes tu permiso apostillado']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/permiso-salida-menores', '/notary-public/apostillas-actas', '/notary-public/apostilla-carta-poder'])
      expect(main).toContain(`href="${href}"`);
  });
  it('apostilla la Secretaría de Estado, menciona La Haya, sin prometer validez mundial', async () => {
    const main = mainOf(await render());
    expect(main).toContain('Convenio de La Haya');
    expect(main).toContain('Secretaría de Estado de Nevada');
    expect(main).toContain('firmado ante notary public de Nevada');
    expect(main).not.toMatch(/apostillamos|en todo el mundo|cualquier país/i);
  });
  it('no dice que la apostilla sea siempre obligatoria ni usa fotos del menor', async () => {
    const main = mainOf(await render());
    expect(main).toContain('La apostilla no siempre es obligatoria');
    const sinNegacion = main.replace('La apostilla no siempre es obligatoria', '').replace('No siempre.', '').replace('No siempre es así', '');
    expect(sinNegacion).not.toMatch(/siempre (es )?obligatori/i);
    expect(main).toContain('No necesitas traer fotos del menor');
  });
});
