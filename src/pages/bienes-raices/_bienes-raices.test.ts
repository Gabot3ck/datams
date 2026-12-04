import { describe, expect, it } from 'vitest';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { NO_CUBRE_REAL_ESTATE, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import type { ServicePageI18n } from '../../data/service-page';
import { ROUTES } from '@config/routes';
import { REAL_ESTATE, REAL_ESTATE_PENDING } from '@config/site';

import Pillar from './index.astro';
import ComprarCasa from './comprar-casa.astro';
import ComprarTerreno from './comprar-terreno.astro';

import { content as cPillar } from '../../data/bienes-raices/index';
import { content as cComprarCasa } from '../../data/bienes-raices/comprar-casa';
import { content as cComprarTerreno } from '../../data/bienes-raices/comprar-terreno';

interface Case {
  path: string;
  page: AstroComponentFactory;
  content: ServicePageI18n;
}

const HIJAS: Case[] = [
  { path: '/bienes-raices/comprar-casa', page: ComprarCasa, content: cComprarCasa },
  { path: '/bienes-raices/comprar-terreno', page: ComprarTerreno, content: cComprarTerreno },
];
const TODAS: Case[] = [{ path: '/bienes-raices/', page: Pillar, content: cPillar }, ...HIJAS];

describe('/bienes-raices/ (pilar)', () => {
  const render = () => renderPage(Pillar, '/bienes-raices/');

  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: cPillar.es.breadcrumbLabel,
      pillarHref: '/',
      noCubreTitle: 'Lo que no hacemos',
      noCubreTexts: NO_CUBRE_REAL_ESTATE,
    });
  });

  it('emite ItemList con las 2 hijas y las enlaza dentro de <main>', async () => {
    const html = await render();
    const list = html.match(/"@type":"ItemList"[\s\S]*?<\/script>/)?.[0] ?? '';
    expect((list.match(/"@type":"ListItem"/g) ?? []).length).toBe(2);
    const main = mainOf(html);
    for (const { path } of HIJAS) {
      expect(list).toContain(path);
      expect(main).toContain(`href="${path}"`);
    }
  });
});

describe.each(HIJAS)('$path', ({ path, page, content }) => {
  const render = () => renderPage(page, path);

  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: content.es.breadcrumbLabel,
      pillarHref: '/bienes-raices/',
      noCubreTexts: NO_CUBRE_REAL_ESTATE,
    });
  });

  it('enlaza a sus 3 tarjetas relacionadas, y existen', async () => {
    const main = mainOf(await render());
    expect(content.es.related.cards).toHaveLength(3);
    const built = new Set(ROUTES.map((r) => r.es.replace(/\/$/, '')));
    for (const { href } of content.es.related.cards) {
      expect(main).toContain(`href="${href}"`);
      expect(built).toContain(href.replace(/\/$/, ''));
    }
  });
});

describe.each(TODAS)('$path: reglas de bienes raíces (DECISIONES §3.15)', ({ path, page, content }) => {
  it('H1 = heading + headingAccent; title ≤60 y description ≤160', () => {
    expect(content.es.breadcrumbLabel).toBe(`${content.es.hero.heading} ${content.es.hero.headingAccent}`);
    expect(content.es.title.length).toBeLessThanOrEqual(60);
    expect(content.es.description.length).toBeLessThanOrEqual(160);
  });

  it('muestra el brokerage y la licencia en un recuadro destacado del hero (NAC 645.610)', async () => {
    const main = mainOf(await renderPage(page, path));
    const note = main.match(/<p[^>]*role="note"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '';
    expect(note).toContain(REAL_ESTATE.brokerage);
    expect(note).toContain(REAL_ESTATE.license);
  });

  it('lleva la línea de igualdad de oportunidades en la vivienda', async () => {
    expect(mainOf(await renderPage(page, path))).toMatch(/Equal Housing Opportunity/);
  });

  it('no promete aprobación de préstamos ni se presenta como prestamista', async () => {
    const main = mainOf(await renderPage(page, path)).replace(/<[^>]+>/g, ' ');
    expect(main).not.toMatch(/(?<!\b(no|ni) )(te )?(aprobamos|conseguimos) (tu )?(préstamo|crédito|hipoteca|financiamiento)/i);
    expect(main).not.toMatch(/las? mejor(es)? (tasas?|ofertas?|precios?)|(?<!\bno )calificas para|ahorras|sin enganche/i);
  });

  it('no ofrece venta ni se presenta como quien vende o como el brokerage', async () => {
    const main = mainOf(await renderPage(page, path)).replace(/<[^>]+>/g, ' ');
    expect(main).not.toMatch(/\b(vendemos|vender tu (casa|terreno)|venta de (casas|terrenos))/i);
    expect(main).not.toMatch(/comprar con nosotros/i);
  });

  it('sin lenguaje excluyente (Fair Housing) y sin "asesor/a": quien atiende es la agente', async () => {
    const html = mainOf(await renderPage(page, path));
    expect(html.replace(/<[^>]+>/g, ' ')).not.toMatch(/ideal para familias|solo para|sólo para|adultos|sin niños/i);
    expect(html).not.toMatch(/\basesor(a|es|as)?(?![\wáéíóúñ])/i); // la persona (no "asesoría legal"); incluye los alt de las imágenes
  });

  it('JSON-LD Service sin Data\'s & Multiservices como proveedor (NAC 645.610)', async () => {
    const html = await renderPage(page, path);
    const service = html.match(/\{[^<]*"@type":"Service"[^<]*\}/)?.[0] ?? '';
    expect(service).toContain('"@type":"Service"');
    expect(service).not.toContain('"provider"');
  });

  it('noindex y fuera del sitemap mientras falte el brokerage', async () => {
    const html = await renderPage(page, path);
    if (REAL_ESTATE_PENDING) expect(html).toContain('<meta name="robots" content="noindex,follow">');
    else expect(html).not.toMatch(/noindex/);
  });
});

describe('reglas propias', () => {
  it('Compra de casa: FAQ de ITIN que no promete y enlace a solicitar el ITIN', async () => {
    const faq = cComprarCasa.es.faq.items.find((f) => /ITIN/.test(f.q));
    expect(faq?.a).toMatch(/Pregúntale a la agente/);
    expect(mainOf(await renderPage(ComprarCasa, '/bienes-raices/comprar-casa'))).toContain('href="/itin-ein/solicitar-itin"');
  });
});
