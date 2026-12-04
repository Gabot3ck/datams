import { describe, expect, it } from 'vitest';
import { DMV_NOTICE, NO_CUBRE_DMV, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './formularios-dmv.astro';

const render = () => renderPage(Page, '/dmv/formularios-dmv');

describe('/dmv/formularios-dmv', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Servicios de Formularios DMV en Las Vegas',
      pillarHref: '/dmv/',
      noCubreTexts: NO_CUBRE_DMV,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven con tus documentos', 'Ubicamos tu formulario', 'Lo llenamos con tus datos', 'Revisas, firmas y vas al DMV']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/agendamos|damos (la|tu) cita|acceso especial|prioridad|convenio/i);
  });
  it('enlaza a citas, registración y duplicado dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/dmv/citas-dmv', '/dmv/registracion-vehiculo', '/dmv/duplicado-titulo']) expect(main).toContain(`href="${p}"`);
  });
});
