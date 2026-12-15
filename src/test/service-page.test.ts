import { describe, expect, it } from 'vitest';
import { SITE_URL } from '@config/site';
import { expectServicePageBasics, NO_CUBRE_NOTARY } from './service-page';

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

describe('expectServicePageBasics: certificad* y notariz*', () => {
  const withText = (text: string): string =>
    buildHtml('Lo que no cubre').replace('<p>No somos abogados.</p>', `<p>No somos abogados. ${text}</p>`);

  it('permite "copia certificada" de un acta', () => {
    expect(() =>
      expectServicePageBasics(withText('Trae una copia certificada del acta.'), { h1, pillarHref }),
    ).not.toThrow();
  });

  it('rechaza "asesora certificada"', () => {
    expect(() =>
      expectServicePageBasics(withText('Tu asesora certificada te atiende.'), { h1, pillarHref }),
    ).toThrow(/certificad/);
  });

  it('rechaza "notarizamos"', () => {
    expect(() =>
      expectServicePageBasics(withText('Notarizamos tu firma.'), { h1, pillarHref }),
    ).toThrow(/notariz/);
  });

  it('rechaza "licenciado"', () => {
    expect(() =>
      expectServicePageBasics(withText('Nuestro licenciado te atiende.'), { h1, pillarHref }),
    ).toThrow(/licenciad/);
  });

  it('rechaza "certificado" en el <title>', () => {
    const html = buildHtml('Lo que no cubre').replace('<head>', '<head><title>Asesor certificado</title>');
    expect(() => expectServicePageBasics(html, { h1, pillarHref })).toThrow(/certificad/);
  });

  it('rechaza "notario" en la meta description', () => {
    const html = buildHtml('Lo que no cubre').replace('<head>', '<head><meta name="description" content="Tu notario en Las Vegas">');
    expect(() => expectServicePageBasics(html, { h1, pillarHref })).toThrow(/notari/);
  });
});

describe('expectServicePageBasics: orden de noCubreTexts', () => {
  const texts = ['No somos abogados.', 'Segundo texto.'];
  const withTexts = (body: string): string =>
    buildHtml('Lo que no cubre').replace('<p>No somos abogados.</p>', body);

  it('acepta los textos en orden', () => {
    const html = withTexts('<p>No somos abogados.</p><p>Segundo texto.</p>');
    expect(() => expectServicePageBasics(html, { h1, pillarHref, noCubreTexts: texts })).not.toThrow();
  });

  it('rechaza los textos desordenados', () => {
    const html = withTexts('<p>Segundo texto.</p><p>No somos abogados.</p>');
    expect(() => expectServicePageBasics(html, { h1, pillarHref, noCubreTexts: texts })).toThrow(/fuera de orden/);
  });
});

describe('NO_CUBRE_NOTARY', () => {
  it('tiene los 5 textos fijos en orden', () => {
    expect(NO_CUBRE_NOTARY).toEqual([
      'No somos abogados ni damos asesoría legal.',
      'No decidimos qué debe decir tu documento ni si te conviene firmarlo.',
      'No emitimos apostillas ni actas: las emiten oficinas del gobierno.',
      'No prometemos que una institución, consulado o país acepte tu documento.',
      'No hacemos ninguna firma sin la presencia de quien firma ni sin una identificación vigente.',
    ]);
  });
});
