import { describe, expect, it } from 'vitest';
import { NO_CUBRE_OTROS, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './copias-impresiones-fax.astro';

const render = () => renderPage(Page, '/otros/copias-impresiones-fax');

describe('/otros/copias-impresiones-fax', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Copias, Impresiones y Fax en Las Vegas',
      pillarHref: '/otros/',
      noCubreTexts: NO_CUBRE_OTROS,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Dinos qué necesitas', 'Listo en la oficina']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('no muestra precios en dólares', async () => {
    expect(mainOf(await render())).not.toContain('$');
  });
  it('enlaza a actas, tickets, empleo y contacto dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/otros/duplicado-actas', '/otros/tickets-transito', '/otros/aplicacion-empleo', '/contacto']) expect(main).toContain(`href="${p}"`);
  });
});
