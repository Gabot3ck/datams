import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './permiso-salida-menores.astro';

const render = () => renderPage(Page, '/notary-public/permiso-salida-menores');

describe('/notary-public/permiso-salida-menores', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Permiso de Salida para Menores en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu ID y los datos del viaje', 'Llenamos el permiso contigo', 'Revisas todo antes de firmar', 'Firmas ante notary public']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/apostilla-permiso-viaje-menores', '/notary-public/carta-poder', '/notary-public/apostillas-actas'])
      expect(main).toContain(`href="${href}"`);
  });
  it('enlaza a la apostilla de permiso de viaje y no promete que sea obligatoria', async () => {
    const main = mainOf(await render());
    expect(main).toContain('href="/notary-public/apostilla-permiso-viaje-menores"');
    expect(main).not.toMatch(/siempre (es )?obligatori/i);
  });
  it('dice que no decide quién puede autorizar', async () => {
    expect(mainOf(await render())).toContain('No decidimos quién puede autorizar');
  });
  it('formato propio, firma de ambos padres y el menor no tiene que venir (pregunta 51)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('nuestro formato');
    expect(main).toContain('Pedimos la firma de ambos padres');
    expect(main).toContain('El menor no tiene que venir');
  });
});
