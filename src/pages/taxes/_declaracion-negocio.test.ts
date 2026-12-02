import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './declaracion-negocio.astro';

const render = () => renderPage(Page, '/taxes/declaracion-negocio');

describe('/taxes/declaracion-negocio', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Declaración de Impuestos de Negocio y LLC en Las Vegas',
      pillarHref: '/taxes/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven a la oficina', 'Trae los números de tu negocio', 'Preparamos y revisamos contigo', 'Te damos tu comprobante']);
  });
  it('menciona Schedule C y S-Corp', async () => {
    const main = mainOf(await render());
    expect(main).toContain('Schedule C');
    expect(main).toContain('S-Corp');
  });
  it('enlaza a 1099, EIN y asesoría de negocio', async () => {
    const html = await render();
    for (const href of ['/taxes/formularios-1099', '/itin-ein/solicitar-ein', '/negocio/asesoria-impuestos-negocio'])
      expect(html).toContain(`href="${href}"`);
  });
});
