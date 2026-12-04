import { describe, expect, it } from 'vitest';
import { DMV_NOTICE, NO_CUBRE_DMV, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './traducciones-dmv.astro';

const render = () => renderPage(Page, '/dmv/traducciones-dmv');

describe('/dmv/traducciones-dmv', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Servicios de Traducción para el DMV en Las Vegas',
      pillarHref: '/dmv/',
      noCubreTexts: NO_CUBRE_DMV,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven con una copia de tu documento', 'Confirmamos qué pide el DMV', 'Te decimos quién traduce', 'Revisas la traducción y vas al DMV']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/agendamos|damos (la|tu) cita|acceso especial|prioridad|convenio/i);
  });
  it('no promete traducción certificada, oficial ni aceptada por el DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/traducci[oó]n(es)? (certificada|oficial)|aceptada por el DMV/i);
  });
  it('enlaza a formularios y citas dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/dmv/formularios-dmv', '/dmv/citas-dmv']) expect(main).toContain(`href="${p}"`);
  });
});
