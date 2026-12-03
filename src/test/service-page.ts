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

export function expectServicePageBasics(
  html: string,
  opts: { h1: string; pillarHref: string; noCubreTitle?: string; lang?: 'es' | 'en' },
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
  expect(main).not.toMatch(/—/);
  expect(main).not.toMatch(/sin sorpresas/i);
  expect(main).not.toMatch(/agendar|cita previa/i);
  // "Copia certificada" de un acta la emite el registro civil: es lo único permitido.
  expect(main.replace(/copias? certificadas?/gi, '')).not.toMatch(/certificad/i);
  expect(main).not.toMatch(/notariz/i);
  expect(main).not.toMatch(/notari[oa]/i);
  expect(main).not.toMatch(/garantizamos/i);
  expect(main).not.toMatch(/negociamos/i);
  expect(main).not.toMatch(/(?<!no )te representamos (en|ante)[^.]*(deuda|pago|cobranza)/i);
  expect(main).toContain(opts.noCubreTitle ?? 'Lo que no cubre');
  expect(main).toContain('No somos abogados');
}

/** Lo mismo que expectServicePageBasics, con las reglas de copy y legales en inglés. */
function expectServicePageBasicsEn(html: string, opts: { h1: string; pillarHref: string; noCubreTitle?: string }): void {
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
  expect(main).not.toMatch(/—/);
  expect(main).not.toMatch(/no surprises/i);
  expect(main).not.toMatch(/(book|schedule|make) an? appointment/i);
  expect(main).not.toMatch(/certifi/i);
  expect(main).not.toMatch(/notariz/i);
  expect(main).not.toMatch(/\bnotary\b(?! public)/i);
  expect(main).not.toMatch(/guarantee/i);
  expect(main).not.toMatch(/negotiat/i);
  expect(main).not.toMatch(/(?<!not )represent you (in|before)[^.]*(debt|payment|collection)/i);
  expect(main).toContain(opts.noCubreTitle ?? "What's not covered");
  expect(main).toContain('We are not attorneys');
}
