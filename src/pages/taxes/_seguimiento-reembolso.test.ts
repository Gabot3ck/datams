import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './seguimiento-reembolso.astro';

const render = () => renderPage(Page, '/taxes/seguimiento-reembolso');

describe('/taxes/seguimiento-reembolso', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Seguimiento de tu Reembolso de Taxes que No Ha Llegado',
      pillarHref: '/taxes/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven a la oficina', 'Cuéntanos qué pasó', 'Revisamos el estatus contigo', 'Te decimos el siguiente paso']);
  });
  it('menciona el Formulario 3911 y Where\'s My Refund', async () => {
    const main = mainOf(await render());
    expect(main).toContain('3911');
    expect(main).toMatch(/Where(&#39;|')s My Refund/);
  });
  it('enlaza a verificación de identidad y a declaración personal', async () => {
    const html = await render();
    for (const href of ['/irs/verificacion-identidad', '/taxes/declaracion-personal'])
      expect(html).toContain(`href="${href}"`);
  });
});
