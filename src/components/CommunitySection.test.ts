import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import CommunitySection from './CommunitySection.astro';

const render = async (lang: 'es' | 'en') =>
  (await AstroContainer.create()).renderToString(CommunitySection, { props: { lang } });

describe('CommunitySection', () => {
  it('renderiza el <h2> con id y el acento bicolor (es)', async () => {
    const html = await render('es');
    expect(html).toMatch(/<h2[^>]*id="community-heading"/);
    expect(html).toContain('comunidad hispana');
    // Estándar de títulos: .section-title y el acento en <em> (vino vía global.css).
    expect(html).toMatch(/<h2[^>]*class="[^"]*section-title/);
    expect(html).toMatch(/<em[^>]*>\s*comunidad hispana\s*<\/em>/);
  });

  it('renderiza exactamente 4 celdas de stats en un <dl>', async () => {
    const html = await render('es');
    expect(html).toContain('<dl');
    expect((html.match(/<dt/g) ?? []).length).toBe(4);
    expect(html).toContain('Años de experiencia');
  });

  it('CTA abre las direcciones en Google Maps, sin hablar de citas', async () => {
    const es = await render('es');
    const en = await render('en');
    expect(es).toContain('href="https://www.google.com/maps/dir/?api=1');
    expect(es).toContain('Cómo llegar');
    expect(en).toContain('Get directions');
    expect(es).not.toMatch(/agendar/i);
    expect(en).not.toMatch(/appointment/i);
  });

  it('renderiza los 3 trust indicators y cambia el copy por idioma', async () => {
    const es = await render('es');
    const en = await render('en');
    expect(es).toContain('Servicio bilingüe');
    expect(en).toContain('Fully bilingual service');
    expect(es).toContain('Nuestra comunidad');
    expect(en).toContain('Our community');
  });

  it('no publica "IRS Authorized CAA" sin acuerdo verificado (DECISIONES-NEGOCIO.md §1.6)', async () => {
    const es = await render('es');
    const en = await render('en');
    expect(es).not.toContain('CAA');
    expect(en).not.toContain('CAA');
    expect(es).toContain('Preparadores que completaron el Annual Filing Season Program del IRS');
    expect(en).toContain('Preparers who completed the IRS Annual Filing Season Program');
  });

  it('Notary Public "con comisión de Nevada", nunca "certificada" (pregunta 119)', async () => {
    const es = await render('es');
    const en = await render('en');
    expect(es).toContain('Notary Public con comisión de Nevada');
    expect(en).toContain('Nevada-commissioned Notary Public');
    expect(es).not.toMatch(/Notary Public Certificad/i);
    expect(en).not.toMatch(/Certified Notary/i);
  });
});
