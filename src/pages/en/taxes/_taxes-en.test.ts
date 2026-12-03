import { describe, expect, it } from 'vitest';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import {
  NO_CUBRE_BASE_EN,
  expectServicePageBasics,
  mainOf,
  renderPage,
} from '../../../test/service-page';
import { ROUTES } from '@config/routes';
import { SITE_URL } from '@config/site';
import type { ServicePageI18n } from '../../../data/service-page';

import Pillar from './index.astro';
import Personal from './personal-tax-return.astro';
import Business from './business-tax-return.astro';
import AllStates from './all-states.astro';
import Extension from './tax-extension.astro';
import Amended from './amended-returns.astro';
import Refund from './refund-tracking.astro';
import Forms1099 from './1099-forms.astro';

import { content as cPillar } from '../../../data/taxes/index';
import { content as cPersonal } from '../../../data/taxes/declaracion-personal';
import { content as cBusiness } from '../../../data/taxes/declaracion-negocio';
import { content as cAllStates } from '../../../data/taxes/todos-los-estados';
import { content as cExtension } from '../../../data/taxes/extension';
import { content as cAmended } from '../../../data/taxes/enmiendas';
import { content as cRefund } from '../../../data/taxes/seguimiento-reembolso';
import { content as c1099 } from '../../../data/taxes/formularios-1099';

const pages: { es: string; en: string; page: AstroComponentFactory; content: ServicePageI18n; pillar?: boolean }[] = [
  { es: '/taxes/', en: '/en/taxes/', page: Pillar, content: cPillar, pillar: true },
  { es: '/taxes/declaracion-personal', en: '/en/taxes/personal-tax-return', page: Personal, content: cPersonal },
  { es: '/taxes/declaracion-negocio', en: '/en/taxes/business-tax-return', page: Business, content: cBusiness },
  { es: '/taxes/todos-los-estados', en: '/en/taxes/all-states', page: AllStates, content: cAllStates },
  { es: '/taxes/extension', en: '/en/taxes/tax-extension', page: Extension, content: cExtension },
  { es: '/taxes/enmiendas', en: '/en/taxes/amended-returns', page: Amended, content: cAmended },
  { es: '/taxes/seguimiento-reembolso', en: '/en/taxes/refund-tracking', page: Refund, content: cRefund },
  { es: '/taxes/formularios-1099', en: '/en/taxes/1099-forms', page: Forms1099, content: c1099 },
];

const builtEn = new Set(ROUTES.filter((r) => r.enBuilt).map((r) => r.en.replace(/\/$/, '')));
const hrefsOf = (html: string) => [...html.matchAll(/href="([^"#]+)/g)].map((m) => m[1]);

describe.each(pages)('$en', ({ es, en, page, content, pillar }) => {
  const render = () => renderPage(page, en);

  it('cumple lo básico de una página de servicio en inglés', async () => {
    expectServicePageBasics(await render(), {
      lang: 'en',
      h1: content.en.breadcrumbLabel,
      pillarHref: '/en/taxes/',
      noCubreTitle: pillar ? "What we don't do" : "What's not covered",
    });
  });

  it('incluye los 4 textos legales de "What\'s not covered"', async () => {
    const main = mainOf(await render()).replace(/&#39;/g, "'");
    for (const t of NO_CUBRE_BASE_EN) expect(main).toContain(t);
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
    expect(n.features.items.map((i) => i.icon)).toEqual(e.features.items.map((i) => i.icon));
    expect(n.includes.groups.map((g) => [g.id, g.tone])).toEqual(e.includes.groups.map((g) => [g.id, g.tone]));
    expect(n.process.steps.length).toBe(e.process.steps.length);
    expect(n.related.cards.map((c) => c.image.src)).toEqual(e.related.cards.map((c) => c.image.src));
    expect(n.faq.items.length).toBe(e.faq.items.length);
  });

  it('no enlaza a páginas de Taxes en español y sus enlaces /en existen', async () => {
    const hrefs = hrefsOf(mainOf(await render()));
    expect(hrefs.filter((h) => h.startsWith('/taxes/'))).toEqual([]);
    for (const h of hrefs.filter((h) => h.startsWith('/en/'))) expect(builtEn).toContain(h.replace(/\/$/, ''));
  });

  it('hreflang enlaza la gemela ES y la EN', async () => {
    const html = await render();
    expect(html).toContain(`hreflang="es" href="${SITE_URL}${es}"`);
    expect(html).toContain(`hreflang="en" href="${SITE_URL}${en}"`);
  });

  it('la página ES ahora anuncia su gemela EN', async () => {
    const { default: esPage } = await import(`../../taxes/${es === '/taxes/' ? 'index' : es.split('/').pop()}.astro`);
    expect(await renderPage(esPage, es)).toContain(`hreflang="en" href="${SITE_URL}${en}"`);
  });
});
