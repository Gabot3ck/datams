import { describe, expect, it } from 'vitest';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { NO_CUBRE_BASE_EN, expectServicePageBasics, mainOf, renderPage } from './service-page';
import { ROUTES } from '@config/routes';
import { SITE_URL } from '@config/site';
import type { ServicePageI18n } from '../data/service-page';

export interface EnServicePageCase {
  es: string;
  en: string;
  page: AstroComponentFactory;
  esPage: AstroComponentFactory;
  content: ServicePageI18n;
  pillar?: boolean;
  /** Permite "certified/certification" (solo traducciones certificadas). */
  allowCertified?: boolean;
}

const builtEn = new Set(ROUTES.filter((r) => r.enBuilt).map((r) => r.en.replace(/\/$/, '')));
const builtEnEs = new Set(ROUTES.filter((r) => r.enBuilt).map((r) => r.es.replace(/\/$/, '')));
const hrefsOf = (html: string) => [...html.matchAll(/href="([^"#]+)/g)].map((m) => m[1]);

/**
 * Batería común de una página de servicio EN hecha con ServicePage y su gemela ES.
 * `pillarHref`: pilar EN de la categoría (lo exige la BreadcrumbList).
 */
export function describeEnServicePages(
  cases: EnServicePageCase[],
  pillarHref: string,
  opts: { noCubreTexts?: readonly string[]; allowNotary?: boolean; pillarNoCubreTitle?: string; pendingEnHrefs?: readonly string[] } = {},
): void {
  const noCubreTexts = opts.noCubreTexts ?? NO_CUBRE_BASE_EN;
  describe.each(cases)('$en', ({ es, en, page, esPage, content, pillar, allowCertified }) => {
    const render = () => renderPage(page, en);

    it('cumple lo básico de una página de servicio en inglés', async () => {
      expectServicePageBasics(await render(), {
        lang: 'en',
        h1: content.en.breadcrumbLabel,
        pillarHref,
        noCubreTitle: pillar ? (opts.pillarNoCubreTitle ?? "What we don't do") : "What's not covered",
        noCubreTexts,
        allowNotary: opts.allowNotary,
        allowCertified,
      });
    });

    it('incluye los 4 textos legales de "What\'s not covered"', async () => {
      const main = mainOf(await render()).replace(/&#39;/g, "'");
      for (const t of noCubreTexts) expect(main).toContain(t);
    });

    it('el H1 es heading + headingAccent, en ES y EN', () => {
      for (const lang of ['es', 'en'] as const) {
        const h = content[lang].hero;
        expect(content[lang].breadcrumbLabel).toBe(`${h.heading} ${h.headingAccent}`);
      }
    });

    it('title y description en largo razonable y distintos del ES', () => {
      expect(content.en.title.length).toBeLessThanOrEqual(60);
      expect(content.en.description.length).toBeLessThanOrEqual(160);
      expect(content.en.title).not.toBe(content.es.title);
    });

    it('tiene la misma estructura que el ES', () => {
      const { es: e, en: n } = content;
      expect(n.hero.paragraphs.length).toBe(e.hero.paragraphs.length);
      expect(n.hero.imagePosition).toBe(e.hero.imagePosition);
      expect(n.features.items.map((i) => i.icon)).toEqual(e.features.items.map((i) => i.icon));
      expect(n.includes.groups.map((g) => [g.id, g.tone])).toEqual(e.includes.groups.map((g) => [g.id, g.tone]));
      expect(n.process.steps.length).toBe(e.process.steps.length);
      expect(n.related.cards.map((c) => c.image.src)).toEqual(e.related.cards.map((c) => c.image.src));
      expect(n.faq.items.length).toBe(e.faq.items.length);
    });

    it('no enlaza a la versión ES de una página que ya tiene gemela EN, y sus enlaces /en existen', async () => {
      const hrefs = hrefsOf(mainOf(await render()));
      expect(hrefs.filter((h) => builtEnEs.has(h.replace(/\/$/, '')) && h !== '/')).toEqual([]);
      for (const h of hrefs.filter((h) => h.startsWith('/en/') && !opts.pendingEnHrefs?.includes(h))) expect(builtEn).toContain(h.replace(/\/$/, ''));
    });

    it('hreflang enlaza la gemela ES y la EN', async () => {
      const html = await render();
      expect(html).toContain(`hreflang="es" href="${SITE_URL}${es}"`);
      expect(html).toContain(`hreflang="en" href="${SITE_URL}${en}"`);
    });

    it('la página ES anuncia su gemela EN', async () => {
      expect(await renderPage(esPage, es)).toContain(`hreflang="en" href="${SITE_URL}${en}"`);
    });
  });
}
