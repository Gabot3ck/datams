import { describe, expect, it } from 'vitest';
import { DMV_NOTICE, NO_CUBRE_DMV, expectProcessSteps, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import Pillar from './index.astro';

const HIJAS = [
  '/dmv/citas-dmv',
  '/dmv/formularios-dmv',
  '/dmv/registracion-vehiculo',
  '/dmv/duplicado-titulo',
  '/dmv/permiso-conducir',
  '/dmv/traducciones-dmv',
];

describe('/dmv/ (pilar)', () => {
  const render = () => renderPage(Pillar, '/dmv/');

  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Servicios DMV en Español en Las Vegas',
      pillarHref: '/dmv/',
      noCubreTexts: NO_CUBRE_DMV,
    });
  });
  it('muestra los 3 pasos del proceso', async () => {
    expectProcessSteps(await render(), ['Ven a la oficina', 'Confirmamos tu trámite y tus documentos', 'Preparamos contigo y vas al DMV con todo listo']);
  });
  it('lleva el aviso NRS 482.160 y noindex', async () => {
    const html = await render();
    expect(html).toContain(DMV_NOTICE);
    expect(html).toContain('<meta name="robots" content="noindex,follow">');
  });
  it('no sugiere acceso especial al DMV', async () => {
    expect(mainOf(await render())).not.toMatch(/agendamos|damos (la|tu) cita|acceso especial|prioridad|convenio/i);
  });
  it('emite ItemList y enlaza a las 6 hijas dentro de <main>', async () => {
    const html = await render();
    expect(html).toContain('"@type":"ItemList"');
    const main = mainOf(html);
    for (const p of HIJAS) expect(main).toContain(`href="${p}"`);
  });
  it('la miga es Inicio > Servicios DMV', async () => {
    const html = await render();
    const nav = html.match(/<nav aria-label="Ruta de navegación"[\s\S]*?<\/nav>/)?.[0] ?? '';
    expect(nav).toContain('Inicio');
    expect(nav).toContain('Servicios DMV');
  });
});
