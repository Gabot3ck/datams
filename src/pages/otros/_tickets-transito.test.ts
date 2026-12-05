import { describe, expect, it } from 'vitest';
import { NO_CUBRE_OTROS, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './tickets-transito.astro';

const render = () => renderPage(Page, '/otros/tickets-transito');

describe('/otros/tickets-transito', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Rompetiket: Revisa y Paga tus Tickets de Tránsito en Las Vegas',
      pillarHref: '/otros/',
      noCubreTexts: NO_CUBRE_OTROS,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Revisamos tus tickets', 'Ves cuánto debes y a qué corte', 'Pagas a la corte con nuestra ayuda']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('no promete anular ni bajar la multa', async () => {
    expect(mainOf(await render())).not.toMatch(/pelea|anula|dismiss|quitar (la|tu) multa|bajar (la|tu) multa/i);
  });
  it('enlaza a copias, desempleo y empleo dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/otros/copias-impresiones-fax', '/otros/desempleo', '/otros/aplicacion-empleo']) expect(main).toContain(`href="${p}"`);
  });
});
