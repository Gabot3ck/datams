import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { loadRenderers } from 'astro:container';
import { getContainerRenderer } from '@astrojs/react';
import { describe, expect, it } from 'vitest';
import Privacy from './politica-de-privacidad.astro';
import Legal from './aviso-legal.astro';
import { BUSINESS } from '@config/site';
import { LEGAL_NOTICE, PRIVACY, NOT_ATTORNEYS, NOT_DMV } from '@config/legal';

const renderers = await loadRenderers([getContainerRenderer()]);
const render = async (Page: typeof Privacy, path: string) =>
  (await AstroContainer.create({ renderers })).renderToString(Page, { request: new Request(`http://example.com${path}`) });
/** Solo el contenido de la página (el menú dice "traducciones certificadas", que es otra cosa). */
const mainText = (html: string) => (html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '').replace(/<[^>]+>/g, ' ');

describe('/politica-de-privacidad', () => {
  it('un solo <h1> y 11 secciones con <h2>', async () => {
    const html = await render(Privacy, '/politica-de-privacidad');
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1);
    expect(html.match(/<h2[^>]*class="card-title/g)?.length).toBe(11);
  });

  it('cubre lo que pide NRS 603A.340/345', async () => {
    const text = mainText(await render(Privacy, '/politica-de-privacidad'));
    for (const s of ['Qué datos recibimos', 'Con quién se comparten', 'revisemos, corrijamos o eliminemos',
      'a lo largo del tiempo y entre distintos sitios', 'Si cambiamos esta política', 'Vigente desde', 'No vendemos tu información']) {
      expect(text).toContain(s);
    }
  });

  it('dice que la casilla es opcional y no menciona WhatsApp', async () => {
    const text = mainText(await render(Privacy, '/politica-de-privacidad'));
    expect(text).toContain('casilla opcional');
    expect(text).not.toMatch(/whatsapp/i);
  });

  it('la sección de no venta remite a la sección 1 (contacto)', () => {
    const s6 = PRIVACY.es.sections[5];
    expect(s6.heading).toMatch(/^6\./);
    expect(String(s6.body[0])).toContain('sección 1');
    expect(PRIVACY.es.sections[0].heading).toBe('1. Quiénes somos');
  });

  it('negritas: **x** → <strong>, y el texto se escapa', async () => {
    const html = await render(Privacy, '/politica-de-privacidad');
    expect(html).toMatch(/<strong[^>]*>Cloudflare\.<\/strong>/);
    expect(html).not.toContain('**');
  });

  it('dirección y teléfono reales', async () => {
    const html = await render(Privacy, '/politica-de-privacidad');
    expect(html).toContain(BUSINESS.address.street);
    expect(html).toContain(BUSINESS.phoneDisplay);
  });
});

describe('encabezado de las páginas legales', () => {
  it('H1 centrado, sin antetítulo y el texto a todo el ancho', async () => {
    for (const [Page, path] of [[Privacy, '/politica-de-privacidad'], [Legal, '/aviso-legal']] as const) {
      const html = await render(Page, path);
      const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
      expect(main).toMatch(/<header[^>]*class="[^"]*mx-auto[^"]*text-center/);
      expect(main).not.toContain('class="eyebrow');
      // Mismo estilo de título que /contacto: vino y mayúsculas
      expect(main).toMatch(/<h1[^>]*class="[^"]*text-brand[^"]*uppercase/);
      expect(main).not.toContain('max-w-[46rem]');
    }
  });
});

describe('/aviso-legal', () => {
  it('un solo <h1> y 12 secciones', async () => {
    const html = await render(Legal, '/aviso-legal');
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1);
    expect(html.match(/<h2[^>]*class="card-title/g)?.length).toBe(12);
  });

  it('incluye textual el aviso de NRS 240A.150 y el de NRS 482.160', async () => {
    const text = mainText(await render(Legal, '/aviso-legal'));
    expect(text).toContain(NOT_ATTORNEYS.es);
    expect(text).toContain(NOT_DMV.es);
  });

  it('regla AFSP: sin "certificado" y sin afirmar ni negar EA/CPA', async () => {
    const text = mainText(await render(Legal, '/aviso-legal'));
    expect(text).toContain('Annual Filing Season Program del IRS');
    // Pregunta 42 (2026-12-14): no representan ante el IRS, tampoco en auditorías.
    expect(text).toContain('No te representamos ante el IRS: ni en auditorías');
    expect(text).not.toMatch(/podemos representarte/i);
    expect(text).not.toMatch(/enrolled agent|\bCPA\b/i);
  });
});

describe('textos legales ES/EN', () => {
  it('sin términos prohibidos (NRS 240.085 / AFSP / citas)', () => {
    const all = JSON.stringify([PRIVACY, LEGAL_NOTICE]);
    expect(all).not.toMatch(/notari[oa]|notarial|licenciad|certificad|certified|agendar/i);
  });

  it('EN tiene la misma estructura que ES', () => {
    expect(PRIVACY.en.sections.length).toBe(PRIVACY.es.sections.length);
    expect(LEGAL_NOTICE.en.sections.length).toBe(LEGAL_NOTICE.es.sections.length);
    expect(JSON.stringify(LEGAL_NOTICE.en)).toContain(NOT_ATTORNEYS.en);
    expect(JSON.stringify(LEGAL_NOTICE.en)).toContain(NOT_DMV.en);
  });
});
