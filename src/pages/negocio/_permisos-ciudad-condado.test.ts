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
      'Preparamos tu solicitud', 'Revisas y lo presentamos contigo presente',
    ]);
  });
  it('nombra las jurisdicciones y no promete aprobación', async () => {
    const main = mainOf(await render());
    expect(main).toMatch(/clark county/i);
    expect(main).toMatch(/city of las vegas/i);
    for (const c of content.es.related.cards) expect(main).toContain(`href="${c.href}"`);
    expect(main).not.toMatch(/aprobaci[oó]n (segura|garantizada)|te (lo|la) aprob(amos|an seguro)|aprobamos/i);
  });
  it('suma Boulder City y Mesquite, y trata Summerlin como zona, no como ciudad (pregunta 78)', async () => {
    const main = mainOf(await render());
    for (const k of ['Boulder City', 'Mesquite', 'Summerlin no es una ciudad aparte']) expect(main).toContain(k);
    expect(content.es.description.length).toBeLessThanOrEqual(160);
  });
  it('North Las Vegas: identificación, Social Security o ITIN y datos personales (pregunta 79)', async () => {
    expect(mainOf(await render())).toContain('Suele pedir tu identificación, tu Social Security o ITIN Number y tus datos personales');
  });
  it('todo tipo de negocio, sin prometer los permisos de otras agencias (pregunta 86)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('Atendemos todo tipo de negocio');
    expect(main).toContain('preparar la solicitud de tu ciudad o condado');
  });
});

describe('/en/business/business-permits', () => {
  it('nombra las jurisdicciones y no promete aprobación', async () => {
    const main = mainOf(await renderEn());
    expect(main).toMatch(/clark county/i);
    expect(main).toMatch(/city of las vegas/i);
    expect(main).not.toMatch(/approval (is )?assured|we get (it|you) approved/i);
  });
  it('Boulder City, Mesquite, Summerlin y North Las Vegas, igual que en ES (preguntas 78, 79 y 86)', async () => {
    const main = mainOf(await renderEn());
    for (const k of ['Boulder City', 'Mesquite', 'Summerlin is not a separate city', 'your Social Security or ITIN Number', 'We help all kinds of businesses']) expect(main).toContain(k);
  });
});
