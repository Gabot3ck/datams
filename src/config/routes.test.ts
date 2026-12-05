import { describe, expect, it } from 'vitest';
import { getAlternates, inSitemap, isNoindex, ROUTES, type RoutePair } from './routes';
import { REAL_ESTATE_PENDING, SITE_URL } from './site';

describe('getAlternates', () => {
  it('para una ruta ES con contraparte EN sin construir: en = null', () => {
    const alt = getAlternates('/blog/algo');
    expect(alt.es).toBe(`${SITE_URL}/blog/algo`);
    expect(alt.en).toBeNull();
    expect(alt.xDefault).toBe(alt.es);
  });

  it('NO destroza rutas que contienen la subcadena "en" (bug histórico de hreflang)', () => {
    const alt = getAlternates('/taxes/enmiendas');
    expect(alt.es).toBe(`${SITE_URL}/taxes/enmiendas`);
  });

  it('registra /taxes/extension con su gemela EN (slug traducido)', () => {
    const alt = getAlternates('/taxes/extension');
    expect(alt.es).toBe(`${SITE_URL}/taxes/extension`);
    expect(alt.en).toBe(`${SITE_URL}/en/taxes/tax-extension`);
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

const CORTE_OTROS_ES = ['/corte/', '/corte/divorcios', '/corte/custodia-ninos', '/corte/ordenes-proteccion', '/corte/small-claims', '/corte/traducciones-corte', '/otros/', '/otros/tickets-transito', '/otros/aplicacion-empleo', '/otros/desempleo', '/otros/duplicado-actas', '/otros/ayuda-citas', '/otros/copias-impresiones-fax'];
const CORTE_OTROS_EN = ['/en/court/', '/en/court/divorce', '/en/court/child-custody', '/en/court/restraining-orders', '/en/court/small-claims', '/en/court/court-translations', '/en/other/', '/en/other/traffic-tickets', '/en/other/job-applications', '/en/other/unemployment', '/en/other/birth-certificate-copy', '/en/other/appointment-help', '/en/other/copies-printing-fax'];
const CORTE_OTROS_NOINDEX = ['/corte/ordenes-proteccion', '/corte/traducciones-corte', '/otros/ayuda-citas', '/en/court/restraining-orders', '/en/court/court-translations', '/en/other/appointment-help'];
const DMV_ES = ['/dmv/', '/dmv/citas-dmv', '/dmv/formularios-dmv', '/dmv/registracion-vehiculo', '/dmv/duplicado-titulo', '/dmv/permiso-conducir', '/dmv/traducciones-dmv'];
// Páginas de Corte/Otros construidas en EN.
const CORTE_OTROS_BUILT = ['/corte/', '/corte/divorcios', '/corte/custodia-ninos', '/corte/ordenes-proteccion', '/corte/small-claims', '/corte/traducciones-corte', '/otros/', '/otros/tickets-transito', '/otros/aplicacion-empleo', '/otros/desempleo', '/otros/duplicado-actas', '/otros/ayuda-citas', '/otros/copias-impresiones-fax'];

describe('ROUTES', () => {
  it('incluye los 3 pilares y sus 14 hijas + home + contacto (18)', () => {
    expect(ROUTES.length).toBeGreaterThanOrEqual(18);
  });
  it('enBuilt=true: páginas generales, menú Taxes (Taxes, IRS, ITIN-EIN), Notary Public, Negocio e Inmigración', () => {
    expect(ROUTES.filter((r) => r.enBuilt).map((r) => r.es)).toEqual([
      '/', '/contacto', '/nosotros', '/politica-de-privacidad', '/aviso-legal',
      '/taxes/', '/taxes/declaracion-personal', '/taxes/declaracion-negocio', '/taxes/todos-los-estados',
      '/taxes/extension', '/taxes/enmiendas', '/taxes/seguimiento-reembolso', '/taxes/formularios-1099',
      '/irs/', '/irs/solucion-deudas', '/irs/auditorias', '/irs/resolucion-cartas', '/irs/acuerdos-pago',
      '/irs/transcripciones', '/irs/verificacion-identidad',
      '/itin-ein/', '/itin-ein/solicitar-itin', '/itin-ein/renovar-itin', '/itin-ein/solicitar-ein',
      '/negocio/', '/negocio/asesoria-impuestos-negocio', '/negocio/creacion-licencia', '/negocio/renovacion-licencia', '/negocio/permisos-ciudad-condado',
      '/notary-public/', '/notary-public/power-of-attorney', '/notary-public/carta-poder', '/notary-public/permiso-salida-menores',
      '/notary-public/autorizacion-vehiculo-corralon', '/notary-public/titulos-casas-moviles', '/notary-public/affidavit',
      '/notary-public/contrato-renta', '/notary-public/contrato-pago', '/notary-public/testamentos', '/notary-public/quit-claim-deed',
      '/notary-public/correccion-nombre', '/notary-public/apostillas-actas', '/notary-public/apostilla-carta-poder',
      '/notary-public/apostilla-permiso-viaje-menores', '/notary-public/apostillas-documentos',
      '/inmigracion/', '/inmigracion/peticiones-familiares', '/inmigracion/ciudadania-americana', '/inmigracion/renovacion-daca',
      '/inmigracion/residencia-permanente', '/inmigracion/renovacion-residencia', '/inmigracion/permiso-trabajo',
      '/inmigracion/renovacion-permiso-trabajo', '/inmigracion/asilo', '/inmigracion/pasaporte-americano',
      '/inmigracion/pasaporte-otros-paises', '/inmigracion/tarjeta-social-security', '/inmigracion/affidavit-of-support',
      '/inmigracion/cartas-buena-moral', '/inmigracion/traducciones-certificadas', '/inmigracion/formularios-inmigracion',
      '/bienes-raices/', '/bienes-raices/comprar-casa', '/bienes-raices/comprar-terreno',
      '/dmv/', '/dmv/citas-dmv', '/dmv/formularios-dmv', '/dmv/registracion-vehiculo', '/dmv/duplicado-titulo', '/dmv/permiso-conducir', '/dmv/traducciones-dmv', ...CORTE_OTROS_BUILT,
    ]);
  });

  it('noindex: creación de licencia (pregunta 34), asilo y Real Estate mientras falte el brokerage', () => {
    const re = ['/bienes-raices/', '/bienes-raices/comprar-casa', '/bienes-raices/comprar-terreno'];
    expect(ROUTES.filter((r) => r.noindex).map((r) => r.es)).toEqual(['/negocio/creacion-licencia', '/inmigracion/asilo', ...(REAL_ESTATE_PENDING ? re : []), ...DMV_ES, '/corte/ordenes-proteccion', '/corte/traducciones-corte', '/otros/ayuda-citas']);
  });

  it('DMV: las 14 rutas (ES y EN) son noindex y quedan fuera del sitemap; Negocio no', () => {
    const en = ['/en/dmv/', '/en/dmv/dmv-appointments', '/en/dmv/dmv-forms', '/en/dmv/vehicle-registration', '/en/dmv/title-duplicate', '/en/dmv/drivers-permit', '/en/dmv/dmv-translations'];
    for (const path of [...DMV_ES, ...en]) {
      expect(isNoindex(path), path).toBe(true);
      expect(inSitemap(SITE_URL + path), path).toBe(false);
    }
    expect(isNoindex('/negocio/')).toBe(false);
  });
});

describe('Corte y Otros (13 rutas, EN construido)', () => {
  it('registra las 13 rutas ES con su gemela EN, enBuilt true', () => {
    for (const [i, es] of CORTE_OTROS_ES.entries()) {
      const r = ROUTES.find((x) => x.es === es);
      expect(r, es).toBeDefined();
      expect(r!.en).toBe(CORTE_OTROS_EN[i]);
      expect(r!.enBuilt, es).toBe(CORTE_OTROS_BUILT.includes(es));
    }
  });
  it('noindex en las 6 rutas marcadas (ES+EN) y fuera del sitemap; las otras 20 se indexan', () => {
    for (const path of [...CORTE_OTROS_ES, ...CORTE_OTROS_EN]) {
      const marked = CORTE_OTROS_NOINDEX.includes(path);
      expect(isNoindex(path), path).toBe(marked);
      if (marked) expect(inSitemap(SITE_URL + path), path).toBe(false);
    }
  });
});

describe('isNoindex (noindex desde ROUTES: una sola fuente para <meta robots> y sitemap)', () => {
  const routes: RoutePair[] = [
    { es: '/inmigracion/asilo', en: '/en/immigration/asylum', enBuilt: true, noindex: true },
    { es: '/inmigracion/', en: '/en/immigration/', enBuilt: true },
  ];

  it('marca la página ES y su gemela EN', () => {
    expect(isNoindex('/inmigracion/asilo', routes)).toBe(true);
    expect(isNoindex('/en/immigration/asylum', routes)).toBe(true);
  });

  it('tolera la barra final', () => {
    expect(isNoindex('/inmigracion/asilo/', routes)).toBe(true);
    expect(isNoindex('/en/immigration/asylum/', routes)).toBe(true);
  });

  it('las demás rutas (registradas o no) se indexan', () => {
    expect(isNoindex('/inmigracion/', routes)).toBe(false);
    expect(isNoindex('/en/immigration', routes)).toBe(false);
    expect(isNoindex('/pagina-inexistente', routes)).toBe(false);
  });
});

describe('inSitemap (filtro de @astrojs/sitemap)', () => {
  const routes: RoutePair[] = [
    { es: '/inmigracion/asilo', en: '/en/immigration/asylum', enBuilt: true, noindex: true },
    { es: '/inmigracion/', en: '/en/immigration/', enBuilt: true },
    { es: '/bienes-raices/', en: '/en/real-estate/', enBuilt: false },
  ];
  const url = (p: string) => `${SITE_URL}${p}`;

  it('incluye páginas ES y EN construidas', () => {
    expect(inSitemap(url('/inmigracion/'), routes)).toBe(true);
    expect(inSitemap(url('/en/immigration/'), routes)).toBe(true);
    expect(inSitemap(url('/contacto/'), routes)).toBe(true);
  });

  it('excluye EN sin construir', () => {
    expect(inSitemap(url('/en/real-estate/'), routes)).toBe(false);
  });

  it('excluye páginas noindex en ES y EN', () => {
    expect(inSitemap(url('/inmigracion/asilo/'), routes)).toBe(false);
    expect(inSitemap(url('/en/immigration/asylum/'), routes)).toBe(false);
  });
});
