import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NEGOCIO, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import { inSitemap } from '@config/routes';
import { SITE_URL } from '@config/site';
import Page from './creacion-licencia.astro';
import PageEn from '../en/business/llc-formation.astro';

const render = () => renderPage(Page, '/negocio/creacion-licencia');

describe('/negocio/creacion-licencia', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Crear LLC o Sole Proprietor en Las Vegas',
      pillarHref: '/negocio/',
      noCubreTexts: NO_CUBRE_NEGOCIO,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), [
      'Ven con los datos de tu negocio', 'Confirmas la estructura que elegiste',
      'Preparamos el registro con tus datos', 'Revisas y lo presentamos contigo presente',
    ]);
  });
  it('menciona los conceptos clave y remite la estructura a un abogado o CPA', async () => {
    const main = mainOf(await render());
    for (const k of ['LLC', 'Sole Proprietor', 'SilverFlume', 'State Business License', 'abogado o con un CPA']) expect(main).toContain(k);
  });
  it('no se lee como "hacemos tu LLC" ni ofrece agente registrado', async () => {
    expect(mainOf(await render())).not.toMatch(
      /constituimos|creamos tu (LLC|negocio)|(?<!no )actuamos como (tu )?agente registrado|servicio de agente registrado|somos tu agente registrado/i,
    );
  });
  it('se indexa en ES y EN y entra al sitemap (pregunta 34)', async () => {
    expect(await render()).not.toContain('noindex');
    expect(await renderPage(PageEn, '/en/business/llc-formation')).not.toContain('noindex');
    expect(inSitemap(`${SITE_URL}/negocio/creacion-licencia`)).toBe(true);
    expect(inSitemap(`${SITE_URL}/en/business/llc-formation`)).toBe(true);
  });
  it('ofrece el registro del DBA ante el County Clerk de Clark County (pregunta 76)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('te ayudamos a preparar su registro ante el County Clerk de Clark County');
    expect(main).toContain('¿Me ayudan a registrar mi nombre comercial (DBA)?');
  });
  it('pide Social Security o ITIN y datos de contacto (pregunta 83)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('Tu Social Security Number o ITIN Number');
    expect(main).toContain('Tu teléfono y tu correo electrónico');
  });
  it('el precio depende del caso, sin cifras, y las cuotas las paga el cliente (preguntas 74 y 84)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('El precio de nuestro servicio depende de tu caso');
    expect(main).toContain('las pagas tú directamente');
    expect(main).not.toMatch(/\$\d/);
  });
});

describe('/en/business/llc-formation', () => {
  it('no se lee como "we form your LLC" ni ofrece registered agent', async () => {
    const main = mainOf(await renderPage(PageEn, '/en/business/llc-formation'));
    expect(main).not.toMatch(/we form your|form your LLC for you|registered agent service|(?<!not )act as (a |your )?registered agent/i);
    expect(main).toContain('an attorney or a CPA');
  });
  it('DBA, SSN o ITIN y precio, igual que en ES (preguntas 74, 76 y 83)', async () => {
    const main = mainOf(await renderPage(PageEn, '/en/business/llc-formation'));
    for (const k of ['Clark County Clerk', 'Your Social Security Number or ITIN Number', 'How much does it cost?', 'we file it with you present']) expect(main).toContain(k);
  });
});
