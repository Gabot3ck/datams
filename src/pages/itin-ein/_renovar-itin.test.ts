import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './renovar-itin.astro';

const render = () => renderPage(Page, '/itin-ein/renovar-itin');

describe('/itin-ein/renovar-itin', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Renovar tu ITIN Number en Las Vegas',
      pillarHref: '/itin-ein/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven a la oficina', 'Revisamos tu ITIN', 'Completamos el W-7 de renovación', 'Te decimos qué esperar']);
  });
  it('explica el vencimiento a los 3 años y el W-7', async () => {
    const main = mainOf(await render());
    expect(main).toContain('3 años');
    expect(main).toContain('W-7');
  });
  it('no usa términos de CAA ni promete plazos o envío de pasaporte original', async () => {
    const main = mainOf(await render());
    expect(main).not.toMatch(/pasaporte original|mismo día|Acceptance Agent|\bCAA\b|certificad/i);
    expect(main).not.toMatch(/te garantizamos tu ITIN/i);
  });
  it('enlaza a solicitar ITIN, declaración personal y seguimiento de reembolso', async () => {
    const main = mainOf(await render());
    for (const href of ['/itin-ein/solicitar-itin', '/taxes/declaracion-personal', '/taxes/seguimiento-reembolso'])
      expect(main).toContain(`href="${href}"`);
  });
});
