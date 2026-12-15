import { describe, expect, it } from 'vitest';
import { NO_CUBRE_OTROS, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './duplicado-actas.astro';

const render = () => renderPage(Page, '/otros/duplicado-actas');

describe('/otros/duplicado-actas', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Duplicado de Actas de Nacimiento Americanas en Las Vegas',
      pillarHref: '/otros/',
      noCubreTexts: NO_CUBRE_OTROS,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven con tu identificación', 'Confirmamos dónde se pide', 'Llenamos la solicitud contigo', 'Envías la solicitud y la oficina te manda la copia']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('dice que la copia la emite el gobierno, no nosotros', async () => {
    const main = mainOf(await render());
    expect(main).toContain('La copia certificada la emite el gobierno, no nosotros');
    expect(main).toContain('No emitimos actas');
  });
  it('enlaza a tickets, copias y desempleo dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/otros/tickets-transito', '/otros/copias-impresiones-fax', '/otros/desempleo']) expect(main).toContain(`href="${p}"`);
  });
});
