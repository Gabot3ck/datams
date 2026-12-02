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

export const mainOf = (html: string): string =>
  html.slice(html.indexOf('<main'), html.indexOf('</main>'));

/** Textos literales del grupo "Lo que no cubre" (§1.12) que exige cada página nueva. */
export const NO_CUBRE_BASE: readonly string[] = [
  'No somos abogados ni damos asesoría legal.',
  'Ante el IRS te acompañamos solo en auditorías de declaraciones que preparamos nosotros.',
  'No te representamos en cobranza: deudas, planes de pago ni Offer in Compromise.',
  'No te representamos en apelaciones ante el IRS.',
];

// VisitCard imprime el horario de BUSINESS con " – " ("2 de enero – 15 de abril", "9:00 AM – 10:00 PM",
// "Lun – Sáb"). Es dato del sistema, no copy: se excluye para que "–" siga prohibido en el resto.
const HOURS_TOKEN = String.raw`(?:\d{1,2}:\d{2} [AP]M|\d{1,2} de \p{L}+|\p{Lu}\p{Ll}{2,3}|\p{Lu}\p{Ll}+ \d{1,2})`;
const HOURS_RANGE = new RegExp(`${HOURS_TOKEN} – ${HOURS_TOKEN}`, 'gu');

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
  opts: { h1: string; pillarHref: string },
): void {
  expect((html.match(/<h1/g) ?? []).length).toBe(1);
  expect(html).toContain(opts.h1);
  expect(html).toContain('"@type":"Service"');
  expect((html.match(/"@type":"FAQPage"/g) ?? []).length).toBe(1);
  expect(html).toContain(`href="${opts.pillarHref}"`);
  expect(breadcrumbLastName(html)).toBe(opts.h1);

  const main = mainOf(html);
  expect(html.indexOf('<main')).toBeGreaterThan(-1);
  expect(main.length).toBeGreaterThan(0);
  expect(main).not.toMatch(/—/);
  expect(main.replace(HOURS_RANGE, '')).not.toMatch(/–/);
  expect(main).not.toMatch(/sin sorpresas/i);
  expect(main).not.toMatch(/agendar|cita previa/i);
  expect(main).not.toMatch(/certificad/i);
  expect(main).not.toMatch(/notari[oa]/i);
  expect(main).not.toMatch(/garantizamos/i);
  expect(main).not.toMatch(/negociamos/i);
  expect(main).not.toMatch(/te representamos (en|ante)[^.]*(deuda|pago|cobranza)/i);
  expect(main).toContain('Lo que no cubre');
  expect(main).toContain('No somos abogados');
}
