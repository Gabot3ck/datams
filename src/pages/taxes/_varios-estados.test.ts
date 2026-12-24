import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { NO_CUBRE_BASE, expectServicePageBasics, mainOf, renderPage, expectProcessSteps } from '../../test/service-page';
import { content } from '../../data/taxes/varios-estados';
import { content as personal } from '../../data/taxes/declaracion-personal';
import Page from './varios-estados.astro';

const render = () => renderPage(Page, '/taxes/varios-estados');

describe('/taxes/varios-estados', () => {
  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: 'Declaraciones de Impuestos en Varios Estados',
      pillarHref: '/taxes/',
    });
  });
  it('incluye los textos de "Lo que no cubre" y los pasos del proceso', async () => {
    const html = await render();
    const main = mainOf(html);
    for (const t of NO_CUBRE_BASE) expect(main).toContain(t);
    expectProcessSteps(html, ['Ven a la oficina', 'Cuéntanos dónde viviste y trabajaste', 'Preparamos y revisamos contigo', 'Te damos tu comprobante']);
  });
  it('no promete todos los estados, en ES y EN (pregunta 139)', () => {
    expect(JSON.stringify([content, personal])).not.toMatch(/todos los estados|all states|every state/i);
  });
  it('las URLs anteriores redirigen con 301', () => {
    const redirects = readFileSync(new URL('../../../public/_redirects', import.meta.url), 'utf8');
    expect(redirects).toMatch(/^\/taxes\/todos-los-estados \/taxes\/varios-estados\s+301\r?$/m);
    expect(redirects).toMatch(/^\/en\/taxes\/all-states \/en\/taxes\/multi-state\s+301\r?$/m);
  });
  it('explica part-year y Nevada', async () => {
    const main = mainOf(await render());
    expect(main).toMatch(/part-year/i);
    expect(main).toContain('Nevada');
  });
  it('enlaza a la declaración personal', async () => {
    expect(await render()).toContain('href="/taxes/declaracion-personal"');
  });
});
