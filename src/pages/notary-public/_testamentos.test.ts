import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './testamentos.astro';

const render = () => renderPage(Page, '/notary-public/testamentos');

describe('/notary-public/testamentos', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Firma de Testamento ante Notary Public en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu testamento y tu ID', 'Revisamos que esté completo', 'Confirmamos tu identidad', 'Firmas ante notary public']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/power-of-attorney', '/notary-public/quit-claim-deed', '/notary-public/affidavit'])
      expect(main).toContain(`href="${href}"`);
  });
  it('dice con claridad que no redacta testamentos', async () => {
    const main = mainOf(await render());
    expect(main).toContain('No redactamos testamentos ni trusts.');
    expect(main).toContain('abogado de Nevada');
  });
  it('no ofrece redactar ni preparar', async () => {
    const main = mainOf(await render())
      .replace('Aquí no lo redactamos', '')
      .replace('No redactamos testamentos ni trusts.', '')
      .replace('Hacemos la firma ante notary public. No redactamos testamentos ni damos asesoría legal.', '');
    expect(main).not.toMatch(/redactamos|preparamos tu (testamento|contrato|escritura)/i);
  });
  it('ofrece el contacto de un abogado de confianza a quien no tiene testamento (pregunta 9)', async () => {
    expect(mainOf(await render())).toContain('te pasamos el contacto de un abogado de confianza');
  });
});
