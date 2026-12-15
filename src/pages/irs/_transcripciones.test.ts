import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './transcripciones.astro';

const render = () => renderPage(Page, '/irs/transcripciones');

describe('/irs/transcripciones', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Transcripciones del IRS en Las Vegas',
      pillarHref: '/irs/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven a la oficina', 'Cuéntanos para qué la necesitas', 'La pides tú, te guiamos', 'Te explicamos qué dice']);
  });
  it('explica los tipos de transcripción', async () => {
    const main = mainOf(await render());
    expect(main).toMatch(/Wage (&|&amp;) Income/);
    expect(main).toContain('Verification of Non-filing');
  });
  it('dice que la de ingresos reportados cubre más años y que por teléfono solo se piden dos tipos', async () => {
    const main = mainOf(await render());
    expect(main).toContain('suele cubrir más años');
    expect(main).not.toContain('cubren menos años');
    expect(main).toContain('solo se piden así las de cuenta y de declaración');
  });
  it('enlaza a declaración personal, enmiendas, auditorías y cartas', async () => {
    const main = mainOf(await render());
    for (const href of ['/taxes/declaracion-personal', '/taxes/enmiendas', '/irs/auditorias', '/irs/resolucion-cartas'])
      expect(main).toContain(`href="${href}"`);
  });
});
