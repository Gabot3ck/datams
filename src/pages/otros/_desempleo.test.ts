import { describe, expect, it } from 'vitest';
import { NO_CUBRE_OTROS, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './desempleo.astro';

const render = () => renderPage(Page, '/otros/desempleo');

describe('/otros/desempleo', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Aplicación de Desempleo en Las Vegas',
      pillarHref: '/otros/',
      noCubreTexts: NO_CUBRE_OTROS,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Reunimos tus datos', 'Llenamos tu solicitud en el sitio del DETR', 'Guardas tu confirmación y certificas cada semana']);
  });
  it('es indexable', async () => {
    expect(await render()).not.toMatch(/noindex/);
  });
  it('dice que presentar la solicitud es gratis y que el DETR decide', async () => {
    const main = mainOf(await render());
    expect(main).toContain('gratis');
    expect(main).toContain('lo decide el DETR');
    expect(main).not.toMatch(/garantizamos|te aprobamos/i);
  });
  it('enlaza a empleo, citas y copias dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/otros/aplicacion-empleo', '/otros/ayuda-citas', '/otros/copias-impresiones-fax']) expect(main).toContain(`href="${p}"`);
  });
});
