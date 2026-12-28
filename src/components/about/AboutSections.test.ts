import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import AboutHero from './AboutHero.astro';
import TeamGrid from './TeamGrid.astro';
import ValuesSection from './ValuesSection.astro';

type Lang = 'es' | 'en';
const render = async (C: any, lang: Lang) =>
  (await AstroContainer.create()).renderToString(C, { props: { lang } });
const count = (html: string, re: RegExp) => (html.match(re) ?? []).length;

describe('AboutHero', () => {
  it('es el único H1 de la página, por idioma', async () => {
    const es = await render(AboutHero, 'es');
    expect(count(es, /<h1[\s>]/g)).toBe(1);
    expect(es).toMatch(/<h1[^>]*id="about-heading"[^>]*>\s*Las personas que te atienden en Las Vegas\s*<\/h1>/);
    expect(await render(AboutHero, 'en')).toContain('The people who serve you in Las Vegas');
  });

  it('foto grupal: carga prioritaria y nunca más ancha que 1024px', async () => {
    const html = await render(AboutHero, 'es');
    expect(html).toContain('fetchpriority="high"');
    expect(html).toContain('loading="eager"');
    const widths = [...html.matchAll(/\s(\d+)w/g)].map((m) => Number(m[1]));
    expect(widths.length).toBeGreaterThan(0);
    expect(Math.max(...widths)).toBeLessThanOrEqual(1024);
  });

  it('alt descriptivo de la foto grupal por idioma', async () => {
    const alt = (html: string) =>
      (html.match(/<img[^>]*alt="([^"]*)"/)?.[1] ?? '').replace(/&#38;|&amp;/g, '&').replace(/&#39;/g, "'");
    expect(alt(await render(AboutHero, 'es'))).toBe("Equipo de Data's & Multiservices en su oficina de Las Vegas, frente al logo de la empresa");
    expect(alt(await render(AboutHero, 'en'))).toBe("The Data's & Multiservices team at their Las Vegas office, in front of the company logo");
  });
});

describe('TeamGrid', () => {
  it('un h2 de sección y un h3 por asesor (5)', async () => {
    const es = await render(TeamGrid, 'es');
    expect(es).toMatch(/<h2[^>]*id="team-heading"/);
    expect(count(es, /<h3[\s>]/g)).toBe(5);
    // Orden de team.ts (Sulymar Ramírez ocupa el lugar de Anarella Montero, 2026-12-28).
    const order = ['David Takamura', 'Karol Bello', 'Giaccomo Takamura', 'Sulymar Ramírez', 'Sara Luna'].map((n) =>
      es.indexOf(n),
    );
    expect(order.every((i) => i > -1)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    const en = await render(TeamGrid, 'en');
    expect(en).toContain('Karol Bello');
    expect(en).toContain('Sara Luna');
    // Subtítulo para todo el equipo (no solo preparadores): hay Owner, Manager & Realtor y Notary Public.
    expect(es).toContain('Un equipo que te atiende en español y te explica cada paso.');
    expect(en).toContain('A team that serves you in Spanish and English and walks you through every step.');
  });

  it('grilla 2 → 3 columnas (patrón staff médico)', async () => {
    const html = await render(TeamGrid, 'es');
    const ul = html.match(/<ul[^>]*class="([^"]*)"/)?.[1] ?? '';
    expect(ul).toContain('grid');
    expect(ul).toMatch(/(^|\s)grid-cols-2(\s|$)/);
    expect(ul).not.toContain('grid-cols-1');
    expect(ul).toContain('lg:grid-cols-[repeat(3,');
    expect(ul).toContain('lg:justify-between');
  });

  it('cargo como antetítulo antes del nombre, sin enlace "Conoce más"', async () => {
    const html = await render(TeamGrid, 'es');
    // El h3 va primero en el DOM (lectores de pantalla); el cargo sube visualmente con order-first.
    expect(html).toMatch(/<\/h3>\s*<p[^>]*order-first[^>]*>Tax Preparer<\/p>/);
    expect(html).toMatch(/Sara Luna<\/h3>\s*<p[^>]*order-first[^>]*>Tax Preparer · Notary Public<\/p>/);
    expect(html).not.toMatch(/<a[\s>]/);
  });

  it('retratos con alt no vacío y carga diferida', async () => {
    const html = await render(TeamGrid, 'es');
    const imgs = html.match(/<img[^>]*>/g) ?? [];
    expect(imgs.length).toBe(5);
    for (const img of imgs) {
      expect(img).toMatch(/alt="[^"]+"/);
      expect(img).toContain('loading="lazy"');
    }
  });
});

describe('ValuesSection', () => {
  it('4 valores con h3, texto por idioma', async () => {
    const es = await render(ValuesSection, 'es');
    expect(es).toMatch(/<h2[^>]*id="values-heading"/);
    expect(count(es, /<h3[\s>]/g)).toBe(4);
    expect(es).toContain('aquí en Las Vegas');
    expect(es).toContain('La revisan preparadores');
    expect(await render(ValuesSection, 'en')).toContain('right here in Las Vegas');
  });

  it('H2 bicolor con el estándar .section-title (acento <em> en vino)', async () => {
    const es = await render(ValuesSection, 'es');
    expect(es).toMatch(/<h2[^>]*class="[^"]*section-title/);
    expect(es).toMatch(/<em[^>]*>aquí en Las Vegas<\/em>/);
  });

  it('íconos decorativos (ilustraciones 48×48 y chevrons) ocultos al lector de pantalla', async () => {
    const es = await render(ValuesSection, 'es');
    const svgs = es.match(/<svg[^>]*>/g) ?? [];
    expect(svgs.filter((s) => s.includes('viewBox="0 0 48 48"')).length).toBe(4);
    for (const s of svgs) expect(s).toContain('aria-hidden="true"');
  });

  it('enlaces: contacto y taxes internos; "Cómo llegar" externo con aviso de pestaña nueva', async () => {
    const es = await render(ValuesSection, 'es');
    expect(es).toContain('href="/contacto"');
    expect(es).toContain('href="/taxes/"');
    expect(es).toMatch(/href="https:\/\/www\.google\.com\/maps[^"]*"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/);
    expect(es).toContain('(se abre en una pestaña nueva)');
  });

  it('EN no enlaza a /en/taxes/ ni /en/contact mientras no estén construidas', async () => {
    const { ROUTES } = await import('../../config/routes');
    const en = await render(ValuesSection, 'en');
    for (const [es, href] of [['/taxes/', '/en/taxes/'], ['/contacto', '/en/contact']]) {
      const built = ROUTES.some((r) => r.es === es && r.enBuilt);
      expect(en.includes(`href="${href}"`)).toBe(built);
    }
  });

  it('credencial AFSP sin "certificado" y aviso de no abogados (NRS 240A.150)', async () => {
    const es = await render(ValuesSection, 'es');
    expect(es).toContain('Annual Filing Season Program del IRS');
    expect(es).toContain('No somos abogados');
    expect(await render(ValuesSection, 'en')).toContain('We are not attorneys');
  });
});

describe('aparición al hacer scroll (data-reveal, mismo observer que el CTA)', () => {
  const delays = (html: string) => [...html.matchAll(/data-reveal-delay="(\d)"/g)].map((m) => Number(m[1]));

  it('hero: el texto aparece escalonado; la foto (LCP) no se oculta', async () => {
    const html = await render(AboutHero, 'es');
    expect(count(html, /data-reveal(?!-)/g)).toBe(3);
    expect(delays(html)).toEqual([1, 2]);
    expect(html).not.toMatch(/<img[^>]*data-reveal/);
    expect(html).not.toMatch(/data-reveal[^>]*>\s*<picture/);
  });

  it('equipo: título y cada tarjeta aparecen, con retraso escalonado (máx. 4)', async () => {
    const html = await render(TeamGrid, 'es');
    expect(html).toMatch(/<h2[^>]*data-reveal/);
    expect(count(html, /<li[^>]*data-reveal/g)).toBe(5);
    expect(Math.max(...delays(html))).toBeLessThanOrEqual(4);
  });

  it('valores: título y 4 ítems escalonados; los íconos se dibujan (pathLength="1")', async () => {
    const html = await render(ValuesSection, 'es');
    expect(html).toMatch(/<h2[^>]*data-reveal/);
    expect(count(html, /<li[^>]*data-reveal/g)).toBe(4);
    expect(delays(html)).toEqual([1, 2, 3, 4]);
    const icons = [...html.matchAll(/<svg[^>]*values-icon[^>]*>([\s\S]*?)<\/svg>/g)].map((m) => m[1]);
    expect(icons).toHaveLength(4);
    for (const svg of icons) {
      const shapes = count(svg, /<(path|circle|rect)\b/g);
      expect(shapes).toBeGreaterThan(0);
      expect(count(svg, /<(path|circle|rect) pathLength="1"/g)).toBe(shapes);
    }
  });
});

describe('cumplimiento legal (Nevada / IRS)', () => {
  it('ninguna sección usa términos prohibidos', async () => {
    for (const C of [AboutHero, TeamGrid, ValuesSection]) {
      for (const lang of ['es', 'en'] as const) {
        const text = (await render(C, lang)).replace(/<[^>]+>/g, ' ');
        expect(text).not.toMatch(/certific|notari[oa]|licenciad/i);
        // "Realtor" (marca de la NAR) solo como cargo de Karol Bello, a pedido del cliente (DECISIONES 3.15).
        expect(text.match(/realtor/gi) ?? []).toHaveLength(C === TeamGrid ? 1 : 0);
      }
    }
  });
});

describe('TeamGrid con 6 personas', () => {
  it('renderiza las 6 tarjetas (3+3 con la grilla de 3 columnas)', async () => {
    const { TEAM } = await import('../../config/team');
    const six = [...TEAM, { ...TEAM[0], id: 'asesor-6', name: { es: 'Asesor 6', en: 'Advisor 6' } }];
    const html = await (await AstroContainer.create()).renderToString(TeamGrid, { props: { lang: 'es', members: six } });
    expect((html.match(/<h3[\s>]/g) ?? []).length).toBe(6);
  });
});
