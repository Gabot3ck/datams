import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './formularios-1099.astro';

const render = () => renderPage(Page, '/taxes/formularios-1099');

describe('/taxes/formularios-1099', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Formularios 1099-NEC para Contratistas en Las Vegas',
      pillarHref: '/taxes/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven a la oficina', 'Trae los datos de tus contratistas', 'Preparamos y revisamos contigo', 'Los presentamos a tiempo']);
  });
  it('menciona 1099-NEC, 1099-MISC y 1099-K', async () => {
    const main = mainOf(await render());
    for (const f of ['1099-NEC', '1099-MISC', '1099-K']) expect(main).toContain(f);
  });
  it('enlaza a la declaración de negocio', async () => {
    expect(await render()).toContain('href="/taxes/declaracion-negocio"');
  });
});
