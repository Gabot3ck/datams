import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './verificacion-identidad.astro';

const render = () => renderPage(Page, '/irs/verificacion-identidad');

describe('/irs/verificacion-identidad', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Verificación de Identidad del IRS en Español',
      pillarHref: '/irs/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu carta', 'Te explicamos qué te piden', 'Te guiamos mientras te verificas', 'Te decimos qué esperar']);
  });
  it('explica las cartas, ID.me, el Formulario 14039 y el IP PIN', async () => {
    const main = mainOf(await render());
    for (const t of ['5071C', 'ID.me', '14039', 'IP PIN', 'te guiamos']) expect(main.toLowerCase()).toContain(t.toLowerCase());
  });
  it('la verificación la hace la persona: nunca "verificamos por ti"', async () => {
    const main = mainOf(await render());
    expect(main).not.toMatch(/verificamos (por ti|tu identidad)/i);
  });
  it('enlaza a cartas y a seguimiento de reembolso', async () => {
    const main = mainOf(await render());
    for (const href of ['/irs/resolucion-cartas', '/taxes/seguimiento-reembolso']) expect(main).toContain(`href="${href}"`);
  });
});
