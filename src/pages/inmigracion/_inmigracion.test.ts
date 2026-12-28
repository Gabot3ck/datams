import { describe, expect, it } from 'vitest';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { NO_CUBRE_INMIGRACION, expectServicePageBasics, mainOf, renderPage } from '../../test/service-page';
import type { ServicePageI18n } from '../../data/service-page';
import { ROUTES } from '@config/routes';

import Pillar from './index.astro';
import PeticionesFamiliares from './peticiones-familiares.astro';
import CiudadaniaAmericana from './ciudadania-americana.astro';
import RenovacionDaca from './renovacion-daca.astro';
import ResidenciaPermanente from './residencia-permanente.astro';
import RenovacionResidencia from './renovacion-residencia.astro';
import PermisoTrabajo from './permiso-trabajo.astro';
import RenovacionPermisoTrabajo from './renovacion-permiso-trabajo.astro';
import Asilo from './asilo.astro';
import PasaporteAmericano from './pasaporte-americano.astro';
import PasaporteOtrosPaises from './pasaporte-otros-paises.astro';
import TarjetaSocialSecurity from './tarjeta-social-security.astro';
import AffidavitOfSupport from './affidavit-of-support.astro';
import CartasBuenaMoral from './cartas-buena-moral.astro';
import TraduccionesCertificadas from './traducciones-certificadas.astro';
import FormulariosInmigracion from './formularios-inmigracion.astro';

import { content as cPillar } from '../../data/inmigracion/index';
import { content as cPeticionesFamiliares } from '../../data/inmigracion/peticiones-familiares';
import { content as cCiudadaniaAmericana } from '../../data/inmigracion/ciudadania-americana';
import { content as cRenovacionDaca } from '../../data/inmigracion/renovacion-daca';
import { content as cResidenciaPermanente } from '../../data/inmigracion/residencia-permanente';
import { content as cRenovacionResidencia } from '../../data/inmigracion/renovacion-residencia';
import { content as cPermisoTrabajo } from '../../data/inmigracion/permiso-trabajo';
import { content as cRenovacionPermisoTrabajo } from '../../data/inmigracion/renovacion-permiso-trabajo';
import { content as cAsilo } from '../../data/inmigracion/asilo';
import { content as cPasaporteAmericano } from '../../data/inmigracion/pasaporte-americano';
import { content as cPasaporteOtrosPaises } from '../../data/inmigracion/pasaporte-otros-paises';
import { content as cTarjetaSocialSecurity } from '../../data/inmigracion/tarjeta-social-security';
import { content as cAffidavitOfSupport } from '../../data/inmigracion/affidavit-of-support';
import { content as cCartasBuenaMoral } from '../../data/inmigracion/cartas-buena-moral';
import { content as cTraduccionesCertificadas } from '../../data/inmigracion/traducciones-certificadas';
import { content as cFormulariosInmigracion } from '../../data/inmigracion/formularios-inmigracion';

interface Case {
  path: string;
  page: AstroComponentFactory;
  content: ServicePageI18n;
  allowCertified?: boolean;
}

const HIJAS: Case[] = [
  { path: '/inmigracion/peticiones-familiares', page: PeticionesFamiliares, content: cPeticionesFamiliares },
  { path: '/inmigracion/ciudadania-americana', page: CiudadaniaAmericana, content: cCiudadaniaAmericana },
  { path: '/inmigracion/renovacion-daca', page: RenovacionDaca, content: cRenovacionDaca },
  { path: '/inmigracion/residencia-permanente', page: ResidenciaPermanente, content: cResidenciaPermanente },
  { path: '/inmigracion/renovacion-residencia', page: RenovacionResidencia, content: cRenovacionResidencia },
  { path: '/inmigracion/permiso-trabajo', page: PermisoTrabajo, content: cPermisoTrabajo },
  { path: '/inmigracion/renovacion-permiso-trabajo', page: RenovacionPermisoTrabajo, content: cRenovacionPermisoTrabajo },
  { path: '/inmigracion/asilo', page: Asilo, content: cAsilo },
  { path: '/inmigracion/pasaporte-americano', page: PasaporteAmericano, content: cPasaporteAmericano },
  { path: '/inmigracion/pasaporte-otros-paises', page: PasaporteOtrosPaises, content: cPasaporteOtrosPaises },
  { path: '/inmigracion/tarjeta-social-security', page: TarjetaSocialSecurity, content: cTarjetaSocialSecurity },
  { path: '/inmigracion/affidavit-of-support', page: AffidavitOfSupport, content: cAffidavitOfSupport },
  { path: '/inmigracion/cartas-buena-moral', page: CartasBuenaMoral, content: cCartasBuenaMoral },
  { path: '/inmigracion/traducciones-certificadas', page: TraduccionesCertificadas, content: cTraduccionesCertificadas, allowCertified: true },
  { path: '/inmigracion/formularios-inmigracion', page: FormulariosInmigracion, content: cFormulariosInmigracion },
];

describe('/inmigracion/ (pilar)', () => {
  const render = () => renderPage(Pillar, '/inmigracion/');

  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: cPillar.es.breadcrumbLabel,
      pillarHref: '/',
      noCubreTitle: 'Lo que no hacemos',
      noCubreTexts: NO_CUBRE_INMIGRACION,
    });
  });

  it('es indexable y emite ItemList con las 15 hijas', async () => {
    const html = await render();
    expect(html).not.toMatch(/noindex/);
    const list = html.match(/"@type":"ItemList"[\s\S]*?<\/script>/)?.[0] ?? '';
    for (const { path } of HIJAS) expect(list).toContain(path);
    expect((list.match(/"@type":"ListItem"/g) ?? []).length).toBe(15);
  });

  it('enlaza a las 15 hijas dentro de <main>', async () => {
    const main = mainOf(await render());
    for (const { path } of HIJAS) expect(main).toContain(`href="${path}"`);
  });
});

describe.each(HIJAS)('$path', ({ path, page, content, allowCertified }) => {
  const render = () => renderPage(page, path);

  it('cumple lo básico de una página de servicio', async () => {
    expectServicePageBasics(await render(), {
      h1: content.es.breadcrumbLabel,
      pillarHref: '/inmigracion/',
      noCubreTexts: NO_CUBRE_INMIGRACION,
      allowCertified,
    });
  });

  it('el H1 es heading + headingAccent', () => {
    expect(content.es.breadcrumbLabel).toBe(`${content.es.hero.heading} ${content.es.hero.headingAccent}`);
  });

  it('title y description en largo razonable', () => {
    expect(content.es.title.length).toBeLessThanOrEqual(60);
    expect(content.es.description.length).toBeLessThanOrEqual(160);
  });

  it('enlaza a sus 3 tarjetas relacionadas, y existen', async () => {
    const main = mainOf(await render());
    expect(content.es.related.cards).toHaveLength(3);
    const built = new Set(ROUTES.map((r) => r.es.replace(/\/$/, '')));
    for (const { href } of content.es.related.cards) {
      expect(main).toContain(`href="${href}"`);
      expect(built).toContain(href.replace(/\/$/, ''));
    }
  });

  it('recomienda un abogado o un representante acreditado', async () => {
    expect(mainOf(await render())).toMatch(/representante acreditado/i);
  });
});

describe('indexación', () => {
  it('asilo lleva noindex,follow (decisión del usuario 2026-12-03)', async () => {
    expect(await renderPage(Asilo, '/inmigracion/asilo')).toContain('<meta name="robots" content="noindex,follow">');
  });

  it('las demás hijas son indexables', async () => {
    for (const { path, page } of HIJAS.filter((c) => c.page !== Asilo)) {
      expect(await renderPage(page, path), path).not.toMatch(/noindex/);
    }
  });
});

describe('reglas propias de algunas páginas', () => {
  it('Social Security: aviso de gratuidad (Sección 1140, DECISIONES §1.9) en un recuadro destacado del hero', async () => {
    const aviso = 'Este trámite es gratis en el Social Security. Si prefieres, te ayudamos a llenar el formulario SS-5.';
    expect(cTarjetaSocialSecurity.es.hero.notice).toBe(aviso);
    const main = mainOf(await renderPage(TarjetaSocialSecurity, '/inmigracion/tarjeta-social-security'));
    expect(main).toMatch(/<p[^>]*role="note"[^>]*>\s*Este trámite es gratis en el Social Security\. Si prefieres, te ayudamos a llenar el formulario SS-5\./);
    // La Sección 1140 exige avisar que es gratis; no exige decir "cobramos" (pregunta 147).
    expect(JSON.stringify(cTarjetaSocialSecurity.es)).not.toMatch(/cobramos/i);
  });

  it('solo Social Security lleva aviso destacado en el hero', () => {
    for (const { path, content } of HIJAS.filter((c) => c.page !== TarjetaSocialSecurity)) {
      expect(content.es.hero.notice, path).toBeUndefined();
    }
  });

  it('"gratis" solo aparece en la página de Social Security', async () => {
    for (const { path, page } of HIJAS.filter((c) => c.page !== TarjetaSocialSecurity)) {
      expect(mainOf(await renderPage(page, path)), path).not.toMatch(/gratis/i);
    }
    expect(mainOf(await renderPage(Pillar, '/inmigracion/'))).not.toMatch(/gratis/i);
  });

  it('traducciones: "certificada" se refiere a la certificación de quien traduce, sin "oficial" ni "aceptada por USCIS"', async () => {
    const main = mainOf(await renderPage(TraduccionesCertificadas, '/inmigracion/traducciones-certificadas'));
    expect(main).toMatch(/certificación/i);
    expect(main).not.toMatch(/traducci\w+ oficial/i);
    expect(main).not.toMatch(/aceptad\w+ por USCIS/i);
  });
});

describe('Inmigración: respuestas del cliente (2026-12-15)', () => {
  const USCIS: Case[] = HIJAS.filter((c) =>
    ['peticiones-familiares', 'ciudadania-americana', 'renovacion-daca', 'residencia-permanente', 'renovacion-residencia',
      'permiso-trabajo', 'renovacion-permiso-trabajo', 'formularios-inmigracion'].some((s) => c.path.endsWith(s)));

  it('pregunta 61: la oficina envía el formulario a USCIS; ya no dice "presentas tú"', async () => {
    for (const c of USCIS) {
      const main = mainOf(await renderPage(c.page, c.path));
      expect(main, c.path).toMatch(/lo enviamos|enviamos tu solicitud/i);
      expect(main, c.path).not.toMatch(/presentas tú|lo presentas tú/i);
    }
  });

  it('pregunta 59: otros formularios lista I-751, N-565 y AR-11, sin el I-589 de asilo', async () => {
    const main = mainOf(await renderPage(FormulariosInmigracion, '/inmigracion/formularios-inmigracion'));
    for (const f of ['I-130A', 'I-864A', 'I-751', 'I-131', 'N-565', 'AR-11']) expect(main).toContain(f);
    expect(main).not.toContain('I-589');
  });

  it('pregunta 22: las renovaciones recomiendan venir 5 meses antes y conservan el plazo oficial de 6', async () => {
    for (const [page, path] of [[RenovacionResidencia, '/inmigracion/renovacion-residencia'], [RenovacionPermisoTrabajo, '/inmigracion/renovacion-permiso-trabajo']] as const) {
      const main = mainOf(await renderPage(page, path));
      expect(main, path).toContain('5 meses antes');
      expect(main, path).toContain('6 meses antes');
    }
  });

  it('pregunta 66: la carta de buena moral la trae el cliente ya escrita; no damos formato', async () => {
    const main = mainOf(await renderPage(CartasBuenaMoral, '/inmigracion/cartas-buena-moral'));
    expect(main).toContain('ya escrita');
    expect(main).not.toMatch(/te damos (un|el) formato/i);
  });

  it('pregunta 65: Social Security es solo el SS-5; no revisamos ni acompañamos con los documentos', async () => {
    const main = mainOf(await renderPage(TarjetaSocialSecurity, '/inmigracion/tarjeta-social-security'));
    expect(main).toContain('Solo el formulario');
    expect(main).not.toMatch(/revisamos tus documentos|te acompañamos/i);
  });

  it('pregunta 67: traduce alguien de la oficina y firma la certificación', async () => {
    const main = mainOf(await renderPage(TraduccionesCertificadas, '/inmigracion/traducciones-certificadas'));
    expect(main).toContain('alguien de nuestra oficina');
  });
});

describe('Respuestas del cliente (2026-12-24)', () => {
  it('traducciones: solo español e inglés, en ES y EN (pregunta 138)', () => {
    const es = JSON.stringify(cTraduccionesCertificadas.es);
    const en = JSON.stringify(cTraduccionesCertificadas.en);
    expect(es).toContain('Del español al inglés y del inglés al español.');
    expect(en).toContain('Spanish to English and English to Spanish.');
    expect(es).not.toContain('español u otro idioma');
    expect(en).not.toContain('Spanish or another language');
  });
  it('pasaporte: hijos nacidos en EE. UU., primero el registro en el consulado, en ES y EN (pregunta 137)', () => {
    const es = JSON.stringify(cPasaporteOtrosPaises.es);
    const en = JSON.stringify(cPasaporteOtrosPaises.en);
    expect(es).toContain('primero se registra el nacimiento de tu hijo en el consulado de México');
    expect(en).toContain('at the Mexican consulate, and then apply for the passport');
    expect(es).not.toContain('Este servicio es para tu propio pasaporte');
    expect(en).not.toContain('This service is for your own passport');
  });
  it('asilo: sigue fuera de Google mientras no lo revise un abogado (pregunta 136)', () => {
    expect(ROUTES.find((r) => r.es === '/inmigracion/asilo')?.noindex).toBe(true);
  });
});
