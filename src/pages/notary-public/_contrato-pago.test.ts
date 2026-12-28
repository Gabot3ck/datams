import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import { content } from '../../data/notary-public/contrato-pago';
import Page from './contrato-pago.astro';

const render = () => renderPage(Page, '/notary-public/contrato-pago');

describe('/notary-public/contrato-pago', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Contrato de Acuerdo de Pago en Las Vegas',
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
    for (const href of ['/irs/acuerdos-pago', '/notary-public/contrato-renta', '/notary-public/affidavit'])
      expect(main).toContain(`href="${href}"`);
  });
  it('distingue el acuerdo entre personas del acuerdo con el IRS', async () => {
    const main = mainOf(await render());
    expect(main).toContain('acuerdo con el IRS');
    expect(main).toContain('entre personas');
  });
  it('ayuda a llenar un formato con lo que acordaron, sin decidir cláusulas, en ES y EN (pregunta 131)', async () => {
    expect(mainOf(await render())).toContain('te ayudamos a llenar un formato con lo que ustedes acordaron');
    const en = JSON.stringify(content.en);
    expect(en).toContain('we help you fill out a form with what you both agreed on');
    expect(en).toContain('We do not decide the clauses');
  });
  it('no ofrece redactar contratos', async () => {
    const main = mainOf(await render());
    expect(main).not.toMatch(/redactamos|preparamos tu (testamento|contrato|escritura)/i);
  });
});
