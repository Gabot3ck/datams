import { describe, expect, it } from 'vitest';
import { SITE_URL } from '@config/site';
import { expectServicePageBasics } from './service-page';

const ld = (data: object): string =>
  `<script type="application/ld+json">${JSON.stringify(data)}</script>`;

const h1 = 'Ayuda con el IRS';
const pillarHref = '/irs/';

const buildHtml = (exclusionTitle: string): string =>
  `<html><head>${ld({ '@type': 'Service', name: h1 })}${ld({ '@type': 'FAQPage' })}${ld({
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Inicio', item: SITE_URL + '/' }, { name: h1, item: SITE_URL + pillarHref }],
  })}</head><body><main><h1>${h1}</h1><a href="${pillarHref}">Pilar</a><h2>${exclusionTitle}</h2><p>No somos abogados.</p></main></body></html>`;

describe('expectServicePageBasics: título del bloque de exclusiones', () => {
  const html = buildHtml('Lo que no hacemos');

  it('acepta un título configurable', () => {
    expect(() =>
      expectServicePageBasics(html, { h1, pillarHref, noCubreTitle: 'Lo que no hacemos' }),
    ).not.toThrow();
  });

  it('por defecto exige "Lo que no cubre"', () => {
    expect(() => expectServicePageBasics(html, { h1, pillarHref })).toThrow(/Lo que no cubre/);
  });
});
