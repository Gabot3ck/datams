import { describe, expect, it } from 'vitest';
import { canonicalURL, SITE_URL, SITE_NAME, BUSINESS, TRUST_BAR_DEFAULT_ES, buildServiceJsonLd, buildLocalBusinessJsonLd, buildOpeningHoursSpecification, buildHoursTable } from './site';

describe('canonicalURL', () => {
  it('deja la home como raíz con barra', () => {
    expect(canonicalURL('/')).toBe(`${SITE_URL}/`);
  });
  it('agrega barra final a un pilar sin barra', () => {
    expect(canonicalURL('/taxes')).toBe(`${SITE_URL}/taxes/`);
  });
  it('conserva la barra final de un pilar', () => {
    expect(canonicalURL('/taxes/')).toBe(`${SITE_URL}/taxes/`);
  });
  it.each([
    ['/en/immigration', '/en/immigration/'],
    ['/en/business', '/en/business/'],
    ['/en/court', '/en/court/'],
    ['/en/other', '/en/other/'],
    ['/bienes-raices', '/bienes-raices/'],
    ['/en/real-estate', '/en/real-estate/'],
  ])('reconoce el pilar EN de slug traducido y Real Estate: %s', (path, expected) => {
    expect(canonicalURL(path)).toBe(`${SITE_URL}${expected}`);
  });
  it('quita la barra final de una página hija', () => {
    expect(canonicalURL('/taxes/enmiendas/')).toBe(`${SITE_URL}/taxes/enmiendas`);
  });
  it('no toca una página hija sin barra', () => {
    expect(canonicalURL('/taxes/enmiendas')).toBe(`${SITE_URL}/taxes/enmiendas`);
  });
  it('normaliza pilar en inglés', () => {
    expect(canonicalURL('/en/irs')).toBe(`${SITE_URL}/en/irs/`);
  });
  it('trata /contacto como hija (sin barra)', () => {
    expect(canonicalURL('/contacto')).toBe(`${SITE_URL}/contacto`);
  });
  it('normaliza la home EN a /en/ con barra', () => {
    expect(canonicalURL('/en')).toBe(`${SITE_URL}/en/`);
  });
  it('no rebana una ruta top-level que empieza con "en" (prefijo laxo prohibido)', () => {
    expect(canonicalURL('/enero-algo')).toBe(`${SITE_URL}/enero-algo`);
  });
});

describe('constantes', () => {
  it('marca correctamente', () => {
    expect(SITE_NAME).toBe("Data's & Multiservices");
  });
  it('teléfono en formato E.164', () => {
    expect(BUSINESS.phone).toBe('+17026400088');
  });
  it('trust bar tiene 4 ítems', () => {
    expect(TRUST_BAR_DEFAULT_ES).toHaveLength(4);
  });
});

describe('buildServiceJsonLd', () => {
  const jsonld = buildServiceJsonLd({
    name: 'Declaración de Impuestos Personales',
    description: 'Declaramos tus impuestos personales en español.',
    serviceType: 'Tax preparation',
    url: 'https://tudominio.com/taxes/declaracion-personal',
    lang: 'es',
  });
  it('es un Service con contexto schema.org', () => {
    expect(jsonld['@context']).toBe('https://schema.org');
    expect(jsonld['@type']).toBe('Service');
  });
  it('incluye provider LocalBusiness con teléfono', () => {
    const provider = jsonld.provider as Record<string, unknown>;
    expect(provider['@type']).toBe('LocalBusiness');
    expect(provider.telephone).toBe('+17026400088');
  });
  it('propaga url e inLanguage', () => {
    expect(jsonld.url).toBe('https://tudominio.com/taxes/declaracion-personal');
    expect(jsonld.inLanguage).toBe('es');
  });
  it('areaServed es Las Vegas', () => {
    const area = jsonld.areaServed as Record<string, unknown>;
    expect(area.name).toBe('Las Vegas');
  });
  it('sin provider y con otra área si se pide (Real Estate: el proveedor es el brokerage, NAC 645.610)', () => {
    const re = buildServiceJsonLd({
      name: 'Compra de terreno', description: 'x', serviceType: 'Land buyer assistance',
      url: 'https://tudominio.com/bienes-raices/comprar-terreno', lang: 'es',
      provider: false, areaServed: { '@type': 'State', name: 'Nevada' },
    });
    expect(re).not.toHaveProperty('provider');
    expect(re.areaServed).toEqual({ '@type': 'State', name: 'Nevada' });
  });
});

describe('buildLocalBusinessJsonLd', () => {
  it('arma NAP completo', () => {
    const b = buildLocalBusinessJsonLd('es');
    expect(b['@type']).toBe('LocalBusiness');
    expect(b.name).toBe("Data's & Multiservices");
    const addr = b.address as Record<string, unknown>;
    expect(addr.postalCode).toBe('89101');
  });
});

describe('buildOpeningHoursSpecification', () => {
  const spec = buildOpeningHoursSpecification([2027]);
  const find = (validFrom: string, day?: string) =>
    spec.filter((s) => s.validFrom === validFrom && (!day || s.dayOfWeek?.includes(day)));

  it('marca el 1 de enero como cerrado (00:00–00:00)', () => {
    const [closed] = find('2027-01-01');
    expect(closed).toMatchObject({ opens: '00:00', closes: '00:00', validThrough: '2027-01-01' });
  });
  it('temporada de taxes: lun–sáb 9:00–22:00 del 2 ene al 15 abr', () => {
    const [tax] = find('2027-01-02', 'Saturday');
    expect(tax).toMatchObject({ opens: '09:00', closes: '22:00', validThrough: '2027-04-15' });
    expect(tax.dayOfWeek).toHaveLength(6);
  });
  it('resto del año: lun–vie 10:00–19:00 y sáb 10:00–14:00', () => {
    expect(find('2027-04-16', 'Friday')[0]).toMatchObject({ opens: '10:00', closes: '19:00', validThrough: '2027-12-31' });
    expect(find('2027-04-16', 'Saturday')[0]).toMatchObject({ opens: '10:00', closes: '14:00' });
  });
  it('domingo no aparece en ninguna temporada', () => {
    expect(spec.some((s) => s.dayOfWeek?.includes('Sunday'))).toBe(false);
  });
  it('por defecto cubre el año actual y el siguiente', () => {
    const y = new Date().getFullYear();
    const years = new Set(buildOpeningHoursSpecification().map((s) => s.validFrom.slice(0, 4)));
    expect([...years]).toEqual([String(y), String(y + 1)]);
  });
  it('LocalBusiness y Service usan openingHoursSpecification', () => {
    expect(buildLocalBusinessJsonLd('es').openingHoursSpecification.length).toBeGreaterThan(0);
    const svc = buildServiceJsonLd({ name: 'x', description: 'x', serviceType: 'x', url: 'x', lang: 'es' });
    expect(svc.provider?.openingHoursSpecification.length ?? 0).toBeGreaterThan(0);
  });
});

describe('buildHoursTable', () => {
  it('arma las temporadas en español desde BUSINESS.seasons', () => {
    const t = buildHoursTable('es');
    expect(t.seasons).toEqual([
      { label: 'Temporada de taxes', dates: '2 de enero – 15 de abril', rows: [{ days: 'Lun – Sáb', time: '9:00 AM – 10:00 PM' }] },
      {
        label: 'Resto del año',
        dates: '16 de abril – 31 de diciembre',
        rows: [
          { days: 'Lun – Vie', time: '10:00 AM – 7:00 PM' },
          { days: 'Sábado', time: '10:00 AM – 2:00 PM' },
        ],
      },
    ]);
    expect(t.closed).toEqual(['Cerrado el 1 de enero']);
  });

  it('arma las temporadas en inglés', () => {
    const t = buildHoursTable('en');
    expect(t.seasons[0]).toEqual({ label: 'Tax season', dates: 'January 2 – April 15', rows: [{ days: 'Mon – Sat', time: '9:00 AM – 10:00 PM' }] });
    expect(t.seasons[1].rows[1]).toEqual({ days: 'Saturday', time: '10:00 AM – 2:00 PM' });
    expect(t.closed).toEqual(['Closed January 1']);
  });
});

describe('enlaces a Google Maps', () => {
  // Ficha del negocio en Google Maps (Place ID verificado 2026-12-03). Sin él,
  // Maps interpretaba "Suite 130" y mostraba "130" como destino.
  const PLACE_ID = 'ChIJkwpvw-XDyIAR9eyFYmIs2qc';

  it('las rutas apuntan a la ficha del negocio, no a la dirección suelta', () => {
    const url = new URL(BUSINESS.directionsUrl);
    expect(url.pathname).toBe('/maps/dir/');
    expect(url.searchParams.get('api')).toBe('1');
    expect(url.searchParams.get('destination_place_id')).toBe(PLACE_ID);
    expect(url.searchParams.get('destination')).not.toMatch(/suite/i);
  });

  it('el enlace de la dirección abre la ficha del negocio', () => {
    const url = new URL(BUSINESS.mapsUrl);
    expect(url.pathname).toBe('/maps/search/');
    expect(url.searchParams.get('query_place_id')).toBe(PLACE_ID);
    expect(url.searchParams.get('query')).not.toMatch(/suite/i);
  });
});
