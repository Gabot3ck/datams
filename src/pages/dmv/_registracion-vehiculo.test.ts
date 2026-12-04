import { describe, expect, it } from 'vitest';
import { DMV_NOTICE, NO_CUBRE_DMV, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './registracion-vehiculo.astro';

const render = () => renderPage(Page, '/dmv/registracion-vehiculo');

describe('/dmv/registracion-vehiculo', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Servicios de Registración de Vehículo en Las Vegas',
      pillarHref: '/dmv/',
      noCubreTexts: NO_CUBRE_DMV,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven con tus documentos', 'Revisamos qué te falta', 'Preparamos tu registración', 'Revisas, firmas y vas al DMV']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/agendamos|damos (la|tu) cita|acceso especial|prioridad|convenio/i);
  });
  it('no promete que registramos el vehículo por el cliente', async () => {
    expect(mainOf(await render())).not.toMatch(/registramos tu veh[ií]culo/i);
  });
  it('enlaza a formularios, duplicado y citas dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/dmv/formularios-dmv', '/dmv/duplicado-titulo', '/dmv/citas-dmv']) expect(main).toContain(`href="${p}"`);
  });
});
