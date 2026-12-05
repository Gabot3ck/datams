import { describe, expect, it } from 'vitest';
import { DMV_NOTICE, NO_CUBRE_DMV, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './permiso-conducir.astro';

const render = () => renderPage(Page, '/dmv/permiso-conducir');

describe('/dmv/permiso-conducir', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Licencia y Permiso de Conducir en Las Vegas',
      pillarHref: '/dmv/',
      noCubreTexts: NO_CUBRE_DMV,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven con tiempo', 'Revisamos tu caso y tus documentos', 'Preparamos tu solicitud y tu cita', 'Vas al DMV con todo listo']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/agendamos|damos (la|tu) cita|acceso especial|prioridad|convenio/i);
  });
  it('dice 60 días y no dice renovar 3 meses antes', async () => {
    const main = mainOf(await render());
    expect(main).toContain('60 días');
    expect(main).not.toMatch(/renueva(r)? (tu licencia )?3 meses antes/i);
  });
  it('enlaza a formularios, citas y traducciones dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/dmv/formularios-dmv', '/dmv/citas-dmv', '/dmv/traducciones-dmv']) expect(main).toContain(`href="${p}"`);
  });
});
