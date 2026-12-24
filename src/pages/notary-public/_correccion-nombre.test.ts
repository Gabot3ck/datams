import { describe, expect, it } from 'vitest';
import { NO_CUBRE_NOTARY, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import Page from './correccion-nombre.astro';

const render = () => renderPage(Page, '/notary-public/correccion-nombre');

describe('/notary-public/correccion-nombre', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Corrección de Nombre en Acta de Nacimiento en Las Vegas',
      pillarHref: '/notary-public/',
      noCubreTexts: NO_CUBRE_NOTARY,
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_NOTARY) expect(main).toContain(t);
    expectProcessSteps(html, [
      'Ven con tu acta y tus documentos',
      'Revisamos qué corregir y qué falta',
      'Confirmamos tu identidad',
      'Firmas el affidavit ante notary public',
    ]);
  });
  it('enlaza a las 3 tarjetas relacionadas', async () => {
    const main = mainOf(await render());
    for (const href of ['/notary-public/apostillas-actas', '/notary-public/affidavit', '/notary-public/apostillas-documentos'])
      expect(main).toContain(`href="${href}"`);
  });
  it('no promete cambio legal de nombre y aclara el acta mexicana', async () => {
    const main = mainOf(await render());
    expect(main).toContain('No hacemos cambios legales de nombre: eso lo decide una corte.');
    expect(main).toContain('Office of Vital Records');
    expect(main).toContain('Un acta mexicana se corrige en el Registro Civil del estado donde te registraron');
    expect(main).toContain('No tramitamos correcciones de actas mexicanas desde Las Vegas');
    expect(main).toContain('te orientamos sobre a dónde ir y qué pedir'); // pregunta 133
    expect(main).not.toMatch(/cambiamos tu nombre/i);
  });
});
