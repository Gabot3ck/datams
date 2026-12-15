import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './auditorias.astro';

const render = () => renderPage(Page, '/irs/auditorias');

describe('/irs/auditorias', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Auditoría del IRS en Las Vegas: Te Acompañamos en Español',
      pillarHref: '/irs/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu carta', 'Te explicamos qué piden', 'Ordenamos tus documentos', 'Te explicamos cada paso']);
  });
  it('usa el title literal y no promete representación en la auditoría (pregunta 42)', async () => {
    const html = await render();
    expect(html).toContain('<title>Auditoría del IRS en Español | Las Vegas</title>');
    const main = mainOf(html);
    expect(main).not.toMatch(/(?<!no )te representamos|2848/i);
    expect(main).toContain('a un abogado de impuestos, a un CPA o a un Enrolled Agent');
  });
  it('explica los tres tipos de auditoría', async () => {
    const main = mainOf(await render());
    for (const t of ['Por correspondencia', 'En oficina', 'De campo']) expect(main).toContain(t);
  });
  it('no promete representar en cobranza ni negociar', async () => {
    const main = mainOf(await render());
    expect(main).not.toMatch(/negociamos|te la resolvemos|certificad/i);
  });
  it('enlaza a cartas, transcripciones y taxes personales', async () => {
    const main = mainOf(await render());
    for (const href of ['/irs/resolucion-cartas', '/irs/transcripciones', '/taxes/declaracion-personal'])
      expect(main).toContain(`href="${href}"`);
  });
});
