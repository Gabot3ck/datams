import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NEGOCIO, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import { SITE_URL } from '@config/site';
import Pillar from './index.astro';
import { content } from '../../data/negocio/index';

const HIJAS = [
  '/negocio/creacion-licencia',
  '/negocio/renovacion-licencia',
  '/negocio/permisos-ciudad-condado',
  '/negocio/asesoria-impuestos-negocio',
];

describe('/negocio/ (pilar)', () => {
  const render = () => renderPage(Pillar, '/negocio/');

  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Servicios para Negocios en Las Vegas',
      pillarHref: '/negocio/',
      noCubreTitle: 'Lo que no hacemos',
      noCubreTexts: NO_CUBRE_NEGOCIO,
    });
  });
  it('muestra los 3 pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Confirmamos el trámite que necesitas', 'Preparamos con tus datos, tú decides']);
  });
  it('es indexable y emite ItemList', async () => {
    const html = await render();
    expect(html).not.toMatch(/noindex/);
    expect(html).toContain('"@type":"ItemList"');
  });
  it('enlaza a las 4 hijas dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of HIJAS) expect(main).toContain(`href="${p}"`);
  });
  it('menciona los temas clave', async () => {
    const main = mainOf(await render());
    for (const k of ['Servicios para Negocios', 'Clark County', 'licencia']) expect(main).toContain(k);
  });
  it('el H1 es heading + headingAccent y la miga va por Negocio, sin Taxes', async () => {
    expect(content.es.breadcrumbLabel).toBe(`${content.es.hero.heading} ${content.es.hero.headingAccent}`);
    const html = await render();
    const nav = html.match(/<nav aria-label="Ruta de navegación"[\s\S]*?<\/nav>/)?.[0] ?? '';
    expect(nav).toContain('Inicio');
    expect(nav).not.toContain('href="/taxes/"');
    expect(html).not.toContain(`${SITE_URL}/taxes/"`);
  });
});
