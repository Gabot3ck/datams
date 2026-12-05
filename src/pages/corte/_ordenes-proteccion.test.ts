import { describe, expect, it } from 'vitest';
import { NO_CUBRE_CORTE, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './ordenes-proteccion.astro';

const render = () => renderPage(Page, '/corte/ordenes-proteccion');

describe('/corte/ordenes-proteccion', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Formularios de Orden de Protección en Las Vegas',
      pillarHref: '/corte/',
      noCubreTexts: NO_CUBRE_CORTE,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Primero, tu seguridad', 'Ven si quieres ayuda con el llenado', 'Llenamos contigo los formularios', 'Firmas y presentas tú, gratis']);
  });
  it('lleva noindex', async () => {
    expect(await render()).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('dice que la solicitud es gratis y menciona el 911', async () => {
    const main = mainOf(await render());
    expect(main).toContain('gratis');
    expect(main).toContain('911');
  });
  it('no promete representación ni resultado', async () => {
    expect(mainOf(await render())).not.toMatch(/sin necesidad de (un )?abogado|te representamos|ganar tu caso/i);
  });
  it('enlaza a custodia, divorcios y small claims dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/corte/custodia-ninos', '/corte/divorcios', '/corte/small-claims', '/corte/traducciones-corte']) expect(main).toContain(`href="${p}"`);
  });
});
