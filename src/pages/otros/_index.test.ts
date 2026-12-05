import { describe, expect, it } from 'vitest';
import { NO_CUBRE_OTROS, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Pillar from './index.astro';

const HIJAS = ['/otros/tickets-transito', '/otros/aplicacion-empleo', '/otros/desempleo', '/otros/duplicado-actas', '/otros/ayuda-citas', '/otros/copias-impresiones-fax'];

describe('/otros/ (pilar)', () => {
  const render = () => renderPage(Pillar, '/otros/');

  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Otros Servicios y Trámites en Las Vegas',
      pillarHref: '/otros/',
      noCubreTexts: NO_CUBRE_OTROS,
    });
  });
  it('muestra los 3 pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Cuéntanos qué trámite necesitas', 'Preparamos tu trámite contigo']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('emite ItemList y enlaza a las 6 hijas dentro de <main>', async () => {
    const html = await render();
    expect(html).toContain('"@type":"ItemList"');
    const main = mainOf(html);
    for (const p of HIJAS) expect(main).toContain(`href="${p}"`);
  });
});
