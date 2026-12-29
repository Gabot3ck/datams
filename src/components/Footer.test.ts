import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Footer from './Footer.astro';
import { SITE_URL } from '@config/site';

const render = async (path: string) =>
  (await AstroContainer.create()).renderToString(Footer, {
    request: new Request(`${SITE_URL}${path}`),
  });

describe('Footer', () => {
  it('enlaza las 8 categorías de servicio en ES (interlinking principal)', async () => {
    const html = await render('/');
    expect(html).not.toContain('/bienes-raices/');
    for (const href of ['/taxes/', '/itin-ein/', '/notary-public/', '/inmigracion/', '/negocio/', '/dmv/', '/corte/', '/otros/']) {
      expect(html).toContain(`href="${href}"`);
    }
  });

  it('enlaza las 8 categorías de servicio en EN', async () => {
    const html = await render('/en');
    expect(html).not.toContain('/en/real-estate/');
    for (const href of ['/en/taxes/', '/en/itin-ein/', '/en/notary-public/', '/en/immigration/', '/en/business/', '/en/dmv/', '/en/court/', '/en/other/']) {
      expect(html).toContain(`href="${href}"`);
    }
  });

  it('muestra el aviso "No somos abogados" (NRS 240A.150) en ambos idiomas', async () => {
    expect(await render('/')).toContain('No somos abogados en el estado de Nevada');
    expect(await render('/en')).toContain('We are not attorneys licensed to practice law in the State of Nevada');
  });

  it('Política de Privacidad y Aviso Legal van bajo "Nosotros", en ambos idiomas', async () => {
    const link = (href: string, label: string) =>
      new RegExp(`href="${href}"[^>]*>(?:(?!</a>)[\\s\\S])*${label}[^<]*</a>`);
    for (const [path, labels, hrefs] of [
      ['/', ['Política de Privacidad', 'Aviso Legal'], ['/politica-de-privacidad', '/aviso-legal']],
      ['/en', ['Privacy Policy', 'Legal Notice'], ['/en/privacy-policy', '/en/legal-notice']],
    ] as const) {
      const html = await render(path);
      // Columna Nosotros: desde su <h2> hasta el bloque de Contacto (<address>)
      const about = html.slice(html.indexOf('<h2'), html.indexOf('<address'));
      expect(about).toMatch(link(hrefs[0], labels[0]));
      expect(about).toMatch(link(hrefs[1], labels[1]));
      // Una sola vez cada uno (ya no van también abajo, junto al copyright)
      expect(html.match(new RegExp(`href="${hrefs[1]}"`, 'g'))?.length).toBe(1);
    }
  });

  it('aviso de NRS 482.160 (no afiliación al DMV) y "Servicios DMV", en ambos idiomas (§1.8)', async () => {
    const es = await render('/');
    expect(es).toContain('Este servicio de preparación de documentos es un negocio independiente, no afiliado al Departamento de Vehículos Motorizados de Nevada (DMV).');
    expect(es).toMatch(/href="\/dmv\/"[^>]*>(?:(?!<\/a>)[\s\S])*Servicios DMV\s*<\/a>/);
    const en = await render('/en');
    expect(en).toContain('This document preparation service is a third-party business not affiliated with the Nevada Department of Motor Vehicles.');
    expect(en).toMatch(/href="\/en\/dmv\/"[^>]*>(?:(?!<\/a>)[\s\S])*DMV Services\s*<\/a>/);
  });

  it('muestra el horario por temporada desde BUSINESS.seasons', async () => {
    const es = await render('/');
    expect(es).toContain('Temporada de taxes');
    expect(es).toContain('9:00 AM – 10:00 PM');
    expect(es).toContain('Cerrado el 1 de enero');
    expect(await render('/en')).toContain('Rest of the year');
  });

  it('no incluye WhatsApp (decisión 2026-10-19)', async () => {
    const html = await render('/');
    expect(html).not.toContain('wa.me');
    expect(html).not.toContain('WhatsApp');
  });

  it('el perfil de la ciudad es decorativo (oculto a lectores de pantalla)', async () => {
    expect(await render('/')).toMatch(/<div[^>]*data-skyline[^>]*aria-hidden="true"/);
  });

  it('redes con nombre accesible, copyright y autor en líneas separadas', async () => {
    const html = await render('/');
    expect(html).toContain('aria-label="Instagram"');
    expect(html).toContain('aria-label="Facebook"');
    expect(html).toContain('href="https://www.facebook.com/datasmultiservices/"');
    expect(html).toContain('Todos los derechos reservados');
    expect(html).toContain('Desarrollado por Gabriel Castillo');
    expect(await render('/en')).toContain('Built by Gabriel Castillo');
  });

  it('el autor enlaza a su LinkedIn, subrayado y en pestaña nueva', async () => {
    const html = await render('/');
    const link = html.match(/<a [^>]*>\s*Desarrollado por Gabriel Castillo\s*<\/a>/)?.[0] ?? '';
    expect(link).toContain('href="https://www.linkedin.com/in/jgabriel-castillo/"');
    expect(link).toContain('target="_blank"');
    expect(link).toContain('rel="noopener noreferrer"');
    expect(link).toMatch(/class="[^"]*(?<!hover:)\bunderline\b/);
  });
});
