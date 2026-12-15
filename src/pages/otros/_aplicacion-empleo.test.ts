import { describe, expect, it } from 'vitest';
import { NO_CUBRE_OTROS, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './aplicacion-empleo.astro';

const render = () => renderPage(Page, '/otros/aplicacion-empleo');

describe('/otros/aplicacion-empleo', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Ayuda para Aplicar a Empleos en Las Vegas',
      pillarHref: '/otros/',
      noCubreTexts: NO_CUBRE_OTROS,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Dinos a qué puesto aplicas', 'Completamos la aplicación contigo', 'Revisas y envías tu aplicación']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('no promete que te contraten', async () => {
    const main = mainOf(await render());
    expect(main).toContain('No prometemos que te contraten');
    expect(main).not.toMatch(/garantizamos|te contratamos/i);
  });
  it('enlaza a desempleo, copias y tickets dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/otros/desempleo', '/otros/copias-impresiones-fax', '/otros/tickets-transito']) expect(main).toContain(`href="${p}"`);
  });
});
