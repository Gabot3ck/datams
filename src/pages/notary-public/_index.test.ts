import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './index.astro';

const render = () => renderPage(Page, '/notary-public/');

const HIJAS = [
  '/notary-public/power-of-attorney',
  '/notary-public/carta-poder',
  '/notary-public/permiso-salida-menores',
  '/notary-public/autorizacion-vehiculo-corralon',
  '/notary-public/titulos-casas-moviles',
  '/notary-public/affidavit',
  '/notary-public/contrato-renta',
  '/notary-public/contrato-pago',
  '/notary-public/testamentos',
  '/notary-public/quit-claim-deed',
  '/notary-public/correccion-nombre',
  '/notary-public/apostillas-actas',
  '/notary-public/apostilla-carta-poder',
  '/notary-public/apostilla-permiso-viaje-menores',
  '/notary-public/apostillas-documentos',
];

describe('/notary-public/', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Notary Public en Español en Las Vegas',
      pillarHref: '/',
      noCubreTexts: NO_CUBRE_NOTARY,
      noCubreTitle: 'Lo que no hacemos',
    });
  });
  it('incluye los textos de exclusión y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html).replace(/&#39;/g, "'");
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, ['Llega con tu ID y tu documento', 'Revisamos que esté completo y sin firmar', 'Firmas ante notary public']);
  });
  it('es indexable y emite ItemList con las 15 hijas', async () => {
    const html = await render();
    expect(html).not.toMatch(/noindex/);
    expect(html).toContain('"@type":"ItemList"');
    const list = html.match(/"@type":"ItemList"[\s\S]*?<\/script>/)?.[0] ?? '';
    for (const href of HIJAS) expect(list).toContain(href);
    expect((list.match(/"@type":"ListItem"/g) ?? []).length).toBe(15);
  });
  it('enlaza a las 15 hijas dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const href of HIJAS) expect(main).toContain(`href="${href}"`);
  });
  it('cobra por firma la tarifa del Estado de Nevada, sin montos publicados (pregunta 53)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('la tarifa que fija el Estado de Nevada');
    expect(main).not.toMatch(/\$\s?\d/);
  });
});
