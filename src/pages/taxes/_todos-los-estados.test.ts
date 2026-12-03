import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './todos-los-estados.astro';

const render = () => renderPage(Page, '/taxes/todos-los-estados');

describe('/taxes/todos-los-estados', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Declaraciones de Impuestos en Todos los Estados',
      pillarHref: '/taxes/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven a la oficina', 'Cuéntanos dónde viviste y trabajaste', 'Preparamos y revisamos contigo', 'Te damos tu comprobante']);
  });
  it('explica part-year y Nevada', async () => {
    const main = mainOf(await render());
    expect(main).toMatch(/part-year/i);
    expect(main).toContain('Nevada');
  });
  it('enlaza a la declaración personal', async () => {
    expect(await render()).toContain('href="/taxes/declaracion-personal"');
  });
});
