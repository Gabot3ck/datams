import { describe, expect, it } from 'vitest';
import { NO_CUBRE_CORTE, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Pillar from './index.astro';

const HIJAS = ['/corte/divorcios', '/corte/custodia-ninos', '/corte/ordenes-proteccion', '/corte/small-claims', '/corte/traducciones-corte'];

describe('/corte/ (pilar)', () => {
  const render = () => renderPage(Pillar, '/corte/');

  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Formularios de Corte en Español en Las Vegas',
      pillarHref: '/corte/',
      noCubreTexts: NO_CUBRE_CORTE,
    });
  });
  it('muestra los 3 pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Repasamos contigo el formulario que vas a presentar', 'Llenamos contigo y presentas tú']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('no promete representación ni resultado', async () => {
    expect(mainOf(await render())).not.toMatch(/sin necesidad de (un )?abogado|te representamos|ganar tu caso/i);
  });
  it('emite ItemList y enlaza a las 5 hijas dentro de <main>', async () => {
    const html = await render();
    expect(html).toContain('"@type":"ItemList"');
    const main = mainOf(html);
    for (const p of HIJAS) expect(main).toContain(`href="${p}"`);
  });
});
