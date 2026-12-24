import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import { content } from '../../data/itin-ein/solicitar-itin';
import Page from './solicitar-itin.astro';

const render = () => renderPage(Page, '/itin-ein/solicitar-itin');

describe('/itin-ein/solicitar-itin', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Solicitar tu ITIN Number en Las Vegas',
      pillarHref: '/itin-ein/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven a la oficina', 'Trae tus documentos', 'Completamos el W-7 y tu declaración', 'Te decimos qué esperar']);
  });
  it('menciona el W-7 y que ayudamos a completarlo', async () => {
    const main = mainOf(await render());
    expect(main).toContain('W-7');
    expect(main).toMatch(/te ayudamos a completar el W-7/i);
  });
  it('no usa términos de CAA ni promete plazos o envío de pasaporte original', async () => {
    const main = mainOf(await render());
    expect(main).not.toMatch(/pasaporte original|mismo día|Acceptance Agent|\bCAA\b|certificad/i);
    expect(main).not.toMatch(/te garantizamos tu ITIN/i);
  });
  it('enlaza a declaración personal, renovar ITIN y solicitar EIN', async () => {
    const main = mainOf(await render());
    for (const href of ['/taxes/declaracion-personal', '/itin-ein/renovar-itin', '/itin-ein/solicitar-ein'])
      expect(main).toContain(`href="${href}"`);
  });
  it('nombra ejemplos de excepciones del W-7 y el seguimiento, en ES y EN (preguntas 121 y 127)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('intereses de hipoteca, ingresos con retención o beneficios de un tratado');
    expect(main).toContain('te ayudamos a hacer el seguimiento de tu solicitud');
    const en = JSON.stringify(content.en);
    expect(en).toContain('mortgage interest, income subject to withholding or tax treaty benefits');
    expect(en).toContain('we help you follow up on your application');
  });
  it('dependientes: acta de nacimiento y prueba de residencia por separado (pregunta 46)', async () => {
    const main = mainOf(await render());
    expect(main).toContain('El acta de nacimiento no sirve como esta prueba');
    expect(main).toContain('¿Qué necesita mi hijo para sacar el ITIN?');
    expect(main).not.toContain('Hay algunas excepciones.');
  });
});
