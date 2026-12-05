import { describe, expect, it } from 'vitest';
import { NO_CUBRE_CORTE, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './small-claims.astro';

const render = () => renderPage(Page, '/corte/small-claims');

describe('/corte/small-claims', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Formularios de Small Claims en Las Vegas',
      pillarHref: '/corte/',
      noCubreTexts: NO_CUBRE_CORTE,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Revisamos tu reclamo y tus papeles', 'Llenamos contigo los formularios', 'Firmas y presentas tú']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('no promete representación ni resultado', async () => {
    expect(mainOf(await render())).not.toMatch(/sin necesidad de (un )?abogado|te representamos|ganar tu caso/i);
  });
  it('enlaza a traducciones, divorcios y custodia dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/corte/traducciones-corte', '/corte/divorcios', '/corte/custodia-ninos']) expect(main).toContain(`href="${p}"`);
  });
});
