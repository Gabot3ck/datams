import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NEGOCIO, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './renovacion-licencia.astro';
import PageEn from '../en/business/business-license-renewal.astro';

const render = () => renderPage(Page, '/negocio/renovacion-licencia');
const renderEn = () => renderPage(PageEn, '/en/business/business-license-renewal');

describe('/negocio/renovacion-licencia', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Renovar Licencia de Negocio en Las Vegas',
      pillarHref: '/negocio/',
      noCubreTexts: NO_CUBRE_NEGOCIO,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), [
      'Ven 1 mes antes del vencimiento', 'Revisamos tu fecha y tus datos',
      'Preparamos tu renovación', 'Revisas y lo presentamos contigo presente',
    ]);
  });
  it('trata la licencia estatal y enlaza a permisos de ciudad y condado', async () => {
    const main = mainOf(await render());
    for (const k of ['State Business License', 'estatal', '1 mes antes', 'multa']) expect(main).toContain(k);
    expect(main).toContain('href="/negocio/permisos-ciudad-condado"');
  });
  it('dice que el portal deja renovar desde 90 días antes y mantiene el consejo de 1 mes (pregunta 81)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('El portal del estado te deja renovar desde 90 días antes del vencimiento');
    expect(main).toContain('ven 1 mes antes');
  });
  it('no pone montos ni promete evitar la multa', async () => {
    const main = mainOf(await render());
    expect(main).not.toMatch(/\$\d/);
    expect(main).not.toMatch(/evitamos (la|tu) multa|sin multa/i);
  });
});

describe('/en/business/business-license-renewal', () => {
  it('trata la licencia estatal y enlaza a business-permits', async () => {
    const main = mainOf(await renderEn());
    for (const k of ['State Business License', 'state license', '1 month', 'late fee', 'starting 90 days before the due date']) expect(main).toContain(k);
    expect(main).toContain('href="/en/business/business-permits"');
  });
  it('no pone montos ni promete evitar el recargo', async () => {
    const main = mainOf(await renderEn());
    expect(main).not.toMatch(/\$\d/);
    expect(main).not.toMatch(/we (avoid|waive)|no late fee/i);
  });
});
