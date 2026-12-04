import { describe, expect, it } from 'vitest';
import { describeEnServicePages } from '../../../test/service-page-en';
import { NO_CUBRE_REAL_ESTATE_EN, mainOf, renderPage } from '../../../test/service-page';
import { REAL_ESTATE, REAL_ESTATE_PENDING } from '@config/site';

import Pillar from './index.astro';
import BuyAHome from './buy-a-home.astro';
import BuyLand from './buy-land.astro';

import EsPillar from '../../bienes-raices/index.astro';
import EsBuyAHome from '../../bienes-raices/comprar-casa.astro';
import EsBuyLand from '../../bienes-raices/comprar-terreno.astro';

import { content as cPillar } from '../../../data/bienes-raices/index';
import { content as cBuyAHome } from '../../../data/bienes-raices/comprar-casa';
import { content as cBuyLand } from '../../../data/bienes-raices/comprar-terreno';

describeEnServicePages(
  [
    { es: '/bienes-raices/', en: '/en/real-estate/', page: Pillar, esPage: EsPillar, content: cPillar, pillar: true },
    { es: '/bienes-raices/comprar-casa', en: '/en/real-estate/buy-a-home', page: BuyAHome, esPage: EsBuyAHome, content: cBuyAHome },
    { es: '/bienes-raices/comprar-terreno', en: '/en/real-estate/buy-land', page: BuyLand, esPage: EsBuyLand, content: cBuyLand },
  ],
  '/en/real-estate/',
  { noCubreTexts: NO_CUBRE_REAL_ESTATE_EN },
);

describe('/en/real-estate: reglas propias (DECISIONES §3.15)', () => {
  const cases = [
    { path: '/en/real-estate/', page: Pillar, content: cPillar },
    { path: '/en/real-estate/buy-a-home', page: BuyAHome, content: cBuyAHome },
    { path: '/en/real-estate/buy-land', page: BuyLand, content: cBuyLand },
  ];

  it.each(cases)('$path: brokerage y licencia en el recuadro destacado, y Equal Housing Opportunity', async ({ path, page }) => {
    const main = mainOf(await renderPage(page, path));
    const note = main.match(/<p[^>]*role="note"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '';
    expect(note).toContain(REAL_ESTATE.brokerage);
    expect(note).toContain(REAL_ESTATE.license);
    expect(main).toMatch(/Equal Housing Opportunity/);
  });

  it.each(cases)('$path: "Service in English and Spanish" y no promete préstamos', async ({ page, path, content }) => {
    expect(JSON.stringify(content.en)).toMatch(/Service in English and Spanish/);
    const main = mainOf(await renderPage(page, path)).replace(/<[^>]+>/g, ' ');
    expect(main).not.toMatch(/\bwe (approve|get you) (your |a )?(loan|mortgage)|help you get (a|your) (loan|mortgage)|(?<!\bnot )get approved|save you|lowest rates?|best (rates?|prices?|deals?)/i);
  });

  it.each(cases)('$path: sin venta, sin "buy with us", sin lenguaje excluyente ni "advisor"', async ({ page, path }) => {
    const html = mainOf(await renderPage(page, path));
    const text = html.replace(/<[^>]+>/g, ' ');
    expect(text).not.toMatch(/\b(we sell|sell your (home|house|land)|listings?)\b|buy with us/i);
    expect(text).not.toMatch(/perfect for families|adults only|no children|only for/i);
    expect(html).not.toMatch(/advisor/i);
  });

  it.each(cases)('$path: JSON-LD Service sin proveedor, y noindex mientras falte el brokerage', async ({ page, path }) => {
    const html = await renderPage(page, path);
    const service = html.match(/\{[^<]*"@type":"Service"[^<]*\}/)?.[0] ?? '';
    expect(service).toContain('"@type":"Service"');
    expect(service).not.toContain('"provider"');
    if (REAL_ESTATE_PENDING) expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });

  it('buy-a-home: FAQ de ITIN sin promesas, con enlace a itin-application', async () => {
    const faq = cBuyAHome.en.faq.items.find((f) => /ITIN/.test(f.q));
    expect(faq?.a).toMatch(/Ask the agent/);
    expect(mainOf(await renderPage(BuyAHome, '/en/real-estate/buy-a-home'))).toContain('href="/en/itin-ein/itin-application"');
  });
});
