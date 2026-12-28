import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import { content } from '../../data/taxes/declaracion-negocio';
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
  it('prepara 1120-S, 1065 y 1120, y enlaza a la extensión, en ES y EN (preguntas 33 y 125)', async () => {
    const main = mainOf(await render());
    for (const f of ['Formulario 1120-S', 'Formulario 1065', 'Formulario 1120)']) expect(main).toContain(f);
    expect(main).toContain('href="/taxes/extension"');
    const en = JSON.stringify(content.en);
    for (const f of ['Form 1120-S', 'Form 1065', 'Form 1120)', '/en/taxes/tax-extension']) expect(en).toContain(f);
  });
  it('enlaza a 1099, EIN y asesoría de negocio', async () => {
    const html = await render();
    for (const href of ['/taxes/formularios-1099', '/itin-ein/solicitar-ein', '/negocio/asesoria-impuestos-negocio'])
      expect(html).toContain(`href="${href}"`);
  });
});
