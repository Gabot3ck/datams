import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './asesoria-impuestos-negocio.astro';
import { content } from '../../data/negocio/asesoria-impuestos-negocio';

const render = () => renderPage(Page, '/negocio/asesoria-impuestos-negocio');

/** Solo la sección de servicios relacionados (PhotoCards, aria-labelledby="cards-heading"). */
const cardsSection = (html: string): string => {
  const start = html.indexOf('aria-labelledby="cards-heading"');
  expect(start).toBeGreaterThan(-1);
  return html.slice(start, html.indexOf('</section>', start));
};

describe('/negocio/asesoria-impuestos-negocio', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Asesoría de Impuestos para Negocios en Las Vegas',
      pillarHref: '/negocio/',
      noCubreTexts: NO_CUBRE_BASE,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Cuéntanos de tu negocio', 'Revisamos y te explicamos', 'Te damos seguimiento durante el año']);
  });
  it('la sección de relacionados enlaza las 3 tarjetas con su título', async () => {
    const section = cardsSection(await render());
    expect(content.es.related.cards).toHaveLength(3);
    for (const c of content.es.related.cards) {
      expect(section).toContain(`href="${c.href}"`);
      expect(section).toContain(c.title);
    }
  });
  it('enlaza al plan de pagos del IRS desde "Qué incluye"', async () => {
    expect(mainOf(await render())).toContain('href="/irs/acuerdos-pago"');
  });
  it('no promete ahorro ni se presenta como CPA o EA', async () => {
    const main = mainOf(await render());
    expect(main).not.toMatch(/maximiz|pagar menos|ahorr(a|amos) (en )?impuestos|asesor fiscal certificado|\bCPA certificad|enrolled agent|somos (un )?CPA|reducir (tus )?impuestos/i);
  });
  it('orientación y seguimiento sin costo, con David Takamura (pregunta 56)', async () => {
    const main = mainOf(await render());
    for (const k of ['sin costo', 'David Takamura', '¿La asesoría tiene costo?']) expect(main).toContain(k);
    expect(content.en.description).toContain('Free guidance');
  });
  it('prepara nómina federal, MBT y sales tax (pregunta 57)', async () => {
    const main = mainOf(await render());
    for (const k of ['941', 'W-2', 'Modified Business Tax', 'sales tax']) expect(main).toContain(k);
  });
  it('otros estados con 4 excepciones y sin Commerce Tax, en ES y EN (preguntas 139 y 140)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('menos las de California, Oregon, Nueva York y Maryland');
    expect(main).toMatch(/Commerce Tax: solo lo declaran[^<]*No lo preparamos/);
    const en = JSON.stringify(content.en);
    expect(en).toContain('except for California, Oregon, New York and Maryland');
    expect(en).toMatch(/Commerce Tax: only businesses[^"]*We do not prepare it/);
  });
  it('remite la decisión de entidad a un abogado o CPA', () => {
    expect(JSON.stringify(content.es)).toContain('abogado o a un CPA');
  });
});
