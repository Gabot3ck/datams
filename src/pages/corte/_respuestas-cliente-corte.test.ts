import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { mainOf, renderPage } from '../../test/service-page';
import { content as divorcios } from '../../data/corte/divorcios';
import { content as ordenes } from '../../data/corte/ordenes-proteccion';
import { content as small } from '../../data/corte/small-claims';
import { content as traducciones } from '../../data/corte/traducciones-corte';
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
  it('102: traducciones solo de documentos de evidencia ante una corte', async () => {
    const html = await renderPage(Traducciones, '/corte/traducciones-corte');
    expect(mainOf(html)).toContain('documentos que vas a presentar como evidencia ante una corte');
    expect(mainOf(html)).toContain('No traducimos documentos que no son para una corte.');
  });
  it('143: órdenes de protección avisa antes si nuestra ayuda tiene costo (ES y EN)', () => {
    expect(JSON.stringify(ordenes.es)).toContain('antes de empezar te decimos si nuestra ayuda tiene costo');
    expect(JSON.stringify(ordenes.en)).toContain('we tell you before we start whether it has a cost');
  });
  it('144: traduce alguien de la oficina (ES y EN)', () => {
    expect(traducciones.es.faq.items.find((i) => i.q === '¿Quién traduce mis documentos?')?.a).toMatch(/^Alguien de nuestra oficina/);
    expect(traducciones.en.faq.items.find((i) => i.q === 'Who translates my documents?')?.a).toMatch(/^Someone from our office/);
  });
  it('145: Small Claims también ayuda al demandado, sin asesorar (ES y EN)', () => {
    const es = small.es.faq.items.find((i) => i.q === 'Me demandaron en Small Claims, ¿me ayudan?')?.a;
    const en = small.en.faq.items.find((i) => i.q === 'I was sued in small claims. Can you help?')?.a;
    expect(es).toContain('al menos 5 días antes del juicio');
    expect(es).toContain('No te decimos si te conviene ni qué responder');
    expect(en).toContain('at least 5 days before the trial');
    expect(en).toContain('We do not tell you whether it suits you');
  });
  it('104: menú sin "acuerdos parentales" ni "certificadas", con descripción en órdenes (ES y EN)', () => {
    for (const k of ['Divorcio de mutuo acuerdo: llenado de formularios', 'Llenado de formularios de custodia', 'Solicitud gratis. Te ayudamos con el llenado', 'Traducción de documentos de evidencia para la corte',
      'Uncontested divorce: form preparation', 'Custody form preparation', 'Free petition. We help you fill it out', 'Evidence document translation for court']) expect(navbar).toContain(k);
    expect(navbar).not.toMatch(/acuerdos parentales|parenting agreements|Court certified translations|Certified translations for legal proceedings|Traducciones certificadas para procesos judiciales/);
  });
});
