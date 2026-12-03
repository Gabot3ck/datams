import { describe, expect, it } from 'vitest';
import { expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './asesoria-impuestos-negocio.astro';
import { content } from '../../data/negocio/asesoria-impuestos-negocio';

const render = () => renderPage(Page, '/negocio/asesoria-impuestos-negocio');

describe('/negocio/asesoria-impuestos-negocio', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Asesoría de Impuestos para Negocios en Las Vegas',
      pillarHref: '/taxes/',
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Cuéntanos de tu negocio', 'Revisamos y te explicamos', 'Sales con claridad']);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/taxes/declaracion-negocio', '/taxes/formularios-1099', '/itin-ein/solicitar-ein'])
      expect(main).toContain(`href="${href}"`);
  });
  it('la miga pasa por Taxes y no por el pilar /negocio/ (aún no existe)', async () => {
    const html = await render();
    expect(html).toContain('href="/taxes/"');
    expect(html).not.toContain('href="/negocio/"');
  });
  it('no promete ahorro ni se presenta como CPA o EA', async () => {
    const main = mainOf(await render());
    expect(main).not.toMatch(/maximiz|pagar menos|ahorr(a|amos) (en )?impuestos|asesor fiscal certificado|\bCPA certificad|enrolled agent/i);
  });
  it('remite la decisión de entidad a un abogado o CPA', () => {
    expect(JSON.stringify(content.es)).toContain('abogado o a un CPA');
  });
});
