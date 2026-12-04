import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Breadcrumb from './Breadcrumb.astro';
import { SITE_URL } from '@config/site';

async function renderAt(pathname: string, props: Record<string, unknown>) {
  const container = await AstroContainer.create();
  return container.renderToString(Breadcrumb, {
    props,
    request: new Request(`${SITE_URL}${pathname}`),
  });
}

describe('Breadcrumb', () => {
  it('pilar Taxes con barra final', async () => {
    const html = await renderAt('/taxes/enmiendas', { lang: 'es', currentLabel: 'Enmiendas' });
    expect(html).toContain('href="/taxes/"');
  });
  it('anida /irs/* bajo Taxes', async () => {
    const html = await renderAt('/irs/solucion-deudas', { lang: 'es', currentLabel: 'Solución de deudas' });
    expect(html).toContain('href="/taxes/"');
    expect(html).toContain('href="/irs/"');
    expect(html).toContain('Solución de deudas');
  });
  it('Real Estate: categoría en ES (/bienes-raices/) y en EN (/en/real-estate/)', async () => {
    const es = await renderAt('/bienes-raices/comprar-casa', { lang: 'es', currentLabel: 'Compra de casa' });
    expect(es).toContain('href="/bienes-raices/"');
    const en = await renderAt('/en/real-estate/buy-a-home', { lang: 'en', currentLabel: 'Buying a home' });
    expect(en).toContain('href="/en/real-estate/"');
  });
  it.each([
    ['/en/immigration/us-citizenship', '/en/immigration/', 'Immigration'],
    ['/en/court/divorce', '/en/court/', 'Court Forms'],
    ['/en/other/appointments', '/en/other/', 'Other Services'],
  ])('EN: la clave de categoría es el segmento real de la URL (%s)', async (path, pillar, label) => {
    const html = await renderAt(path, { lang: 'en', currentLabel: 'Page' });
    expect(html).toContain(`href="${pillar}"`);
    expect(html).toContain(label);
  });
  it('JSON-LD BreadcrumbList con URLs absolutas', async () => {
    const html = await renderAt('/itin-ein/renovar-itin', { lang: 'es', currentLabel: 'Renovar ITIN' });
    expect(html).toContain('"@type":"BreadcrumbList"');
    expect(html).toContain(`${SITE_URL}/itin-ein/`);
  });
  it('Negocio tiene su propio pilar y no pasa por Taxes (ES)', async () => {
    const html = await renderAt('/negocio/asesoria-impuestos-negocio', { lang: 'es', currentLabel: 'Asesoría' });
    expect(html).toContain('href="/negocio/"');
    expect(html).not.toContain('href="/taxes/"');
    expect(html).toContain(`${SITE_URL}/negocio/`);
  });
  it('Business tiene su propio pilar y no pasa por Taxes (EN)', async () => {
    const html = await renderAt('/en/business/business-tax-advice', { lang: 'en', currentLabel: 'Advice' });
    expect(html).toContain('href="/en/business/"');
    expect(html).not.toContain('href="/en/taxes/"');
    expect(html).toContain(`${SITE_URL}/en/business/`);
  });
});
