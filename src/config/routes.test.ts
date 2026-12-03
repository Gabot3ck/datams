import { describe, expect, it } from 'vitest';
import { getAlternates, ROUTES } from './routes';
import { SITE_URL } from './site';

describe('getAlternates', () => {
  it('para una ruta ES con contraparte EN sin construir: en = null', () => {
    const alt = getAlternates('/bienes-raices/comprar-casa');
    expect(alt.es).toBe(`${SITE_URL}/bienes-raices/comprar-casa`);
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

describe('ROUTES', () => {
  it('incluye los 3 pilares y sus 14 hijas + home + contacto (18)', () => {
    expect(ROUTES.length).toBeGreaterThanOrEqual(18);
  });
  it('enBuilt=true: páginas generales, menú Taxes (Taxes, IRS, ITIN-EIN), Notary Public y Negocio', () => {
    expect(ROUTES.filter((r) => r.enBuilt).map((r) => r.es)).toEqual([
      '/', '/contacto', '/nosotros', '/politica-de-privacidad', '/aviso-legal',
      '/taxes/', '/taxes/declaracion-personal', '/taxes/declaracion-negocio', '/taxes/todos-los-estados',
      '/taxes/extension', '/taxes/enmiendas', '/taxes/seguimiento-reembolso', '/taxes/formularios-1099',
      '/irs/', '/irs/solucion-deudas', '/irs/auditorias', '/irs/resolucion-cartas', '/irs/acuerdos-pago',
      '/irs/transcripciones', '/irs/verificacion-identidad',
      '/itin-ein/', '/itin-ein/solicitar-itin', '/itin-ein/renovar-itin', '/itin-ein/solicitar-ein',
      '/negocio/asesoria-impuestos-negocio',
      '/notary-public/', '/notary-public/power-of-attorney', '/notary-public/carta-poder', '/notary-public/permiso-salida-menores',
      '/notary-public/autorizacion-vehiculo-corralon', '/notary-public/titulos-casas-moviles', '/notary-public/affidavit',
      '/notary-public/contrato-renta', '/notary-public/contrato-pago', '/notary-public/testamentos', '/notary-public/quit-claim-deed',
      '/notary-public/correccion-nombre', '/notary-public/apostillas-actas', '/notary-public/apostilla-carta-poder',
      '/notary-public/apostilla-permiso-viaje-menores', '/notary-public/apostillas-documentos',
    ]);
  });
});
