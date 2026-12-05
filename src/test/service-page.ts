import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
import { getContainerRenderer } from '@astrojs/react';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { expect } from 'vitest';
import { SITE_URL } from '@config/site';

// Página de servicio → ServiceLayout → BaseLayout → Navbar → MegaMenu (React client:load).
// El Container necesita el renderer de React registrado o lanza NoMatchingRenderer.
const renderers = await loadRenderers([getContainerRenderer()]);

export const renderPage = async (page: AstroComponentFactory, path: string): Promise<string> =>
  (await AstroContainer.create({ renderers })).renderToString(page, {
    request: new Request('http://example.com' + path),
  });

export const mainOf = (html: string): string => {
  const start = html.indexOf('<main');
  const end = html.indexOf('</main>');
  if (start === -1 || end === -1) throw new Error('El HTML renderizado no tiene <main>…</main>');
  return html.slice(start, end);
};

const decodeEntities = (s: string): string =>
  s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

/** Cada título de paso debe aparecer dentro de <main> (el breadcrumb ya usa un <ol>, por eso no se prueba <ol>). */
export function expectProcessSteps(html: string, titles: string[]): void {
  const main = decodeEntities(mainOf(html));
  for (const t of titles) expect(main).toContain(t);
}

/** Textos literales del grupo "Lo que no cubre" (§1.12) que exige cada página nueva. */
export const NO_CUBRE_BASE: readonly string[] = [
  'No somos abogados ni damos asesoría legal.',
  'Ante el IRS te acompañamos solo en auditorías de declaraciones que preparamos nosotros.',
  'No te representamos en cobranza: deudas, planes de pago ni Offer in Compromise.',
  'No te representamos en apelaciones ante el IRS.',
];

/** Versión EN de NO_CUBRE_BASE (misma regla AFSP: §1.7 y §1.12). */
export const NO_CUBRE_BASE_EN: readonly string[] = [
  'We are not attorneys and do not give legal advice.',
  'With the IRS, we only assist you in audits of returns we prepared.',
  'We do not represent you in collections: tax debts, payment plans or Offer in Compromise.',
  'We do not represent you in IRS appeals.',
];

/** Textos literales de "Lo que no hacemos / no cubre" de las 16 páginas de Notary Public. */
export const NO_CUBRE_NOTARY: readonly string[] = [
  'No somos abogados ni damos asesoría legal.',
  'No decidimos qué debe decir tu documento ni si te conviene firmarlo.',
  'No emitimos apostillas ni actas: las emiten oficinas del gobierno.',
  'No prometemos que una institución, consulado o país acepte tu documento.',
];

/** Versión EN de NO_CUBRE_NOTARY: mismos 4 textos, mismo orden. */
export const NO_CUBRE_NOTARY_EN: readonly string[] = [
  'We are not attorneys and do not give legal advice.',
  'We do not decide what your document should say or whether you should sign it.',
  'We do not issue apostilles or vital records: government offices issue them.',
  'We do not promise that an institution, consulate or country will accept your document.',
];

/** Textos literales de "Lo que no hacemos / no cubre" de las 16 páginas de Inmigración (mapa §4). */
export const NO_CUBRE_INMIGRACION: readonly string[] = [
  'No somos abogados ni damos asesoría legal.',
  'No decidimos qué trámite o formulario te corresponde ni si calificas.',
  'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.',
  'No prometemos resultados, tiempos ni que te aprueben el trámite.',
];

/** Versión EN de NO_CUBRE_INMIGRACION: mismos 4 textos, mismo orden. */
export const NO_CUBRE_INMIGRACION_EN: readonly string[] = [
  'We are not attorneys and do not give legal advice.',
  'We do not decide which process or form is right for you, or whether you qualify.',
  'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.',
  'We do not promise results, timelines or that your application will be approved.',
];

/** Real Estate (DECISIONES §3.15): 4 filas fijas del bloque de exclusiones, iguales en las 3 páginas. */
export const NO_CUBRE_REAL_ESTATE: readonly string[] = [
  'No somos abogados ni damos asesoría legal.',
  'No revisamos contratos, títulos ni escrituras, ni damos asesoría fiscal: eso lo hace un abogado, una title o escrow company o un CPA.',
  'No somos prestamistas ni aprobamos préstamos: lo decide tu prestamista.',
  'No prometemos precios, tasas, plazos ni que te acepten una oferta.',
];

/** Negocio (DECISIONES §3.11, §3.13): 4 filas fijas del bloque de exclusiones, iguales en las 4 páginas. */
export const NO_CUBRE_NEGOCIO: readonly string[] = [
  'No somos abogados ni damos asesoría legal.',
  'No decidimos por ti qué estructura te conviene (LLC, Sole Proprietor u otra) ni si tu negocio la necesita.',
  'No prometemos que el estado, la ciudad o el condado aprueben tu solicitud, ni en cuánto tiempo.',
  'No actuamos como agente registrado ni representamos a tu negocio ante el estado, la ciudad o el condado.',
];

/** Versión EN de NO_CUBRE_NEGOCIO: mismos 4 textos, mismo orden. */
export const NO_CUBRE_NEGOCIO_EN: readonly string[] = [
  'We are not attorneys and do not give legal advice.',
  'We do not decide for you which structure suits you (LLC, Sole Proprietor or another) or whether your business needs one.',
  'We do not promise that the state, city or county will approve your application, or how long it will take.',
  'We do not act as a registered agent or represent your business before the state, the city or the county.',
];

/** DMV (DECISIONES §1.8, §3.9): 4 filas fijas del bloque de exclusiones, iguales en las 7 páginas. */
export const NO_CUBRE_DMV: readonly string[] = [
  'No somos abogados ni damos asesoría legal.',
  'No somos el DMV ni estamos afiliados a él: somos un negocio independiente que te ayuda a preparar tus documentos.',
  'No damos citas del DMV. La cita es gratis y la sacas tú, a tu nombre, en dmv.nv.gov. Venir con nosotros no te pasa antes que a otra persona.',
  'No prometemos que el DMV apruebe tu trámite ni en cuánto tiempo.',
];

/** Versión EN de NO_CUBRE_DMV: mismos 4 textos, mismo orden. */
export const NO_CUBRE_DMV_EN: readonly string[] = [
  'We are not attorneys and do not give legal advice.',
  'We are not the DMV and are not affiliated with it: we are an independent business that helps you prepare your documents.',
  'We do not give out DMV appointments. The appointment is free and you book it yourself at dmv.nv.gov, in your name. Coming to us does not move you ahead of anyone else.',
  'We do not promise that the DMV will approve your application, or how long it will take.',
];

/** Aviso NRS 482.160 (hero.notice de las 7 páginas DMV). */
export const DMV_NOTICE =
  'Este servicio de preparación de documentos es un negocio independiente, no afiliado al Departamento de Vehículos Motorizados de Nevada (DMV).';
export const DMV_NOTICE_EN =
  'This document preparation service is a third-party business not affiliated with the Nevada Department of Motor Vehicles (DMV).';

/** Versión EN de NO_CUBRE_REAL_ESTATE: mismos 4 textos, mismo orden. */
export const NO_CUBRE_REAL_ESTATE_EN: readonly string[] = [
  'We are not attorneys and do not give legal advice.',
  'We do not review contracts, titles or deeds, or give tax advice: an attorney, a title or escrow company or a CPA does that.',
  'We are not lenders and do not approve loans: your lender decides.',
  'We do not promise prices, rates, timelines or that an offer will be accepted.',
];

type Crumb = { name: string; item?: string };

const breadcrumbItems = (html: string): Crumb[] => {
  const scripts = html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
  for (const [, json] of scripts) {
    const data = JSON.parse(json);
    if (data['@type'] === 'BreadcrumbList') return data.itemListElement;
  }
  return [];
};

const noTrailingSlash = (u: string): string => u.replace(/\/$/, '');

/** Reglas de copy y legales (ES) que valen para el texto visible y para title, meta description y JSON-LD. */
/**
 * Quita URLs (href y las absolutas del JSON-LD): un slug como `traducciones-certificadas`
 * o `/en/notary-public/` no es copy, y si no se quitara rompería las reglas de vocabulario.
 */
const withoutUrls = (text: string): string =>
  text.replace(/\b(href|src|srcset)="[^"]*"/g, '').replace(/https?:\/\/[^\s"<]+/g, '');

function expectLegalCopy(raw: string, allowCertified = false): void {
  const text = withoutUrls(raw);
  expect(text).not.toMatch(/—/);
  expect(text).not.toMatch(/sin sorpresas/i);
  expect(text).not.toMatch(/agendar|cita previa/i);
  // "Copia certificada" de un acta la emite el registro civil, y "traducción certificada" es la
  // certificación que firma quien traduce (nombre del servicio): son lo único permitido. La página
  // de traducciones (`allowCertified`) puede además usar la palabra suelta.
  if (!allowCertified) {
    expect(text.replace(/copias? certificadas?|traducci(ó|o)n(es)? certificadas?/gi, '')).not.toMatch(/certificad/i);
  }
  // Inmigración: solo llenamos formularios (8 CFR 292.1, NRS 240A).
  expect(text).not.toMatch(/consultor|asesor(a|es)? (de|en) inmigraci/i);
  // Prohibida la promesa ("te arreglamos los papeles", "te ayudamos a arreglar tus papeles"); se permite
  // la negación ("No arreglamos…") y la pregunta de la FAQ del pilar ("¿Pueden arreglarme los papeles?").
  expect(text).not.toMatch(/(?<!\bno )(?<!\bno te )(te |les )?arreglamos/i);
  expect(text).not.toMatch(/(ayudamos|vamos) a arreglar/i);
  expect(text).not.toMatch(/(?<!\bno )(te decimos si calificas|evaluamos tu caso|resolvemos tu caso)/i);
  expect(text).not.toMatch(/agilizamos/i);
  // Real Estate (DECISIONES §3.15): "Realtor" es marca de la NAR; nunca "Real State".
  expect(text).not.toMatch(/realtor|real state/i);
  expect(text).not.toMatch(/notariz/i);
  expect(text).not.toMatch(/notari[oa]/i);
  expect(text).not.toMatch(/licenciad/i);
  expect(text).not.toMatch(/garantizamos/i);
  expect(text).not.toMatch(/negociamos/i);
  expect(text).not.toMatch(/(?<!no )te representamos (en|ante)[^.]*(deuda|pago|cobranza)/i);
}

/** <title>, meta description y bloques ld+json (el Navbar y el Footer no meten nada de esto en el <head>). */
function seoTexts(html: string): string[] {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? '';
  const meta = html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1] ?? '';
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  return [decodeEntities(title), decodeEntities(meta), ...ld];
}

/** Los textos deben aparecer todos en `main` y en el orden dado. */
function expectInOrder(main: string, texts: readonly string[]): void {
  const clean = decodeEntities(main);
  let last = -1;
  for (const t of texts) {
    const at = clean.indexOf(t);
    expect(at, `falta o está fuera de orden: ${t}`).toBeGreaterThan(last);
    last = at;
  }
}

export function expectServicePageBasics(
  html: string,
  opts: {
    h1: string; pillarHref: string; noCubreTitle?: string; noCubreTexts?: readonly string[]; lang?: 'es' | 'en';
    /** Solo EN: permite "notary"/"notarized" (páginas de Notary Public). */
    allowNotary?: boolean;
    /** Permite "certificada"/"certified" (solo traducciones certificadas: la certificación es del traductor). */
    allowCertified?: boolean;
  },
): void {
  if (opts.lang === 'en') return expectServicePageBasicsEn(html, opts);
  expect((html.match(/<h1/g) ?? []).length).toBe(1);
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '';
  expect(decodeEntities(h1.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim()).toBe(opts.h1);
  expect(html).toContain('"@type":"Service"');
  expect((html.match(/"@type":"FAQPage"/g) ?? []).length).toBe(1);
  // El pilar se prueba por la BreadcrumbList (el Navbar también enlaza a los pilares).
  // En los pilares el penúltimo crumb es el propio pilar, así que no se prueba posición.
  const crumbs = breadcrumbItems(html);
  expect(crumbs.map((c) => noTrailingSlash(c.item ?? ''))).toContain(
    noTrailingSlash(SITE_URL + opts.pillarHref),
  );
  expect(crumbs.at(-1)?.name).toBe(opts.h1);

  const main = mainOf(html);
  expect(html.indexOf('<main')).toBeGreaterThan(-1);
  expect(main.length).toBeGreaterThan(0);
  expectLegalCopy(main, opts.allowCertified);
  // Las mismas reglas valen para lo que ven Google y las redes: <title>, meta description y JSON-LD.
  for (const t of seoTexts(html)) expectLegalCopy(t, opts.allowCertified);
  expect(main).toContain(opts.noCubreTitle ?? 'Lo que no cubre');
  expect(main).toContain('No somos abogados');
  if (opts.noCubreTexts) expectInOrder(main, opts.noCubreTexts);
}

/**
 * Reglas de copy y legales en inglés, para el texto visible y para title, meta description y JSON-LD.
 * `allowNotary`: en las páginas de Notary Public, "notary" y "notarize/notarized" son el término
 * correcto en inglés (NRS 240.085 prohíbe la traducción literal en otro idioma, no el inglés; duda E13).
 */
function expectLegalCopyEn(raw: string, allowNotary = false, allowCertified = false): void {
  const text = withoutUrls(raw);
  expect(text).not.toMatch(/—/);
  expect(text).not.toMatch(/no surprises/i);
  expect(text).not.toMatch(/(book|schedule|make) an? appointment/i);
  // "Birth/marriage certificate" (actas, también en el slug apostille-birth-certificate) y "certified copy"
  // (la emite el registro civil) son documentos, no credenciales.
  if (!allowCertified) {
    // "Certified translation" / "translator's certification": nombre del servicio de traducciones.
    expect(
      text.replace(/(birth|marriage)[- ]certificates?|certified cop(y|ies)|certified translations?|translator(&#39;|')s certification/gi, ''),
    ).not.toMatch(/certifi/i);
  }
  // Inmigración: solo llenamos formularios (8 CFR 292.1, NRS 240A).
  expect(text).not.toMatch(/immigration (consultant|specialist|advisor)/i);
  expect(text).not.toMatch(/we handle your case|fix your (immigration )?(papers|status)/i);
  expect(text).not.toMatch(/get (you )?(your |a )?green card|\bwe('ll| can| will)? (evaluate your case|tell you (if|whether) you qualify)/i);
  expect(text).not.toMatch(/expedite/i);
  expect(text).not.toMatch(/realtor|real state/i);
  if (!allowNotary) {
    expect(text).not.toMatch(/notariz/i);
    expect(text).not.toMatch(/\bnotary\b(?! public)/i);
  }
  expect(text).not.toMatch(/guarantee/i);
  expect(text).not.toMatch(/negotiat/i);
  expect(text).not.toMatch(/(?<!not )represent you (in|before)[^.]*(debt|payment|collection)/i);
}

/** Lo mismo que expectServicePageBasics, con las reglas de copy y legales en inglés. */
function expectServicePageBasicsEn(
  html: string,
  opts: {
    h1: string; pillarHref: string; noCubreTitle?: string; noCubreTexts?: readonly string[];
    allowNotary?: boolean; allowCertified?: boolean;
  },
): void {
  expect(html).toMatch(/<html[^>]*lang="en(-US)?"/);
  expect((html.match(/<h1/g) ?? []).length).toBe(1);
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '';
  expect(decodeEntities(h1.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim()).toBe(opts.h1);
  expect(html).toContain('"@type":"Service"');
  expect((html.match(/"@type":"FAQPage"/g) ?? []).length).toBe(1);
  const crumbs = breadcrumbItems(html);
  expect(crumbs[0]?.name).toBe('Home');
  expect(crumbs.map((c) => noTrailingSlash(c.item ?? ''))).toContain(
    noTrailingSlash(SITE_URL + opts.pillarHref),
  );
  expect(crumbs.at(-1)?.name).toBe(opts.h1);

  const main = decodeEntities(mainOf(html));
  expectLegalCopyEn(main, opts.allowNotary, opts.allowCertified);
  for (const t of seoTexts(html)) expectLegalCopyEn(t, opts.allowNotary, opts.allowCertified);
  expect(main).toContain(opts.noCubreTitle ?? "What's not covered");
  expect(main).toContain('We are not attorneys');
  if (opts.noCubreTexts) expectInOrder(main, opts.noCubreTexts);
}

/** Corte (DECISIONES §1.8, §1.10): 4 filas fijas del bloque de exclusiones, iguales en las 6 páginas. */
export const NO_CUBRE_CORTE: readonly string[] = [
  'No somos abogados ni damos asesoría legal.',
  'No representamos a nadie ante la corte: no vamos a la audiencia a hablar por ti.',
  'No elegimos qué pedir ni cuál es tu estrategia: eso lo decides tú, o lo decides con un abogado.',
  'No prometemos lo que decida el juez ni cuánto tarde la corte.',
];

/** Versión EN de NO_CUBRE_CORTE: mismos 4 textos, mismo orden. */
export const NO_CUBRE_CORTE_EN: readonly string[] = [
  'We are not attorneys and do not give legal advice.',
  'We do not represent anyone in court and we do not speak for you at hearings.',
  'We do not choose what you ask for or what your strategy is: that is up to you, or to you and an attorney.',
  'We do not promise what the judge will decide, or how long the court will take.',
];

/** Otros Servicios (DECISIONES §1.8, §3.10, §3.11): 3 filas fijas del bloque de exclusiones, iguales en las 7 páginas. */
export const NO_CUBRE_OTROS: readonly string[] = [
  'No somos abogados ni damos asesoría legal.',
  'No somos una agencia del gobierno ni estamos afiliados a una: somos un negocio independiente que te ayuda con tu trámite.',
  'No prometemos el resultado de tu trámite ni en cuánto tiempo se resuelve.',
];

/** Versión EN de NO_CUBRE_OTROS: mismos 3 textos, mismo orden. */
export const NO_CUBRE_OTROS_EN: readonly string[] = [
  'We are not attorneys and do not give legal advice.',
  'We are not a government agency and are not affiliated with one: we are an independent business that helps you with your paperwork.',
  'We do not promise the outcome of your application or how long it will take.',
];
