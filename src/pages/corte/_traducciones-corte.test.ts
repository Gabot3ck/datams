import { describe, expect, it } from 'vitest';
import { NO_CUBRE_CORTE, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './traducciones-corte.astro';

const render = () => renderPage(Page, '/corte/traducciones-corte');

describe('/corte/traducciones-corte', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Traducción de Documentos para la Corte en Las Vegas',
      pillarHref: '/corte/',
      noCubreTexts: NO_CUBRE_CORTE,
      allowCertified: true,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Revisamos tus documentos', 'Traducimos tus documentos', 'Recibes la traducción']);
  });
  it('lleva noindex', async () => {
    expect(await render()).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no dice traducción certificada ni oficial', async () => {
    expect(mainOf(await render())).not.toMatch(/traducci[oó]n(es)? (certificada|oficial)/i);
  });
  it('no ofrece intérpretes (solo lo niega)', async () => {
    expect(mainOf(await render())).toMatch(/No ofrecemos intérpretes para audiencias/);
  });
  it('no promete representación ni resultado', async () => {
    expect(mainOf(await render())).not.toMatch(/sin necesidad de (un )?abogado|te representamos|ganar tu caso/i);
  });
  it('enlaza a small claims, divorcios y custodia dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/corte/small-claims', '/corte/divorcios', '/corte/custodia-ninos']) expect(main).toContain(`href="${p}"`);
  });
});
