import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './acuerdos-pago.astro';

const render = () => renderPage(Page, '/irs/acuerdos-pago');

describe('/irs/acuerdos-pago', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Acuerdos de Pago con el IRS (Installment Agreement)',
      pillarHref: '/irs/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tus papeles', 'Revisamos tu deuda y tu presupuesto', 'Te ayudamos a preparar tu solicitud', 'Presentas tu solicitud']);
  });
  it('menciona Installment Agreement y que ayudamos a preparar la solicitud', async () => {
    const main = mainOf(await render());
    expect(main).toMatch(/Installment Agreement/i);
    expect(main).toMatch(/te ayudamos a preparar tu solicitud/i);
  });
  it('no promete reducir la deuda ni hablar con el IRS por el cliente', async () => {
    expect(mainOf(await render())).not.toMatch(/reducimos tu deuda|hablamos con el IRS por ti/i);
  });
  it('enlaza a solución de deudas, extensión, cartas y declaración personal', async () => {
    const main = mainOf(await render());
    for (const href of ['/irs/solucion-deudas', '/taxes/extension', '/irs/resolucion-cartas', '/taxes/declaracion-personal'])
      expect(main).toContain(`href="${href}"`);
  });
});
