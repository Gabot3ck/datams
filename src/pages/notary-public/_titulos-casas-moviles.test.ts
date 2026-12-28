import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './titulos-casas-moviles.astro';

const render = () => renderPage(Page, '/notary-public/titulos-casas-moviles');

describe('/notary-public/titulos-casas-moviles', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Trámites de Título de Traila (Mobile Home) en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven con tus documentos', 'Revisamos que esté todo', 'Cada persona firma ante notary public', 'Presentas el trámite']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/quit-claim-deed', '/notary-public/affidavit', '/notary-public/carta-poder'])
      expect(main).toContain(`href="${href}"`);
  });
  it('nombra a la Nevada Housing Division y a la mobile home, sin enlazar al DMV', async () => {
    const main = mainOf(await render());
    expect(main).toContain('Nevada Housing Division');
    expect(main).toMatch(/mobile home/i);
    expect(main).not.toContain('href="/dmv');
  });
  it('living trust: solo la firma y solo si el trust ya existe (pregunta 135)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('Si ya tienes un living trust hecho por un abogado');
    expect(main).toContain('No creamos trusts');
  });
  it('solo hace las firmas: no llena los formularios del título (pregunta 8)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('No llenamos los formularios del título');
    expect(main).not.toMatch(/te ayudamos a reunir lo que piden/i);
  });
});
