import { describe, expect, it } from 'vitest';
import { NO_CUBRE_CORTE, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './divorcios.astro';

const render = () => renderPage(Page, '/corte/divorcios');

describe('/corte/divorcios', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Formularios de Divorcio en Las Vegas',
      pillarHref: '/corte/',
      noCubreTexts: NO_CUBRE_CORTE,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Repasamos qué datos pide cada formulario', 'Llenamos contigo los formularios', 'Firmas y presentas tú']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('no promete representación ni resultado', async () => {
    expect(mainOf(await render())).not.toMatch(/sin necesidad de (un )?abogado|te representamos|ganar tu caso/i);
  });
  it('enlaza a custodia, órdenes, small claims y traducciones dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/corte/custodia-ninos', '/corte/ordenes-proteccion', '/corte/small-claims', '/corte/traducciones-corte']) expect(main).toContain(`href="${p}"`);
  });
});
