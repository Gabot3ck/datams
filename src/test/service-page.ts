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
function expectLegalCopy(text: string): void {
  expect(text).not.toMatch(/—/);
  expect(text).not.toMatch(/sin sorpresas/i);
  expect(text).not.toMatch(/agendar|cita previa/i);
  // "Copia certificada" de un acta la emite el registro civil: es lo único permitido.
  expect(text.replace(/copias? certificadas?/gi, '')).not.toMatch(/certificad/i);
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
  expectLegalCopy(main);
  // Las mismas reglas valen para lo que ven Google y las redes: <title>, meta description y JSON-LD.
  for (const t of seoTexts(html)) expectLegalCopy(t);
  expect(main).toContain(opts.noCubreTitle ?? 'Lo que no cubre');
  expect(main).toContain('No somos abogados');
  if (opts.noCubreTexts) expectInOrder(main, opts.noCubreTexts);
}

/**
 * Reglas de copy y legales en inglés, para el texto visible y para title, meta description y JSON-LD.
 * `allowNotary`: en las páginas de Notary Public, "notary" y "notarize/notarized" son el término
 * correcto en inglés (NRS 240.085 prohíbe la traducción literal en otro idioma, no el inglés; duda E13).
 */
function expectLegalCopyEn(text: string, allowNotary = false): void {
  expect(text).not.toMatch(/—/);
  expect(text).not.toMatch(/no surprises/i);
  expect(text).not.toMatch(/(book|schedule|make) an? appointment/i);
  // "Birth/marriage certificate" (actas, también en el slug apostille-birth-certificate) y "certified copy"
  // (la emite el registro civil) son documentos, no credenciales.
  expect(text.replace(/(birth|marriage)[- ]certificates?|certified cop(y|ies)/gi, '')).not.toMatch(/certifi/i);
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
  opts: { h1: string; pillarHref: string; noCubreTitle?: string; noCubreTexts?: readonly string[]; allowNotary?: boolean },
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
  expectLegalCopyEn(main, opts.allowNotary);
  for (const t of seoTexts(html)) expectLegalCopyEn(t, opts.allowNotary);
  expect(main).toContain(opts.noCubreTitle ?? "What's not covered");
  expect(main).toContain('We are not attorneys');
  if (opts.noCubreTexts) expectInOrder(main, opts.noCubreTexts);
}
