import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
import { getContainerRenderer } from '@astrojs/react';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { expect } from 'vitest';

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

const breadcrumbLastName = (html: string): string | undefined => {
  const scripts = html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
  for (const [, json] of scripts) {
    const data = JSON.parse(json);
    if (data['@type'] === 'BreadcrumbList') return data.itemListElement.at(-1)?.name;
  }
  return undefined;
};

export function expectServicePageBasics(
  html: string,
  opts: { h1: string; pillarHref: string; noCubreTitle?: string },
): void {
  expect((html.match(/<h1/g) ?? []).length).toBe(1);
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '';
  expect(decodeEntities(h1.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim()).toBe(opts.h1);
  expect(html).toContain('"@type":"Service"');
  expect((html.match(/"@type":"FAQPage"/g) ?? []).length).toBe(1);
  expect(html).toContain(`href="${opts.pillarHref}"`);
  expect(breadcrumbLastName(html)).toBe(opts.h1);

  const main = mainOf(html);
  expect(html.indexOf('<main')).toBeGreaterThan(-1);
  expect(main.length).toBeGreaterThan(0);
  expect(main).not.toMatch(/—/);
  expect(main).not.toMatch(/sin sorpresas/i);
  expect(main).not.toMatch(/agendar|cita previa/i);
  expect(main).not.toMatch(/certificad/i);
  expect(main).not.toMatch(/notari[oa]/i);
  expect(main).not.toMatch(/garantizamos/i);
  expect(main).not.toMatch(/negociamos/i);
  expect(main).not.toMatch(/(?<!no )te representamos (en|ante)[^.]*(deuda|pago|cobranza)/i);
  expect(main).toContain(opts.noCubreTitle ?? 'Lo que no cubre');
  expect(main).toContain('No somos abogados');
}
