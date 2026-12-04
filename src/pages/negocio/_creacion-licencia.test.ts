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
      'Preparamos el registro con tus datos', 'Revisas y se presenta con tu visto bueno',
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
  it('lleva noindex,follow en ES y EN, y queda fuera del sitemap', async () => {
    expect(await render()).toContain('<meta name="robots" content="noindex,follow"');
    expect(await renderPage(PageEn, '/en/business/llc-formation')).toContain('<meta name="robots" content="noindex,follow"');
    expect(inSitemap(`${SITE_URL}/negocio/creacion-licencia`)).toBe(false);
    expect(inSitemap(`${SITE_URL}/en/business/llc-formation`)).toBe(false);
  });
});

describe('/en/business/llc-formation', () => {
  it('no se lee como "we form your LLC" ni ofrece registered agent', async () => {
    const main = mainOf(await renderPage(PageEn, '/en/business/llc-formation'));
    expect(main).not.toMatch(/we form your|form your LLC for you|registered agent service|(?<!not )act as (a |your )?registered agent/i);
    expect(main).toContain('an attorney or a CPA');
  });
});
