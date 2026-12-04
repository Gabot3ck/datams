import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NEGOCIO, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import { content } from '../../data/negocio/permisos-ciudad-condado';
import Page from './permisos-ciudad-condado.astro';
import PageEn from '../en/business/business-permits.astro';

const render = () => renderPage(Page, '/negocio/permisos-ciudad-condado');
const renderEn = () => renderPage(PageEn, '/en/business/business-permits');

describe('/negocio/permisos-ciudad-condado', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Permisos y Licencias de Negocio en Las Vegas',
      pillarHref: '/negocio/',
      noCubreTexts: NO_CUBRE_NEGOCIO,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), [
      'Ven con la dirección de tu negocio', 'Ubicamos tu jurisdicción',
      'Preparamos tu solicitud', 'Revisas y se presenta con tu visto bueno',
    ]);
  });
  it('nombra las jurisdicciones y no promete aprobación', async () => {
    const main = mainOf(await render());
    expect(main).toMatch(/clark county/i);
    expect(main).toMatch(/city of las vegas/i);
    for (const c of content.es.related.cards) expect(main).toContain(`href="${c.href}"`);
    expect(main).not.toMatch(/aprobaci[oó]n (segura|garantizada)|te (lo|la) aprob(amos|an seguro)|aprobamos/i);
  });
});

describe('/en/business/business-permits', () => {
  it('nombra las jurisdicciones y no promete aprobación', async () => {
    const main = mainOf(await renderEn());
    expect(main).toMatch(/clark county/i);
    expect(main).toMatch(/city of las vegas/i);
    expect(main).not.toMatch(/approval (is )?assured|we get (it|you) approved/i);
  });
});
