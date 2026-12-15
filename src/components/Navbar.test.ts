import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const src = readFileSync(new URL('./Navbar.astro', import.meta.url), 'utf8');

describe('Navbar — hrefs alineados al CONTENT-STRATEGY', () => {
  const obsoletos = [
    '/taxes/seguimiento"', '/taxes/transcripciones-irs', '/taxes/asesoria-negocio"',
    '/irs/cartas-irs', '/irs/deudas-irs', '/irs/pagos-irs',
    '/itin-ein/solicitud-itin', '/itin-ein/renovacion-itin', '/itin-ein/solicitud-ein',
  ];
  for (const o of obsoletos) {
    it(`ya no contiene ${o}`, () => {
      expect(src).not.toContain(o);
    });
  }
  const finales = [
    '/taxes/seguimiento-reembolso', '/taxes/formularios-1099',
    '/irs/solucion-deudas', '/irs/resolucion-cartas', '/irs/acuerdos-pago', '/irs/transcripciones',
    '/itin-ein/solicitar-itin', '/itin-ein/renovar-itin', '/itin-ein/solicitar-ein',
  ];
  for (const f of finales) {
    it(`contiene ${f}`, () => {
      expect(src).toContain(f);
    });
  }
  it('Negocio: descripciones del menú aprobadas por el cliente (preguntas 56 y 77)', () => {
    for (const k of ['Te ayudamos a preparar tu registro de negocio', 'We help you prepare your business registration', 'Orientación sin costo para los impuestos de tu negocio', 'Free guidance on your business taxes']) expect(src).toContain(k);
    expect(src).not.toMatch(/Constituimos|form your business legally|maximiz/i);
  });
  it('pillarUrls con barra final', () => {
    expect(src).toMatch(/label:\s*"Taxes",\s*\n\s*href:\s*"\/taxes\/"/);
  });
});

describe('Navbar — slugs EN alineados a routes.ts', () => {
  it('ya no contiene /en/taxes/amendments', () => {
    expect(src).not.toContain('/en/taxes/amendments');
  });
  it('ya no contiene /en/irs/irs-payments', () => {
    expect(src).not.toContain('/en/irs/irs-payments');
  });
  it('ya no contiene /en/taxes/irs-transcripts (movido a la pestaña IRS)', () => {
    expect(src).not.toContain('/en/taxes/irs-transcripts');
  });
  it('contiene /en/taxes/amended-returns', () => {
    expect(src).toContain('/en/taxes/amended-returns');
  });
  it('contiene /en/irs/irs-transcripts', () => {
    expect(src).toContain('/en/irs/irs-transcripts');
  });
  it('mueve la asesoría de negocio bajo /en/business/', () => {
    expect(src).toContain('/en/business/business-tax-advice');
    expect(src).not.toContain('/en/taxes/business-tax-advice');
  });
});

describe('Navbar — pestaña IRS (decisiones 2026-10-10, ver DECISIONES-NEGOCIO.md)', () => {
  it('incluye Verificación de identidad del IRS en ES y EN', () => {
    expect(src).toContain('/irs/verificacion-identidad');
    expect(src).toContain('/en/irs/identity-verification');
  });
  it('seguimiento de reembolso aparece en Taxes Personales y en la pestaña IRS (ES y EN)', () => {
    expect(src.split('href: "/taxes/seguimiento-reembolso"').length - 1).toBe(2);
    expect(src.split('href: "/en/taxes/refund-tracking"').length - 1).toBe(2);
    expect(src).not.toContain('Seguimiento de impuestos');
  });
  // Equipo con PTIN + AFSP: sin representación en cobranza ni "cualquier auditoría"
  const prohibidos = [
    'Representación profesional', 'Negociamos tu deuda',
    'Professional representation', 'We negotiate your tax debt',
    // Pregunta 42 (2026-12-14): tampoco en auditorías
    'Te acompañamos en tu auditoría', 'We guide you through your IRS audit',
  ];
  for (const p of prohibidos) {
    it(`no promete "${p}"`, () => {
      expect(src).not.toContain(p);
    });
  }
});

describe('Navbar — nombre de la pestaña IRS (decisión 2026-10-10)', () => {
  it('usa "Ayuda con el IRS" / "IRS Help"', () => {
    expect(src).toContain('label: "Ayuda con el IRS"');
    expect(src).toContain('label: "IRS Help"');
    expect(src).not.toContain('Resolución Fiscal');
    expect(src).not.toContain('Resolución del IRS');
  });
});

describe('Navbar — acceso directo al pilar /irs/ (decisión 2026-10-10)', () => {
  it('la subcategoría IRS define allLink ES y EN', () => {
    expect(src).toContain('allLink: { label: "Ver toda la ayuda con el IRS", href: "/irs/" }');
    expect(src).toContain('allLink: { label: "See all IRS help", href: "/en/irs/" }');
  });
  it('el menú mobile renderiza sub.allLink dentro del acordeón', () => {
    expect(src).toContain('sub.allLink &&');
  });
});

describe('Navbar — Notary Public: 3 pestañas y título de trailer en Poderes (pedido 2026-11-22)', () => {
  it('fusiona las dos pestañas de documentos en ES y EN', () => {
    expect(src).toContain('label: "Documentos Legales"');
    expect(src).toContain('label: "Legal Documents"');
    for (const viejo of ['Declaraciones y Documentos', 'Propiedad y Documentos Legales', 'Statements & Documents', 'Property & Legal Documents']) {
      expect(src).not.toContain(viejo);
    }
  });
  it('sin pestaña "Títulos de Traila" / "Mobile Home Titles" ni living trust', () => {
    for (const viejo of ['Títulos de Traila', 'Mobile Home Titles', 'mobile-home-living-trust', 'Trámite de título de Mobile Home']) {
      expect(src).not.toContain(viejo);
    }
    expect(src).not.toContain('groups:');
  });
  it('"Trámites de título de traila (Mobile Home)" va en Poderes y Autorizaciones, conservando la URL (pregunta 21)', () => {
    expect(src).toMatch(/label: "Poderes y Autorizaciones",\s*(?:imageKey: "[^"]+",\s*)?items: \[[^\]]*label: "Trámites de título de traila \(Mobile Home\)", href: "\/notary-public\/titulos-casas-moviles"/);
    expect(src).toMatch(/label: "Powers & Authorizations",\s*(?:imageKey: "[^"]+",\s*)?items: \[[^\]]*label: "Mobile home title services", href: "\/en\/notary-public\/mobile-home-titles"/);
  });
});

describe('Navbar — duplicado de título: DMV vehículos y remolques (decisión 2026-10-17)', () => {
  it('el ítem de DMV aclara vehículos y remolques en la descripción, ES y EN', () => {
    expect(src).toContain('{ label: "Duplicado de título", href: "/dmv/duplicado-titulo", description: "Para vehículos particulares y remolques" }');
    expect(src).toContain('{ label: "Title duplicate", href: "/en/dmv/title-duplicate", description: "For personal vehicles and trailers" }');
  });
  it('la descripción de DMV no dice "traila" (en el menú, traila = mobile home)', () => {
    expect(src).not.toMatch(/description: "[^"]*vehículos particulares[^"]*traila/i);
  });
  it('citas DMV: el nombre dice "Servicios para tu cita del DMV", ES y EN', () => {
    expect(src).toContain('{ label: "Servicios para tu cita del DMV", href: "/dmv/citas-dmv"');
    expect(src).toContain('{ label: "Services for your DMV appointment", href: "/en/dmv/dmv-appointments"');
    expect(src).not.toContain('Citas y preparación DMV');
  });
  it('citas DMV: no dice que agendamos nosotros la cita', () => {
    expect(src).not.toContain('Agendamos y preparamos tu cita en el DMV');
    expect(src).not.toContain('We schedule and prepare you for your DMV appointment');
    expect(src).toContain('description: "Te ayudamos a sacar tu cita y a preparar tus documentos"');
    expect(src).toContain('description: "We help you book your appointment and get your documents ready"');
  });
  it('en español no usa "notarizar" (fórmula única: "ante notary public")', () => {
    // Solo formas en español; "Notarized"/"notarization" en inglés son correctas.
    expect(src).not.toMatch(/\bnotariz(ar|amos|an|a|o|ado|ada)\b/i);
  });
});

describe('Navbar — Apostillas: carta poder, permiso de viaje para menores y otros documentos (decisión 2026-10-12)', () => {
  it('ítems nuevos en ES y EN', () => {
    expect(src).toContain('{ label: "Apostilla de carta poder", href: "/notary-public/apostilla-carta-poder", description: "Válida en países del Convenio de La Haya" }');
    expect(src).toContain('{ label: "Apostilla de permiso de viaje para menores", href: "/notary-public/apostilla-permiso-viaje-menores", description: "Válida en países del Convenio de La Haya" }');
    expect(src).toContain('href: "/en/notary-public/apostille-letter-of-attorney"');
    expect(src).toContain('href: "/en/notary-public/apostille-minor-travel-permit"');
  });
  it('"cartas y documentos" pasa a "otros documentos" y conserva su URL', () => {
    expect(src).toContain('{ label: "Apostilla de otros documentos", href: "/notary-public/apostillas-documentos"');
    expect(src).toContain('{ label: "Apostille — other documents", href: "/en/notary-public/apostille-documents"');
    expect(src).not.toContain('Apostillas de cartas y documentos');
    expect(src).not.toContain('letters & documents');
  });
  it('nunca promete validez "en cualquier parte del mundo"', () => {
    expect(src).not.toMatch(/cualquier parte del mundo|anywhere in the world/i);
  });
});

describe('Navbar — Inmigración: Tarjeta de Social Security y Affidavit of Support (decisión 2026-10-12)', () => {
  it('Tarjeta de Social Security en ES y EN, sin "Citas" en el nombre', () => {
    expect(src).toContain('{ label: "Tarjeta de Social Security", href: "/inmigracion/tarjeta-social-security", description: "Primera vez o duplicado" }');
    expect(src).toContain('href: "/en/immigration/social-security-card"');
    expect(src).not.toMatch(/Citas para el Social Security/i);
  });
  it('Affidavit of Support (I-864) en Inmigración, ES y EN', () => {
    expect(src).toContain('{ label: "Affidavit of Support (I-864)", href: "/inmigracion/affidavit-of-support"');
    expect(src).toContain('href: "/en/immigration/affidavit-of-support"');
    expect(src).not.toContain('/notary-public/affidavit-of-support');
  });
  it('ambos van en "Documentos y Apoyo Migratorio", antes de "Otros formularios migratorios"', () => {
    const tab = src.slice(src.indexOf('label: "Documentos y Apoyo Migratorio"'), src.indexOf('Otros formularios migratorios'));
    expect(tab).toContain('Tarjeta de Social Security');
    expect(tab).toContain('Affidavit of Support (I-864)');
  });
});

describe('Navbar — Inmigración: renovaciones "Ven 5 meses antes" (pregunta 22, 2026-12-15)', () => {
  it('residencia y permiso de trabajo llevan la recomendación de la oficina (5 meses), ES y EN', () => {
    expect(src).toContain('href: "/inmigracion/renovacion-residencia", description: "Ven 5 meses antes para renovar a tiempo"');
    expect(src).toContain('href: "/inmigracion/renovacion-permiso-trabajo", description: "Ven 5 meses antes para renovar a tiempo"');
    expect(src).toContain('href: "/en/immigration/residency-renewal", description: "Come in 5 months before it expires"');
    expect(src).toContain('href: "/en/immigration/work-permit-renewal", description: "Come in 5 months before it expires"');
  });
  it('no reemplaza el plazo oficial: no dice "desde 5 meses"', () => {
    expect(src).not.toMatch(/desde 5 meses|up to 5 months/);
  });
});

describe('Navbar — Negocio: renovación de licencia con aviso de 1 mes (decisión 2026-11-22)', () => {
  it('descripción "Ven 1 mes antes" en ES y EN', () => {
    expect(src).toContain('href: "/negocio/renovacion-licencia", description: "Ven 1 mes antes y evita la multa por renovar tarde"');
    expect(src).toContain('href: "/en/business/business-license-renewal", description: "Come in 1 month early and avoid the late fee"');
  });
  it('la URL en inglés ya no es llc-renewal', () => {
    expect(src).not.toContain('/en/business/llc-renewal');
  });
});

describe('Navbar — DMV: permisos de conducir con aviso de 3 meses para la cita (decisión 2026-11-22)', () => {
  it('los 3 meses se refieren a sacar la cita, no al plazo de renovación (ES y EN)', () => {
    expect(src).toContain('href: "/dmv/permiso-conducir", description: "¿Se vence tu licencia? Ven 3 meses antes a sacar tu cita"');
    expect(src).toContain('href: "/en/dmv/drivers-permit", description: "License expiring? Come in 3 months early to book your appointment"');
    expect(src).not.toMatch(/[Rr]enuévala 3 meses|[Rr]enew it 3 months/);
  });
});

describe('Navbar — Real Estate: solo "Karol Bello Realtor" al Instagram (pregunta 25, 2026-12-08)', () => {
  const RE_ITEM = '{ label: "Real Estate", href: "#", dropdown: [{ label: "Karol Bello Realtor", href: SOCIAL.instagram }] }';
  it('va después de Inmigración y antes de Más Servicios, en ES y EN', () => {
    const at = [src.indexOf(RE_ITEM), src.lastIndexOf(RE_ITEM)];
    const es = [src.indexOf('label: "Inmigración"'), at[0], src.indexOf('label: "Más Servicios"')];
    const en = [src.indexOf('label: "Immigration"'), at[1], src.indexOf('label: "More Services"')];
    expect(at[1]).toBeGreaterThan(at[0]);
    for (const [a, b, c] of [es, en]) {
      expect(a).toBeGreaterThan(-1);
      expect(b).toBeGreaterThan(a);
      expect(c).toBeGreaterThan(b);
    }
  });
  it('ya no enlaza a las páginas borradas', () => {
    expect(src).not.toMatch(/bienes-raices|\/en\/real-estate/);
  });
  it('la lista simple abre el enlace externo en otra pestaña, en desktop y mobile', () => {
    expect(src.match(/data-dropdown-link[\s\S]{0,200}target="_blank"\s+rel="noopener noreferrer"/g)).toHaveLength(2);
  });
  it('desktop: botón con aria-expanded y aria-controls; se cierra con Esc y al hacer clic fuera', () => {
    expect(src).toMatch(/data-dropdown-btn[\s\S]{0,200}aria-expanded="false"[\s\S]{0,80}aria-controls=/);
    expect(src).toContain('closeDropdowns');
  });
  it('se escribe "Real Estate" (no "Real State")', () => {
    expect(src).not.toMatch(/Real State/i);
  });
});

describe('Navbar — Otros Servicios: Rompetiket, citas y copias (decisión 2026-10-17)', () => {
  // \r?\n: el archivo puede quedar con CRLF en Windows (core.autocrlf=true)
  const tabEs = src.slice(src.search(/label: "Otros Servicios",\r?\n(?:\s+imageKey: "[^"]+",\r?\n)?\s+items: \[/), src.indexOf('{ label: "Nosotros"'));
  const tabEn = src.slice(src.search(/label: "Other Services",\r?\n(?:\s+imageKey: "[^"]+",\r?\n)?\s+items: \[/), src.indexOf('{ label: "About Us"'));

  it('la pestaña queda con 5 ítems en ES y EN (citas se borró 2026-12-15)', () => {
    expect(tabEs.match(/\{ label: /g)).toHaveLength(5);
    expect(tabEn.match(/\{ label: /g)).toHaveLength(5);
  });
  it('Rompetiket une revisión y pago de tickets en un solo ítem', () => {
    expect(src).toContain('{ label: "Rompetiket", href: "/otros/tickets-transito", description: "Revisamos tus multas de tránsito y te ayudamos a pagarlas" }');
    expect(src).toContain('{ label: "Rompetiket (traffic tickets)", href: "/en/other/traffic-tickets", description: "We check your traffic tickets and help you pay them" }');
    expect(src).not.toContain('Pago de tickets de tráfico');
    expect(src).not.toContain('Traffic ticket payment');
  });
  it('Rompetiket no promete anular ni pelear el ticket', () => {
    expect(src).not.toMatch(/ticket dismissal/i);
    expect(src).not.toContain('pelear multas');
  });
  it('sin la página de citas (borrada 2026-12-15, pregunta 108) ni "Agendamiento"', () => {
    expect(src).not.toMatch(/ayuda-citas|appointment-help|Ayuda para sacar citas/);
    expect(src).not.toContain('Citas de consulado');
    expect(src).not.toMatch(/Agendamiento/);
  });
  it('el ítem de citas no nombra al Social Security (ver Sección 1140)', () => {
    expect(tabEs).not.toMatch(/social security|seguro social/i);
    expect(tabEn).not.toMatch(/social security/i);
  });
  it('"Licencias ciudad y condado" sale de Otros (vive en Negocio)', () => {
    expect(src).not.toContain('Licencias ciudad y condado');
    expect(src).not.toContain('City & county licenses');
    expect(src).toContain('{ label: "Permisos del condado y la ciudad", href: "/negocio/permisos-ciudad-condado"');
  });
  it('nuevo "Copias, impresiones y fax", ES y EN', () => {
    expect(src).toContain('{ label: "Copias, impresiones y fax", href: "/otros/copias-impresiones-fax", description: "Directo en nuestra oficina" }');
    expect(src).toContain('{ label: "Copies, printing & fax", href: "/en/other/copies-printing-fax", description: "Right at our office" }');
  });
});

describe('Navbar — Taxes Personales: "Extensión de taxes" (decisión 2026-10-17)', () => {
  it('nuevo ítem ES y EN, después de "todos los estados"', () => {
    expect(src).toMatch(/href: "\/taxes\/todos-los-estados"[^\n]*\n\s*\{ label: "Extensión de taxes", href: "\/taxes\/extension", description: "Evita la multa por declarar tarde" \}/);
    expect(src).toMatch(/href: "\/en\/taxes\/all-states"[^\n]*\n\s*\{ label: "Tax extension", href: "\/en\/taxes\/tax-extension", description: "Avoid the late-filing penalty" \}/);
  });
  it('no promete evitar toda multa (la extensión no cubre el pago tardío)', () => {
    expect(src).not.toContain('"Para evitar multa"');
  });
});

describe('Navbar — menú mobile estilo Auna (2026-11-30)', () => {
  const mobile = src.slice(src.indexOf('<!-- Menú mobile'), src.indexOf('</nav>'));
  const script = src.slice(src.lastIndexOf('<script>'));

  it('el panel es fijo bajo el header y tiene scroll propio', () => {
    expect(src).toMatch(/id="mobile-menu"[^>]*class="[^"]*fixed[^"]*overflow-y-auto/);
    expect(mobile).toContain('top-(--mobile-menu-top)');
  });
  it('acordeón exclusivo por nivel con <details name>', () => {
    expect(mobile).toContain('name="mobile-cat"');
    expect(mobile).toMatch(/name=\{`mobile-sub-\$\{/);
  });
  it('cada servicio muestra título y descripción', () => {
    expect(mobile).toContain('{subItem.description}');
  });
  it('filas táctiles ≥44px y textos con tokens fluidos (pedido 2026-11-30: más compacto)', () => {
    expect(mobile).not.toMatch(/<summary[^>]*min-h-(?!11)/);
    expect(mobile).toMatch(/<summary[^>]*min-h-11[^>]*py-fluid-sm[^>]*text-fluid-sm/);
    expect(mobile).toMatch(/<summary[^>]*min-h-11[^>]*py-fluid-xs[^>]*text-fluid-card/);
    expect(mobile).toContain('text-fluid-caption');
    expect(mobile).not.toMatch(/text-(xs|sm|base|lg)\b|text-\[/);
  });
  it('bloquea el scroll de la página y se cierra con Esc, enlace o al pasar a desktop', () => {
    expect(script).toContain('document.documentElement.classList.toggle("overflow-hidden"');
    expect(script).toContain('"Escape"');
    expect(script).toContain('matchMedia("(min-width: 990px)")');
    expect(script).toContain('--mobile-menu-top');
  });
});

describe('Navbar — textos corregidos antes de publicar (2026-12-15)', () => {
  it('DACA sin prometer el resultado, traducciones sin "oficiales" y testamentos solo firma (ES y EN)', () => {
    for (const k of ['Ven 5 meses antes para renovar a tiempo', 'Come 5 months early to renew on time',
      'Traducción completa al inglés con la certificación de quien traduce', "Complete English translation with the translator's certification",
      'Firma ante notary public de tu testamento ya redactado', 'Notarization of your already drafted will']) expect(src).toContain(k);
    expect(src).not.toMatch(/Renovamos tu permiso DACA|We renew your DACA|Traducciones oficiales|Official translations|Redacción y firma de testamentos|Drafting and notarization/);
  });
});
