import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './enmiendas.astro';

const render = () => renderPage(Page, '/taxes/enmiendas');

describe('/taxes/enmiendas', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Enmiendas de Impuestos (Formulario 1040-X) en Las Vegas',
      pillarHref: '/taxes/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven a la oficina', 'Trae la declaración que quieres corregir', 'Preparamos y revisamos contigo', 'La enviamos y te decimos qué esperar']);
  });
  it('menciona el 1040-X y el plazo de 3 años', async () => {
    const main = mainOf(await render());
    expect(main).toContain('1040-X');
    expect(main).toContain('3 años');
  });
  it('enlaza al seguimiento del reembolso', async () => {
    expect(await render()).toContain('href="/taxes/seguimiento-reembolso"');
  });
});
