import { describe, expect, it } from 'vitest';
import { expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './declaracion-personal.astro';

const render = () => renderPage(Page, '/taxes/declaracion-personal');

describe('/taxes/declaracion-personal', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Declaración de Impuestos Personales en Las Vegas',
      pillarHref: '/taxes/',
    });
  });
  it('incluye checklist de documentos y pasos del proceso', async () => {
    const html = await render();
    expect(html).toContain('Formularios W-2 de cada trabajo');
    expectProcessSteps(html, ['Ven a la oficina', 'Trae tus documentos', 'Preparamos y revisamos contigo', 'Te damos tu comprobante']);
  });
  it('interlinking a hermanas y pilar', async () => {
    const html = await render();
    expect(html).toContain('href="/taxes/todos-los-estados"');
    expect(html).toContain('href="/taxes/seguimiento-reembolso"');
    expect(html).toContain('href="/itin-ein/solicitar-itin"');
  });
  it('tiene los bloques "Lo que no cubre" y "Quién puede usar este servicio"', async () => {
    const main = mainOf(await render());
    expect(main).toContain('Lo que no cubre');
    expect(main).toContain('Quién puede usar este servicio');
  });
  it('enlaza a negocio, IRS y solicitar ITIN', async () => {
    const html = await render();
    for (const href of ['/taxes/declaracion-negocio', '/irs/', '/itin-ein/solicitar-itin'])
      expect(html).toContain(`href="${href}"`);
  });
});
