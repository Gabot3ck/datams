import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './contrato-renta.astro';

const render = () => renderPage(Page, '/notary-public/contrato-renta');

describe('/notary-public/contrato-renta', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Contrato de Renta con Firma ante Notary Public en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Vengan con el contrato y sus ID', 'Revisamos que esté completo', 'Confirmamos la identidad', 'Firman ante notary public']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/contrato-pago', '/notary-public/affidavit', '/contacto'])
      expect(main).toContain(`href="${href}"`);
  });
  it('no ofrece redactar contratos', async () => {
    const main = mainOf(await render())
      .replace('No redactamos contratos ni te asesoramos sobre desalojos, depósitos o disputas entre propietario e inquilino.', '')
      .replace('Nosotros no lo redactamos', '');
    expect(main).not.toMatch(/redactamos|preparamos tu (testamento|contrato|escritura)/i);
  });
});
