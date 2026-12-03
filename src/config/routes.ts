import { canonicalURL, stripTrailingSlash } from './site';

export interface RoutePair {
  es: string;
  en: string;
  enBuilt: boolean;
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
  { es: '/negocio/asesoria-impuestos-negocio', en: '/en/business/business-tax-advice', enBuilt: true  },
  // ── Notary Public ──────────────────────────────────────────────────
  { es: '/notary-public/', en: '/en/notary-public/', enBuilt: false },
  { es: '/notary-public/power-of-attorney', en: '/en/notary-public/power-of-attorney', enBuilt: false },
  { es: '/notary-public/carta-poder', en: '/en/notary-public/letter-of-attorney', enBuilt: false },
  { es: '/notary-public/permiso-salida-menores', en: '/en/notary-public/minor-travel-permit', enBuilt: false },
  { es: '/notary-public/autorizacion-vehiculo-corralon', en: '/en/notary-public/vehicle-release-authorization', enBuilt: false },
  { es: '/notary-public/titulos-casas-moviles', en: '/en/notary-public/mobile-home-titles', enBuilt: false },
  { es: '/notary-public/affidavit', en: '/en/notary-public/affidavit', enBuilt: false },
  { es: '/notary-public/contrato-renta', en: '/en/notary-public/rental-agreement', enBuilt: false },
  { es: '/notary-public/contrato-pago', en: '/en/notary-public/payment-agreement', enBuilt: false },
  { es: '/notary-public/testamentos', en: '/en/notary-public/wills', enBuilt: false },
  { es: '/notary-public/quit-claim-deed', en: '/en/notary-public/quit-claim-deed', enBuilt: false },
  { es: '/notary-public/correccion-nombre', en: '/en/notary-public/name-correction', enBuilt: false },
  { es: '/notary-public/apostillas-actas', en: '/en/notary-public/apostille-birth-certificate', enBuilt: false },
  { es: '/notary-public/apostilla-carta-poder', en: '/en/notary-public/apostille-letter-of-attorney', enBuilt: false },
  { es: '/notary-public/apostilla-permiso-viaje-menores', en: '/en/notary-public/apostille-minor-travel-permit', enBuilt: false },
  { es: '/notary-public/apostillas-documentos', en: '/en/notary-public/apostille-documents', enBuilt: false },
  // ── Real Estate ────────────────────────────────────────────────────
  { es: '/bienes-raices/',              en: '/en/real-estate/',               enBuilt: false },
  { es: '/bienes-raices/comprar-casa',  en: '/en/real-estate/buy-a-home',     enBuilt: false },
  { es: '/bienes-raices/comprar-terreno', en: '/en/real-estate/buy-land',     enBuilt: false },
];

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
  const key = stripTrailingSlash(esPathname);

  // EN con slug traducido (/en/about ↔ /nosotros): buscar por la ruta EN registrada.
  const enKey = stripTrailingSlash(pathname);
  const entry =
    (isEn && ROUTES.find((r) => stripTrailingSlash(r.en) === enKey)) ||
    ROUTES.find((r) => stripTrailingSlash(r.es) === key);
  const es = canonicalURL(entry ? entry.es : key);
  const en = entry && entry.enBuilt ? canonicalURL(entry.en) : null;

  return { es, en, xDefault: es };
}
