import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import ServicesSection from './ServicesSection.astro';

const render = async (lang: 'es' | 'en') =>
  (await AstroContainer.create()).renderToString(ServicesSection, { props: { lang } });

describe('ServicesSection', () => {
  it('H2 con el estándar .section-title y 6 tarjetas .card', async () => {
    const html = await render('es');
    expect(html).toMatch(/<h2[^>]*id="services-heading"[^>]*class="[^"]*section-title/);
    expect((html.match(/class="card[\s"]/g) ?? []).length).toBe(6);
  });

  it('aviso de no afiliación bajo la grilla, en cursiva (sellos IRS/USCIS y logo DMV, §1.8)', async () => {
    const es = await render('es');
    expect(es).toMatch(/<p[^>]*class="[^"]*italic[^"]*"[^>]*>No estamos afiliados al IRS, USCIS, DMV ni a ninguna agencia del gobierno\.<\/p>/);
    expect(es.indexOf('No estamos afiliados')).toBeGreaterThan(es.lastIndexOf('</ul>'));
    expect(await render('en')).toContain('We are not affiliated with the IRS, USCIS, the DMV, or any government agency.');
  });
});
