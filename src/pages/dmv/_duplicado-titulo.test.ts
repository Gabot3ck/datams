import { describe, expect, it } from 'vitest';
import { DMV_NOTICE, NO_CUBRE_DMV, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './duplicado-titulo.astro';

const render = () => renderPage(Page, '/dmv/duplicado-titulo');

describe('/dmv/duplicado-titulo', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Duplicado de Título de Vehículo o Remolque en Las Vegas',
      pillarHref: '/dmv/',
      noCubreTexts: NO_CUBRE_DMV,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven con tus datos', 'Confirmamos quién firma', 'Preparamos la solicitud', 'Firmas y presentas']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/agendamos|damos (la|tu) cita|acceso especial|prioridad|convenio/i);
  });
  it('no compite con mobile home y el H1 dice vehículo y remolque', async () => {
    const html = await render();
    expect(mainOf(html)).not.toMatch(/mobile home|casa m[oó]vil|traila/i);
    const h1 = /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(html)![1];
    expect(h1).toMatch(/veh[ií]culo/i);
    expect(h1).toMatch(/remolque/i);
  });
  it('enlaza a registración, formularios y citas dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/dmv/registracion-vehiculo', '/dmv/formularios-dmv', '/dmv/citas-dmv']) expect(main).toContain(`href="${p}"`);
  });
});
