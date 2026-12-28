import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import { content } from '../../data/notary-public/quit-claim-deed';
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
    expectProcessSteps(html, ['Ven con tus datos y tu ID', 'Llenamos el formulario', 'Confirmamos tu identidad', 'Firmas ante notary public']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/testamentos', '/notary-public/titulos-casas-moviles', '/notary-public/power-of-attorney'])
      expect(main).toContain(`href="${href}"`);
  });
  it('llena el formulario con los datos del cliente y no lo registra, en ES y EN (pregunta 132)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('Llenamos el formulario con los datos que tú nos das');
    expect(main).toContain('No decidimos los datos de la escritura ni la registramos.');
    expect(JSON.stringify(content.en)).toContain('We fill out the form with the information you give us');
    expect(main).toContain('Clark County Recorder');
    expect(main).toContain('abogado');
  });
  it('no ofrece redactar la escritura', async () => {
    const main = mainOf(await render());
    expect(main).not.toMatch(/redactamos|preparamos tu (testamento|contrato|escritura)/i);
  });
});
