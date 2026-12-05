import { canonicalURL, REAL_ESTATE_PENDING, stripTrailingSlash } from './site';

/** Real Estate: noindex mientras falte el brokerage (NAC 645.610); se quita solo al cargar el dato en site.ts. */
const RE_NOINDEX = REAL_ESTATE_PENDING ? ({ noindex: true } as const) : {};

/** Servicios DMV: noindex hasta que el cliente confirme el registro NRS 240A (pregunta 29). Quitar cuando lo confirme. */
const DMV_NOINDEX = { noindex: true } as const;

export interface RoutePair {
  es: string;
  en: string;
  enBuilt: boolean;
  /**
   * La página (ES y su gemela EN) lleva `<meta name="robots" content="noindex,follow">`
   * y queda fuera del sitemap. Única fuente: lo leen BaseLayout e `inSitemap`.
   */
  noindex?: true;
}

export const ROUTES: RoutePair[] = [
  { es: '/',                            en: '/en',                            enBuilt: true  },
  { es: '/contacto',                    en: '/en/contact',                    enBuilt: true  },
  { es: '/nosotros',                    en: '/en/about',                      enBuilt: true  },
  { es: '/politica-de-privacidad',      en: '/en/privacy-policy',             enBuilt: true  },
  { es: '/aviso-legal',                 en: '/en/legal-notice',               enBuilt: true  },
  // ── Taxes ──────────────────────────────────────────────────────────
  { es: '/taxes/',                      en: '/en/taxes/',                     enBuilt: true  },
  { es: '/taxes/declaracion-personal',  en: '/en/taxes/personal-tax-return',  enBuilt: true  },
  { es: '/taxes/declaracion-negocio',   en: '/en/taxes/business-tax-return',  enBuilt: true  },
  { es: '/taxes/todos-los-estados',     en: '/en/taxes/all-states',           enBuilt: true  },
  { es: '/taxes/extension',          en: '/en/taxes/tax-extension',        enBuilt: true  },
  { es: '/taxes/enmiendas',             en: '/en/taxes/amended-returns',      enBuilt: true  },
  { es: '/taxes/seguimiento-reembolso', en: '/en/taxes/refund-tracking',      enBuilt: true  },
  { es: '/taxes/formularios-1099',      en: '/en/taxes/1099-forms',           enBuilt: true  },
  // ── IRS ────────────────────────────────────────────────────────────
  { es: '/irs/',                        en: '/en/irs/',                       enBuilt: true  },
  { es: '/irs/solucion-deudas',         en: '/en/irs/tax-debt-resolution',    enBuilt: true  },
  { es: '/irs/auditorias',              en: '/en/irs/audits',                 enBuilt: true  },
  { es: '/irs/resolucion-cartas',       en: '/en/irs/irs-letters',            enBuilt: true  },
  { es: '/irs/acuerdos-pago',           en: '/en/irs/payment-plans',          enBuilt: true  },
  { es: '/irs/transcripciones',         en: '/en/irs/irs-transcripts',        enBuilt: true  },
  { es: '/irs/verificacion-identidad', en: '/en/irs/identity-verification', enBuilt: true  },
  // ── ITIN / EIN ─────────────────────────────────────────────────────
  { es: '/itin-ein/',                   en: '/en/itin-ein/',                  enBuilt: true  },
  { es: '/itin-ein/solicitar-itin',    en: '/en/itin-ein/itin-application',  enBuilt: true  },
  { es: '/itin-ein/renovar-itin',      en: '/en/itin-ein/itin-renewal',      enBuilt: true  },
  { es: '/itin-ein/solicitar-ein',     en: '/en/itin-ein/ein-application',   enBuilt: true  },
  // ── Negocio ────────────────────────────────────────────────────────
  { es: '/negocio/', en: '/en/business/', enBuilt: true  },
  { es: '/negocio/asesoria-impuestos-negocio', en: '/en/business/business-tax-advice', enBuilt: true  },
  { es: '/negocio/creacion-licencia', en: '/en/business/llc-formation', enBuilt: true, noindex: true }, // texto completo, noindex hasta que el cliente confirme si hace el trámite (pregunta 34)
  { es: '/negocio/renovacion-licencia', en: '/en/business/business-license-renewal', enBuilt: true },
  { es: '/negocio/permisos-ciudad-condado', en: '/en/business/business-permits', enBuilt: true },
  // ── Notary Public ──────────────────────────────────────────────────
  { es: '/notary-public/', en: '/en/notary-public/', enBuilt: true  },
  { es: '/notary-public/power-of-attorney', en: '/en/notary-public/power-of-attorney', enBuilt: true  },
  { es: '/notary-public/carta-poder', en: '/en/notary-public/letter-of-attorney', enBuilt: true  },
  { es: '/notary-public/permiso-salida-menores', en: '/en/notary-public/minor-travel-permit', enBuilt: true  },
  { es: '/notary-public/autorizacion-vehiculo-corralon', en: '/en/notary-public/vehicle-release-authorization', enBuilt: true  },
  { es: '/notary-public/titulos-casas-moviles', en: '/en/notary-public/mobile-home-titles', enBuilt: true  },
  { es: '/notary-public/affidavit', en: '/en/notary-public/affidavit', enBuilt: true  },
  { es: '/notary-public/contrato-renta', en: '/en/notary-public/rental-agreement', enBuilt: true  },
  { es: '/notary-public/contrato-pago', en: '/en/notary-public/payment-agreement', enBuilt: true  },
  { es: '/notary-public/testamentos', en: '/en/notary-public/wills', enBuilt: true  },
  { es: '/notary-public/quit-claim-deed', en: '/en/notary-public/quit-claim-deed', enBuilt: true  },
  { es: '/notary-public/correccion-nombre', en: '/en/notary-public/name-correction', enBuilt: true  },
  { es: '/notary-public/apostillas-actas', en: '/en/notary-public/apostille-birth-certificate', enBuilt: true  },
  { es: '/notary-public/apostilla-carta-poder', en: '/en/notary-public/apostille-letter-of-attorney', enBuilt: true  },
  { es: '/notary-public/apostilla-permiso-viaje-menores', en: '/en/notary-public/apostille-minor-travel-permit', enBuilt: true  },
  { es: '/notary-public/apostillas-documentos', en: '/en/notary-public/apostille-documents', enBuilt: true  },
  // ── Inmigración ────────────────────────────────────────────────────
  { es: '/inmigracion/', en: '/en/immigration/', enBuilt: true },
  { es: '/inmigracion/peticiones-familiares', en: '/en/immigration/family-petitions', enBuilt: true },
  { es: '/inmigracion/ciudadania-americana', en: '/en/immigration/us-citizenship', enBuilt: true },
  { es: '/inmigracion/renovacion-daca', en: '/en/immigration/daca-renewal', enBuilt: true },
  { es: '/inmigracion/residencia-permanente', en: '/en/immigration/permanent-residency', enBuilt: true },
  { es: '/inmigracion/renovacion-residencia', en: '/en/immigration/residency-renewal', enBuilt: true },
  { es: '/inmigracion/permiso-trabajo', en: '/en/immigration/work-permit', enBuilt: true },
  { es: '/inmigracion/renovacion-permiso-trabajo', en: '/en/immigration/work-permit-renewal', enBuilt: true },
  { es: '/inmigracion/asilo', en: '/en/immigration/asylum', enBuilt: true, noindex: true }, // texto mínimo hasta que el cliente confirme (duda C3)
  { es: '/inmigracion/pasaporte-americano', en: '/en/immigration/us-passport', enBuilt: true },
  { es: '/inmigracion/pasaporte-otros-paises', en: '/en/immigration/foreign-passport', enBuilt: true },
  { es: '/inmigracion/tarjeta-social-security', en: '/en/immigration/social-security-card', enBuilt: true },
  { es: '/inmigracion/affidavit-of-support', en: '/en/immigration/affidavit-of-support', enBuilt: true },
  { es: '/inmigracion/cartas-buena-moral', en: '/en/immigration/good-moral-letter', enBuilt: true },
  { es: '/inmigracion/traducciones-certificadas', en: '/en/immigration/certified-translations', enBuilt: true },
  { es: '/inmigracion/formularios-inmigracion', en: '/en/immigration/immigration-forms', enBuilt: true },
  // ── Real Estate ────────────────────────────────────────────────────
  { es: '/bienes-raices/',              en: '/en/real-estate/',               enBuilt: true, ...RE_NOINDEX },
  { es: '/bienes-raices/comprar-casa',  en: '/en/real-estate/buy-a-home',     enBuilt: true, ...RE_NOINDEX },
  { es: '/bienes-raices/comprar-terreno', en: '/en/real-estate/buy-land',     enBuilt: true, ...RE_NOINDEX },
  // ── Servicios DMV ──────────────────────────────────────────────────
  { es: '/dmv/',                        en: '/en/dmv/',                       enBuilt: true, ...DMV_NOINDEX },
  { es: '/dmv/citas-dmv',               en: '/en/dmv/dmv-appointments',       enBuilt: true, ...DMV_NOINDEX },
  { es: '/dmv/formularios-dmv',         en: '/en/dmv/dmv-forms',              enBuilt: true, ...DMV_NOINDEX },
  { es: '/dmv/registracion-vehiculo',   en: '/en/dmv/vehicle-registration',   enBuilt: true, ...DMV_NOINDEX },
  { es: '/dmv/duplicado-titulo',        en: '/en/dmv/title-duplicate',        enBuilt: true, ...DMV_NOINDEX },
  { es: '/dmv/permiso-conducir',        en: '/en/dmv/drivers-permit',         enBuilt: true, ...DMV_NOINDEX },
  { es: '/dmv/traducciones-dmv',        en: '/en/dmv/dmv-translations',       enBuilt: true, ...DMV_NOINDEX },
  // ── Formularios Corte ──────────────────────────────────────────────
  { es: '/corte/',                      en: '/en/court/',                     enBuilt: true },
  { es: '/corte/divorcios',             en: '/en/court/divorce',              enBuilt: true },
  { es: '/corte/custodia-ninos',        en: '/en/court/child-custody',        enBuilt: true },
  { es: '/corte/ordenes-proteccion',    en: '/en/court/restraining-orders',   enBuilt: true, noindex: true }, // víctimas de violencia doméstica: ayuda gratuita existe y el riesgo es alto (duda K4)
  { es: '/corte/small-claims',          en: '/en/court/small-claims',         enBuilt: true },
  { es: '/corte/traducciones-corte',    en: '/en/court/court-translations',   enBuilt: true, noindex: true }, // sin "traducción certificada/oficial" hasta que el cliente confirme (duda K6)
  // ── Otros Servicios ────────────────────────────────────────────────
  { es: '/otros/',                      en: '/en/other/',                     enBuilt: true  },
  { es: '/otros/tickets-transito',      en: '/en/other/traffic-tickets',      enBuilt: true  },
  { es: '/otros/aplicacion-empleo',     en: '/en/other/job-applications',     enBuilt: true },
  { es: '/otros/desempleo',             en: '/en/other/unemployment',         enBuilt: true },
  { es: '/otros/duplicado-actas',       en: '/en/other/birth-certificate-copy', enBuilt: true },
  { es: '/otros/ayuda-citas',           en: '/en/other/appointment-help',     enBuilt: true, noindex: true }, // §3.11, SB 169 y consulado "sin intermediarios" (dudas O1 y O2)
  { es: '/otros/copias-impresiones-fax', en: '/en/other/copies-printing-fax', enBuilt: true },
];

/** Entrada de ROUTES para un pathname ES o EN (con o sin barra final). */
function findRoute(pathname: string, routes: RoutePair[] = ROUTES): RoutePair | undefined {
  const isEn = pathname === '/en' || pathname.startsWith('/en/');
  const esPathname = isEn ? (pathname === '/en' ? '/' : pathname.slice(3)) : pathname;
  const key = stripTrailingSlash(esPathname);
  // EN con slug traducido (/en/about ↔ /nosotros): buscar por la ruta EN registrada.
  const enKey = stripTrailingSlash(pathname);
  return (
    (isEn && routes.find((r) => stripTrailingSlash(r.en) === enKey)) ||
    routes.find((r) => stripTrailingSlash(r.es) === key)
  );
}

/**
 * Resuelve las URLs alternas (hreflang) para un pathname dado.
 *
 * - Acepta tanto el pathname ES como el EN (`/en`, `/en/...`).
 * - `es` / `xDefault`: siempre la URL absoluta ES (registrada o fallback), con la
 *   forma de barra final que produce `canonicalURL` (pilares/home con barra, hijas sin).
 * - `en`: URL absoluta EN (vía `canonicalURL`) solo si la ruta está registrada y
 *   `enBuilt === true`; si no, `null`.
 * - No usa `.replace` sobre la subcadena "en" — detecta el prefijo `/en` de forma exacta
 *   para no destrozar rutas como `/taxes/enmiendas`.
 */
export function getAlternates(pathname: string): {
  es: string;
  en: string | null;
  xDefault: string;
} {
  const isEn = pathname === '/en' || pathname.startsWith('/en/');
  const esPathname = isEn ? (pathname === '/en' ? '/' : pathname.slice(3)) : pathname;
  const entry = findRoute(pathname);
  const es = canonicalURL(entry ? entry.es : stripTrailingSlash(esPathname));
  const en = entry && entry.enBuilt ? canonicalURL(entry.en) : null;

  return { es, en, xDefault: es };
}

/** true si la ruta (ES o EN) está marcada `noindex` en ROUTES. */
export function isNoindex(pathname: string, routes: RoutePair[] = ROUTES): boolean {
  return findRoute(pathname, routes)?.noindex === true;
}

/**
 * Filtro de @astrojs/sitemap. Mantiene una página si:
 * - no está marcada `noindex`, y
 * - no está bajo /en/, o ROUTES tiene una entrada enBuilt cuya ruta EN coincide.
 */
export function inSitemap(page: string, routes: RoutePair[] = ROUTES): boolean {
  const path = new URL(page).pathname;
  if (isNoindex(path, routes)) return false;
  const norm = stripTrailingSlash(path);
  if (norm !== '/en' && !path.includes('/en/')) return true;
  return routes.some((r) => r.enBuilt && stripTrailingSlash(r.en) === norm);
}
