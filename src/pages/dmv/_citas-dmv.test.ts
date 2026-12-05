import { describe, expect, it } from 'vitest';
import { DMV_NOTICE, NO_CUBRE_DMV, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Page from './citas-dmv.astro';

const render = () => renderPage(Page, '/dmv/citas-dmv');

describe('/dmv/citas-dmv', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Servicios para tu Cita del DMV en Las Vegas',
      pillarHref: '/dmv/',
      noCubreTexts: NO_CUBRE_DMV,
    });
  });
  it('muestra los pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Revisamos tu trámite y tus documentos', 'Sacas tu cita en el sitio del DMV', 'Llevas todo listo a tu cita']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/agendamos|damos (la|tu) cita|acceso especial|prioridad|convenio/i);
  });
  it('dice que la cita es gratis y que cobramos por la ayuda', async () => {
    const main = mainOf(await render());
    expect(main).toContain('gratis');
    expect(main).toContain('cobramos por');
  });
  it('enlaza a formularios, traducciones, permisos y registración dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const p of ['/dmv/formularios-dmv', '/dmv/traducciones-dmv', '/dmv/permiso-conducir', '/dmv/registracion-vehiculo']) expect(main).toContain(`href="${p}"`);
  });
});
