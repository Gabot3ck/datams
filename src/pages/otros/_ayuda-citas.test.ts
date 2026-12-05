import { describe, expect, it } from 'vitest';
import { NO_CUBRE_OTROS, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './ayuda-citas.astro';

const render = () => renderPage(Page, '/otros/ayuda-citas');

describe('/otros/ayuda-citas', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Ayuda para Sacar Citas de Consulado en Las Vegas',
      pillarHref: '/otros/',
      noCubreTexts: NO_CUBRE_OTROS,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Revisamos tu oficina y tus documentos', 'Sacas tu cita en el sitio oficial', 'Llevas todo listo a tu cita']);
  });
  it('lleva noindex', async () => {
    expect(await render()).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('dice que la cita del consulado es gratis', async () => {
    expect(mainOf(await render())).toContain('gratis');
  });
  it('no promete sacar la cita por el cliente', async () => {
    expect(mainOf(await render())).not.toMatch(/agendamos|reservamos (tu|la) cita|te conseguimos (la|una) cita/i);
  });
  it('enlaza a actas, copias y desempleo dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/otros/duplicado-actas', '/otros/copias-impresiones-fax', '/otros/desempleo']) expect(main).toContain(`href="${p}"`);
  });
});
