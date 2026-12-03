import { describe, expect, it } from 'vitest';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { renderPage } from '../../test/service-page';
import { SITE_URL } from '@config/site';
import { EFFECTIVE_DATE, LEGAL_NOTICE, NOT_ATTORNEYS, NOT_DMV, PRIVACY } from '@config/legal';

import Contact from './contact.astro';
import Privacy from './privacy-policy.astro';
import Legal from './legal-notice.astro';

const mainOf = (html: string) => html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
const text = (html: string) =>
  mainOf(html).replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ');

const hreflang = (html: string, es: string, en: string) => {
  expect(html).toContain(`hreflang="es" href="${SITE_URL}${es}"`);
  expect(html).toContain(`hreflang="en" href="${SITE_URL}${en}"`);
};

describe('/en/contact', () => {
  const render = () => renderPage(Contact, '/en/contact');

  it('página en inglés con un solo H1 "Contact us" y breadcrumb Home', async () => {
    const html = await render();
    expect(html).toMatch(/<html[^>]*lang="en(-US)?"/);
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1);
    expect(html).toMatch(/<h1[^>]*>\s*Contact us\s*<\/h1>/);
    expect(html).toContain('"name":"Home"');
  });

  it('el formulario enlaza la política de privacidad en inglés y envía en inglés', async () => {
    const html = await render();
    expect(mainOf(html)).toContain('href="/en/privacy-policy"');
    expect(mainOf(html)).not.toContain('href="/politica-de-privacidad"');
    expect(html).toMatch(/<form[^>]*data-lang="en"/);
  });

  it('hreflang con /contacto', async () => hreflang(await render(), '/contacto', '/en/contact'));
});

const legalPages: [string, string, string, AstroComponentFactory, typeof PRIVACY.en][] = [
  ['/en/privacy-policy', '/politica-de-privacidad', 'privacy', Privacy, PRIVACY.en],
  ['/en/legal-notice', '/aviso-legal', 'legal', Legal, LEGAL_NOTICE.en],
];

describe.each(legalPages)('%s', (en, es, _k, Page, doc) => {
  const render = () => renderPage(Page, en);

  it('usa el texto EN de legal.ts: title, H1, fecha de vigencia y todas las secciones', async () => {
    const html = await render();
    expect(html).toMatch(/<html[^>]*lang="en(-US)?"/);
    expect(html).toContain(`<title>${doc.title.replace(/&/g, '&amp;').replace(/'/g, '&#39;')}</title>`);
    expect(html.match(/<h1[\s>]/g)?.length).toBe(1);
    const t = text(html);
    expect(t).toContain(doc.h1);
    expect(t).toContain(`Effective date: ${EFFECTIVE_DATE.en}`);
    for (const s of doc.sections) expect(t).toContain(s.heading);
    expect(t).not.toMatch(/PLACEHOLDER/);
  });

  it('hreflang con su gemela ES', async () => hreflang(await render(), es, en));
});

describe('/en/legal-notice: avisos obligatorios en inglés', () => {
  it('incluye NRS 240A.150 (no somos abogados) y NRS 482.160 (no afiliados al DMV)', async () => {
    const t = text(await renderPage(Legal, '/en/legal-notice'));
    expect(t).toContain(NOT_ATTORNEYS.en);
    expect(t).toContain(NOT_DMV.en);
  });
});
