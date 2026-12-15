import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './solicitar-ein.astro';

const render = () => renderPage(Page, '/itin-ein/solicitar-ein');

describe('/itin-ein/solicitar-ein', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Solicitar un EIN para tu Negocio en Las Vegas',
      pillarHref: '/itin-ein/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expect(main).toContain('No decidimos si te conviene una LLC');
    expectProcessSteps(html, ['Ven a la oficina', 'Trae los datos de tu negocio', 'Preparamos tu solicitud contigo', 'Te decimos qué esperar']);
  });
  it('menciona el Formulario SS-4', async () => {
    expect(mainOf(await render())).toContain('SS-4');
  });
  it('no usa "certificado" ni promete plazos', async () => {
    const main = mainOf(await render());
    expect(main).not.toMatch(/certificad|te garantizamos/i);
  });
  it('enlaza a taxes de negocio, 1099 y solicitar ITIN', async () => {
    const main = mainOf(await render());
    for (const href of ['/taxes/declaracion-negocio', '/taxes/formularios-1099', '/itin-ein/solicitar-itin'])
      expect(main).toContain(`href="${href}"`);
  });
  it('solo con Social Security o ITIN: no ofrece el trámite sin número (pregunta 45)', async () => {
    const main = mainOf(await render());
    expect(main).not.toMatch(/con o sin (SSN|Social Security)|tengas o no|sin ninguno de los dos/i);
    expect(main).toContain('Ese trámite no lo hacemos: te ayudamos primero a sacar tu ITIN');
  });
});
