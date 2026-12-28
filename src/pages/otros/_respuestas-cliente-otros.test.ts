import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { mainOf, renderPage } from '../../test/service-page';
import { ROUTES } from '../../config/routes';
import { content as actas } from '../../data/otros/duplicado-actas';
import { content as desempleoC } from '../../data/otros/desempleo';
import Tickets from './tickets-transito.astro';
import Actas from './duplicado-actas.astro';
import Desempleo from './desempleo.astro';
import Empleo from './aplicacion-empleo.astro';
import Copias from './copias-impresiones-fax.astro';
import Pilar from './index.astro';

// Respuestas del cliente sobre Otros (2026-12-15, DECISIONES §3.19).
const navbar = readFileSync(new URL('../../components/Navbar.astro', import.meta.url), 'utf8');
const redirects = readFileSync(new URL('../../../public/_redirects', import.meta.url), 'utf8');

describe('Otros: respuestas del cliente (2026-12-15)', () => {
  it('108, 109 y 116: la página de citas se borró, con 301 al pilar y fuera de rutas y menú', async () => {
    expect(ROUTES.some((r) => r.es === '/otros/ayuda-citas')).toBe(false);
    expect(redirects).toContain('/otros/ayuda-citas /otros/  301');
    expect(redirects).toContain('/en/other/appointment-help /en/other/  301');
    expect(navbar).not.toMatch(/ayuda-citas|appointment-help/);
    expect(await renderPage(Pilar, '/otros/')).not.toContain('ayuda-citas');
  });
  it('146: menú con nacimiento, matrimonio y defunción, solo Nevada (ES y EN)', () => {
    expect(navbar).toContain('{ label: "Duplicado de actas americanas", href: "/otros/duplicado-actas", description: "Nacimiento, matrimonio y defunción de Nevada" }');
    expect(navbar).toContain('label: "Birth, marriage and death certificates", href: "/en/other/birth-certificate-copy", description: "Copies of Nevada certificates only"');
  });
  it('111: actas solo de Nevada (ES y EN)', async () => {
    const main = mainOf(await renderPage(Actas, '/otros/duplicado-actas'));
    expect(main).toContain('Solo ayudamos con actas de Nevada');
    expect(main).not.toContain('u otro estado');
    expect(actas.en.faq.items.find((i) => i.q === 'Do you help with certificates from another state?')?.a).toMatch(/^No\. We only help with Nevada/);
  });
  it('146: matrimonio (condado) y defunción, sin herencias ni "cobramos" (ES y EN)', async () => {
    const main = mainOf(await renderPage(Actas, '/otros/duplicado-actas'));
    expect(main).toContain('la emite el condado donde se sacó la licencia, no el estado');
    expect(main).toContain('Para un acta de defunción');
    expect(main).toContain('No llevamos herencias ni sucesiones: para eso, habla con un abogado.');
    // Sin las tarjetas relacionadas: la de desempleo sí dice que el DETR es gratis.
    expect(JSON.stringify({ ...actas.es, related: null })).not.toMatch(/cobramos|gratis/i);
    const en = JSON.stringify(actas.en);
    expect(en).toContain('issued by the county where the license was issued, not by the state');
    expect(en).toContain('We do not handle inheritances or probate: for that, talk to an attorney.');
    expect(en).not.toMatch(/we charge/i);
  });
  it('110: Rompetiket atiende tickets de otras ciudades y estados; el cliente paga a la corte', async () => {
    const main = mainOf(await renderPage(Tickets, '/otros/tickets-transito'));
    expect(main).toContain('Henderson, North Las Vegas y de otros estados');
    expect(main).toContain('El pago siempre lo haces tú, a la corte que dio el ticket');
  });
  it('112: cuenta del DETR a nombre del cliente, sin guardar claves; certificación y apelación las responde el cliente', async () => {
    const main = mainOf(await renderPage(Desempleo, '/otros/desempleo'));
    expect(main).toContain('No guardamos tus claves');
    expect(main).toContain('la respondes tú');
    expect(main).toContain('formulario de apelación');
    expect(main).toContain('No te representamos en la audiencia');
    expect(desempleoC.en.faq.items.some((i) => i.q === 'Do I have to give you my password?')).toBe(true);
  });
  it('113: currículum, portales de empleo y entrevista', async () => {
    const main = mainOf(await renderPage(Empleo, '/otros/aplicacion-empleo'));
    expect(main).toContain('Armamos contigo tu currículum');
    expect(main).toContain('portales de empleo');
    expect(main).toContain('prepararte para la entrevista');
  });
  it('114: color, escáner, teléfono o USB y fax internacional', async () => {
    const main = mainOf(await renderPage(Copias, '/otros/copias-impresiones-fax'));
    for (const k of ['a color', 'Escanear', 'memoria USB', 'también internacional']) expect(main).toContain(k);
  });
});
