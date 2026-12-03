import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './autorizacion-vehiculo-corralon.astro';

const render = () => renderPage(Page, '/notary-public/autorizacion-vehiculo-corralon');

describe('/notary-public/autorizacion-vehiculo-corralon', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Autorización para Retirar tu Vehículo del Corralón en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu ID y los datos del vehículo', 'Llenamos la carta contigo', 'Firmas ante notary public', 'La persona autorizada va al corralón']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/carta-poder', '/notary-public/titulos-casas-moviles', '/contacto'])
      expect(main).toContain(`href="${href}"`);
  });
  it('menciona el corralón y no enlaza al DMV', async () => {
    const main = mainOf(await render());
    expect(main).toContain('corralón');
    expect(main).not.toContain('href="/dmv');
  });
  it('no promete liberar ni recuperar el vehículo', async () => {
    expect(mainOf(await render())).not.toMatch(/liberamos|recuperamos tu (carro|vehículo)/i);
  });
});
