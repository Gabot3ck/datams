import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './quit-claim-deed.astro';

const render = () => renderPage(Page, '/notary-public/quit-claim-deed');

describe('/notary-public/quit-claim-deed', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Quit Claim Deed en Español en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tu escritura y tu ID', 'Revisamos que esté completa', 'Confirmamos tu identidad', 'Firmas ante notary public']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/testamentos', '/notary-public/titulos-casas-moviles', '/notary-public/power-of-attorney'])
      expect(main).toContain(`href="${href}"`);
  });
  it('dice con claridad que no redacta ni registra la escritura', async () => {
    const main = mainOf(await render());
    expect(main).toContain('No redactamos ni registramos la escritura.');
    expect(main).toContain('Clark County Recorder');
    expect(main).toContain('abogado');
  });
  it('no ofrece redactar ni preparar', async () => {
    const main = mainOf(await render())
      .replace('Nosotros no la redactamos ni la registramos.', '')
      .replace('No redactamos ni registramos la escritura.', '')
      .replace('No redactamos la escritura ni damos asesoría legal.', '')
      .replace('Aquí te atendemos con tu escritura ya preparada: no la redactamos', '');
    expect(main).not.toMatch(/redactamos|preparamos tu (testamento|contrato|escritura)/i);
  });
});
