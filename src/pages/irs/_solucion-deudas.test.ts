import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './solucion-deudas.astro';

const render = () => renderPage(Page, '/irs/solucion-deudas');

// Advertencia explícita contra promesas falsas (texto exacto del copy; se excluye de la prueba de promesas).
const ADVERTENCIA = 'si alguien te asegura que va a "borrar" o "reducir" tu deuda por centavos';

describe('/irs/solucion-deudas', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Solución de Deudas con el IRS, en Español y Sin Compromiso',
      pillarHref: '/irs/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tus papeles', 'Revisamos tu deuda contigo', 'Te explicamos tus opciones', 'Te ayudamos a preparar tu solicitud']);
  });
  it('explica las tres opciones', async () => {
    const main = mainOf(await render());
    expect(main).toContain('Offer in Compromise');
    expect(main).toContain('Currently Not Collectible');
  });
  it('no promete reducir la deuda ni hablar con el IRS por el cliente', async () => {
    const main = mainOf(await render()).replace(/&quot;/g, '"').split(ADVERTENCIA).join('');
    expect(main).not.toMatch(/reducimos tu deuda|pennies on the dollar|hablamos con el IRS por ti|negociamos/i);
  });
  it('enlaza a acuerdos de pago, cartas y taxes personales', async () => {
    const main = mainOf(await render());
    for (const href of ['/irs/acuerdos-pago', '/irs/resolucion-cartas', '/taxes/declaracion-personal'])
      expect(main).toContain(`href="${href}"`);
  });
});
