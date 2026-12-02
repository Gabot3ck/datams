import { describe, expect, it } from 'vitest';
import { getAlternates, ROUTES } from './routes';
import { SITE_URL } from './site';

describe('getAlternates', () => {
  it('para una ruta ES con contraparte EN sin construir: en = null', () => {
    const alt = getAlternates('/taxes/declaracion-personal');
    expect(alt.es).toBe(`${SITE_URL}/taxes/declaracion-personal`);
    expect(alt.en).toBeNull();
    expect(alt.xDefault).toBe(alt.es);
  });

  it('NO destroza rutas que contienen la subcadena "en" (bug histórico de hreflang)', () => {
    const alt = getAlternates('/taxes/enmiendas');
    expect(alt.es).toBe(`${SITE_URL}/taxes/enmiendas`);
  });

  it('registra /taxes/extension con su gemela EN aún sin construir', () => {
    const alt = getAlternates('/taxes/extension');
    expect(alt.es).toBe(`${SITE_URL}/taxes/extension`);
    expect(alt.en).toBeNull();
    expect(ROUTES.some((r) => r.es === '/taxes/extension' && r.en === '/en/taxes/tax-extension')).toBe(true);
  });

  it('desde la versión EN de la home resuelve la home ES', () => {
    const alt = getAlternates('/en');
    expect(alt.es).toBe(`${SITE_URL}/`);
  });

  it('home ES: en construido (forma normalizada por canonicalURL)', () => {
    const alt = getAlternates('/');
    expect(alt.en).toBe(`${SITE_URL}/en/`);
  });

  it('/nosotros resuelve su gemela /en/about (y al revés)', () => {
    expect(getAlternates('/nosotros').en).toBe(`${SITE_URL}/en/about`);
    expect(getAlternates('/en/about').es).toBe(`${SITE_URL}/nosotros`);
  });

  it('ruta no registrada: fallback es = url, en = null', () => {
    const alt = getAlternates('/pagina-inexistente');
    expect(alt.es).toBe(`${SITE_URL}/pagina-inexistente`);
    expect(alt.en).toBeNull();
  });
});

describe('ROUTES', () => {
  it('incluye los 3 pilares y sus 14 hijas + home + contacto (18)', () => {
    expect(ROUTES.length).toBeGreaterThanOrEqual(18);
  });
  it('solo la home y Nosotros tienen enBuilt=true', () => {
    expect(ROUTES.filter((r) => r.enBuilt).map((r) => r.es)).toEqual(['/', '/nosotros']);
  });
});
