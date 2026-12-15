import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { mainOf, renderPage } from '../../test/service-page';
import { content as divorcios } from '../../data/corte/divorcios';
import Divorcios from './divorcios.astro';
import SmallClaims from './small-claims.astro';
import Traducciones from './traducciones-corte.astro';

// Respuestas del cliente sobre Corte (2026-12-15, DECISIONES §3.18).
const navbar = readFileSync(new URL('../../components/Navbar.astro', import.meta.url), 'utf8');

describe('Corte: respuestas del cliente (2026-12-15)', () => {
  it('98: solo divorcios de mutuo acuerdo (ES y EN)', async () => {
    const main = mainOf(await renderPage(Divorcios, '/corte/divorcios'));
    expect(main).toContain('divorcios de mutuo acuerdo');
    expect(main).toContain('¿Hacen divorcios sin acuerdo?');
    expect(main).toContain('ese divorcio no lo atendemos');
    expect(divorcios.en.faq.items.some((i) => i.q === 'Do you handle contested divorces?')).toBe(true);
  });
  it('101: Small Claims con los formularios de la Las Vegas Justice Court', async () => {
    expect(mainOf(await renderPage(SmallClaims, '/corte/small-claims'))).toContain('Te ayudamos con los formularios de la Las Vegas Justice Court');
  });
  it('102: traducciones solo de documentos de evidencia ante una corte, y sigue con noindex', async () => {
    const html = await renderPage(Traducciones, '/corte/traducciones-corte');
    expect(mainOf(html)).toContain('documentos que vas a presentar como evidencia ante una corte');
    expect(mainOf(html)).toContain('No traducimos documentos que no son para una corte.');
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('104: menú sin "acuerdos parentales" ni "certificadas", con descripción en órdenes (ES y EN)', () => {
    for (const k of ['Divorcio de mutuo acuerdo: llenado de formularios', 'Llenado de formularios de custodia', 'Solicitud gratis. Te ayudamos con el llenado', 'Traducción de documentos de evidencia para la corte',
      'Uncontested divorce: form preparation', 'Custody form preparation', 'Free petition. We help you fill it out', 'Evidence document translation for court']) expect(navbar).toContain(k);
    expect(navbar).not.toMatch(/acuerdos parentales|parenting agreements|Court certified translations|Certified translations for legal proceedings|Traducciones certificadas para procesos judiciales/);
  });
});
