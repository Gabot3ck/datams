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

  it('aviso de NRS 482.160 bajo la grilla, en cursiva, con IRS y USCIS (§1.8)', async () => {
    const es = await render('es');
    expect(es).toMatch(/<p[^>]*class="[^"]*italic[^"]*"[^>]*>Este servicio de preparación de documentos es un negocio independiente, no afiliado al Departamento de Vehículos Motorizados de Nevada \(DMV\)\. Tampoco estamos afiliados al IRS, a USCIS ni a ninguna otra agencia del gobierno\.<\/p>/);
    expect(es.indexOf('Este servicio de preparación')).toBeGreaterThan(es.lastIndexOf('</ul>'));
    expect(await render('en')).toContain('This document preparation service is a third-party business not affiliated with the Nevada Department of Motor Vehicles.');
  });

  it('sin el logo del DMV (NRS 482.160) y con "Servicios DMV" / "DMV Services"', async () => {
    const es = await render('es');
    expect(es).not.toContain('dmv.png');
    expect(es).toMatch(/<h3[^>]*>\s*Servicios DMV\s*<\/h3>/);
    const en = await render('en');
    expect(en).not.toContain('dmv.png');
    expect(en).toMatch(/<h3[^>]*>\s*DMV Services\s*<\/h3>/);
  });
});
