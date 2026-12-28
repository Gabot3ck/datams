import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import { content } from '../../data/taxes/extension';
import Page from './extension.astro';

const render = () => renderPage(Page, '/taxes/extension');

describe('/taxes/extension', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Extensión de Taxes en Las Vegas',
      pillarHref: '/taxes/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven a la oficina', 'Trae lo que tengas', 'Presentamos tu extensión', 'Declaramos cuando estés listo']);
  });
  it('menciona el Formulario 4868 y aclara que no da más tiempo para pagar', async () => {
    const main = mainOf(await render());
    expect(main).toContain('4868');
    expect(main).toContain('La extensión te da más tiempo para declarar, no para pagar');
  });
  it('ofrece la extensión de negocio con el 7004 y sus fechas, en ES y EN (preguntas 12 y 125)', async () => {
    const main = mainOf(await render());
    for (const t of ['Formulario 7004', '15 de septiembre', '15 de octubre']) expect(main).toContain(t);
    expect(main).toContain('href="/taxes/declaracion-negocio"');
    expect(main).not.toContain('Esta página es para personas');
    const en = JSON.stringify(content.en);
    for (const t of ['Form 7004', 'September 15', 'October 15', '/en/taxes/business-tax-return']) expect(en).toContain(t);
    expect(en).not.toContain('This page is for individuals');
  });
  it('enlaza a acuerdos de pago, declaración personal y enmiendas', async () => {
    const html = await render();
    for (const href of ['/irs/acuerdos-pago', '/taxes/declaracion-personal', '/taxes/enmiendas'])
      expect(html).toContain(`href="${href}"`);
  });
});
