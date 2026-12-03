# Copy de Inmigración, lote A: pilar y 5 hijas (2026-12-03)

Borrador para revisión. Cubre 6 páginas, ES y EN: el pilar y las hijas `peticiones-familiares`, `ciudadania-americana`, `renovacion-daca`, `residencia-permanente` y `renovacion-residencia`. Los otros dos lotes (resto de hijas) los escriben otros redactores. Fuente: `2026-12-03-inmigracion-mapa.md` (H1, title, meta, estructura, reglas) y `docs/superpowers/plans/2026-12-03-inmigracion-dudas.md` (se citan como "duda C3" o "duda E5"; las nuevas de este archivo son A1, A2…). Cada bloque ```ts va completo en `src/data/inmigracion/<slug-es>.ts` (el pilar en `index.ts`).

## 1. Estrategia

**Qué somos aquí:** preparadores de formularios, no asesores. Todo el copy dice "te ayudamos a llenar el formulario X con tus datos"; el cliente decide cada respuesta, revisa y firma, y presenta él. Nada de "calificas", "evaluamos tu caso", "te representamos", "hablamos con USCIS por ti", "te acompañamos", "garantizamos" ni "arreglar papeles" como promesa. Sin precios, sin tarifas de USCIS, sin tiempos de procesamiento, sin fechas de leyes ni fallos.

**Una búsqueda = una página.** Cada hija ataca su formulario (I-130, N-400, DACA, I-485, I-90). Lo que pertenece a otra página va en una línea con enlace: I-864, traducciones, Social Security, ciudadanía, permiso de trabajo.

**Cuándo hablar con un abogado:** cada página lleva la fórmula del mapa §0 regla 4 en la FAQ "¿Necesito un abogado?" y, donde pesa más, en "Quién puede usar este servicio". Sin enlace externo: `justice.gov/eoir` va como texto (duda E4).

**Datos volátiles (reglas 5 y 7 del mapa):**
- DACA: sin cifras de plazo ("USCIS recomienda enviar con varios meses de anticipación, revisa la ventana vigente"), sin solicitudes iniciales, sin litigios (duda E5, supuesto seguro).
- I-90: se publica solo el plazo oficial de 6 meses y la línea del I-751 (90 días); nada de extensiones de validez de la tarjeta (duda E7, supuesto seguro).
- Permiso de trabajo de DACA: "no cuentes con una extensión, presenta cuanto antes" sin fechas ni días (duda E6, supuesto seguro).

**Imágenes (solo rutas existentes, ninguna nueva).** Con solo dos imágenes de megamenú de Inmigración, el reparto es: hero = `megamenu/inmigracion-tramites` (el pilar y las 5 hijas, bloque "Trámites Migratorios"); features = `office/asesora-oficina`; FAQ = `faq/preguntas-frecuentes-las-vegas`; las 3 tarjetas, siempre en este orden, = `megamenu/inmigracion-documentos`, `office/fachada-las-vegas`, `cta/contacta-datamultiservices`. Dentro de una página no se repite ninguna (6 imágenes distintas). Entre páginas sí se repiten; lo resuelven los heroes propios de la duda E15. Alts verdaderos de cada imagen en `src/data/inmigracion/*.ts` (los de `megamenu/` salen de mapa §6; los demás, de `2026-12-03-notary-a.md`). Sin `banners/` con personas IA.

**Estructura de cada hija** (mismas cantidades que las hijas de Notary): 6 grupos (`incluye`, `documentos`, `quien`, dos propios de la página, `no-hacemos`), 4 pasos, 3 tarjetas relacionadas, 5 FAQ, 6 bloques de features. El grupo `no-hacemos` lleva las 4 filas fijas del mapa §4 literales + 1 propia. Intro del grupo: "Preferimos que lo sepas desde el inicio." (EN: "We would rather you know from the start.").

**Pilar:** `layout="pillar"`, `servicios-tramites` (8) y `servicios-documentos` (7) alimentan el `itemList`; labels y hrefs exactos de `Navbar.astro` (ES líneas 143-172, EN 356-385). Las descripciones de cada ítem son las corregidas de la duda E1, no las del menú actual. 3 pasos, 3 tarjetas, 6 FAQ.

## 2. Metadatos

Largos contados con script (title ≤60, meta ≤160). Coinciden con el mapa §7.

| URL | Title (largo) | Meta description (largo) | H1 |
|---|---|---|---|
| `/inmigracion/` | `Trámites de Inmigración en Español \| Las Vegas` (46) | Te ayudamos a llenar formularios de inmigración en español en Las Vegas: familia, residencia, ciudadanía, DACA y más. Por orden de llegada. No somos abogados. (158) | Trámites de Inmigración en Español en Las Vegas |
| `/en/immigration/` | `Immigration Form Preparation in Las Vegas \| Bilingual` (53) | Immigration form preparation in Las Vegas: family petitions, green card, citizenship, DACA and more. Walk in, no appointment needed. We are not attorneys. (154) | Immigration Form Preparation in Las Vegas |
| `/inmigracion/peticiones-familiares` | `Petición Familiar I-130 en Español \| Las Vegas` (46) | Te ayudamos a llenar el formulario I-130 de petición familiar con tus datos, en español, en Las Vegas. No somos abogados ni damos asesoría legal. (145) | Petición Familiar (I-130) en Las Vegas |
| `/en/immigration/family-petitions` | `Family Petition I-130 Form Help \| Las Vegas` (43) | We help you fill out Form I-130 for a family petition with the details you give us, in Las Vegas. Not attorneys: no legal advice. (129) | Family Petition (I-130) Form Help in Las Vegas |
| `/inmigracion/ciudadania-americana` | `Ciudadanía Americana N-400 \| Las Vegas` (38) | Te ayudamos a llenar el formulario N-400 de ciudadanía americana con tus datos, en español, en Las Vegas. No somos abogados ni damos asesoría legal. (148) | Solicitud de Ciudadanía Americana (N-400) en Las Vegas |
| `/en/immigration/us-citizenship` | `U.S. Citizenship N-400 Form Help \| Las Vegas` (44) | We help you fill out Form N-400 for U.S. citizenship with the details you give us, in Las Vegas. We are not attorneys and give no legal advice. (143) | U.S. Citizenship (N-400) Form Help in Las Vegas |
| `/inmigracion/renovacion-daca` | `Renovación de DACA en Español \| Las Vegas` (41) | Te ayudamos a llenar tu renovación de DACA con tus datos, en español, en Las Vegas. USCIS decide cada caso. No somos abogados ni damos asesoría legal. (150) | Renovación de DACA en Las Vegas |
| `/en/immigration/daca-renewal` | `DACA Renewal Form Help \| Las Vegas` (34) | We help you fill out your DACA renewal forms with the details you give us, in Las Vegas. USCIS decides each case. We are not attorneys. (135) | DACA Renewal Form Help in Las Vegas |
| `/inmigracion/residencia-permanente` | `Solicitud de Green Card en Español \| Las Vegas` (46) | Te ayudamos a llenar los formularios de tu solicitud de residencia permanente (green card) con tus datos, en español, en Las Vegas. No somos abogados. (150) | Solicitud de Residencia Permanente (Green Card) en Las Vegas |
| `/en/immigration/permanent-residency` | `Green Card Application Form Help \| Las Vegas` (44) | We help you fill out your green card (permanent residency) application forms with the details you give us, in Las Vegas. We are not attorneys. (142) | Green Card Application Form Help in Las Vegas |
| `/inmigracion/renovacion-residencia` | `Renovar Green Card I-90 en Español \| Las Vegas` (46) | Te ayudamos a llenar el formulario I-90 para renovar o reemplazar tu green card de 10 años, en español, en Las Vegas. No somos abogados. (136) | Renovación de Residencia Permanente (I-90) en Las Vegas |
| `/en/immigration/residency-renewal` | `Green Card Renewal I-90 Form Help \| Las Vegas` (45) | We help you fill out Form I-90 to renew or replace a 10-year green card, in Las Vegas. USCIS decides each case. We are not attorneys. (133) | Green Card Renewal (I-90) Form Help in Las Vegas |

## 3. Contenido (`ServicePageContent`)

Cada bloque es un archivo completo. Las 5 hijas reusan los mismos imports de imágenes (6 cada una, todas distintas dentro de la página).

## 3.1 Pilar `/inmigracion/` ↔ `/en/immigration/` (`src/data/inmigracion/index.ts`)

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgCta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: 'Trámites de Inmigración en Español | Las Vegas',
  description: 'Te ayudamos a llenar formularios de inmigración en español en Las Vegas: familia, residencia, ciudadanía, DACA y más. Por orden de llegada. No somos abogados.',
  breadcrumbLabel: 'Trámites de Inmigración en Español en Las Vegas',
  service: { name: 'Formularios de inmigración', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Inmigración',
    heading: 'Trámites de Inmigración en Español',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: ['Aquí te ayudamos a llenar formularios de inmigración en español. Tú nos das la información, decides cada respuesta, revisas y firmas. Nosotros llenamos el formulario y revisamos que no falte ningún campo ni documento de la lista oficial.', 'No somos abogados ni damos asesoría legal: no decidimos qué trámite te toca ni representamos a nadie ante USCIS. Te atendemos por orden de llegada, sin cita.'],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué llenar tu formulario con',
    headingAccent: 'nosotros',
    intro: 'Un formulario de inmigración tiene muchos campos y cualquier error pesa. Aquí lo llenamos contigo, en español, y te decimos desde el inicio qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada campo del formulario y cada documento, sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Llenamos con la información que tú nos das. Tú decides qué se escribe y revisas todo antes de firmar.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y la lista oficial de documentos contigo antes de que firmes.' },
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación y tus documentos. Te decimos cómo llegar.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que necesitas',
    headingAccent: 'saber antes de venir',
    groups: [
      {
        id: 'servicios-tramites',
        nav: 'Trámites Migratorios',
        title: 'Trámites Migratorios',
        intro: 'Elige el trámite que ya decidiste hacer. Si no estás seguro de cuál te corresponde, no adivines: habla antes con un abogado de inmigración o un representante acreditado.',
        items: [
          { text: 'Peticiones familiares', href: '/inmigracion/peticiones-familiares', description: 'Formulario I-130 de petición familiar' },
          { text: 'Ciudadanía americana', href: '/inmigracion/ciudadania-americana', description: 'Formulario N-400 de ciudadanía' },
          { text: 'Renovación de DACA', href: '/inmigracion/renovacion-daca', description: 'Te ayudamos a llenar tu renovación de DACA' },
          { text: 'Solicitud de residencia permanente', href: '/inmigracion/residencia-permanente', description: 'Formulario I-485 de residencia permanente (green card)' },
          { text: 'Renovación de residencia permanente', href: '/inmigracion/renovacion-residencia', description: 'Formulario I-90 para renovar o reemplazar tu tarjeta de 10 años' },
          { text: 'Solicitud de permiso de trabajo', href: '/inmigracion/permiso-trabajo', description: 'Formulario I-765 de permiso de trabajo (EAD)' },
          { text: 'Renovación de permiso de trabajo', href: '/inmigracion/renovacion-permiso-trabajo', description: 'Formulario I-765 para renovar tu permiso de trabajo' },
          { text: 'Solicitud de asilo', href: '/inmigracion/asilo', description: 'Formulario I-589 de asilo' },
        ],
      },
      {
        id: 'servicios-documentos',
        nav: 'Documentos y Apoyo Migratorio',
        title: 'Documentos y Apoyo Migratorio',
        items: [
          { text: 'Pasaporte americano', href: '/inmigracion/pasaporte-americano', description: 'Formularios DS-11 y DS-82 de pasaporte americano' },
          { text: 'Pasaporte para otros países', href: '/inmigracion/pasaporte-otros-paises', description: 'Formularios y requisitos del pasaporte de tu país, que emite tu consulado' },
          { text: 'Tarjeta de Social Security', href: '/inmigracion/tarjeta-social-security', description: 'Formulario SS-5: primera vez, duplicado o cambio de nombre' },
          { text: 'Affidavit of Support (I-864)', href: '/inmigracion/affidavit-of-support', description: 'Formularios I-864 y I-864A de patrocinio económico' },
          { text: 'Cartas de buena moral', href: '/inmigracion/cartas-buena-moral', description: 'Formato y revisión de tu carta de buena moral' },
          { text: 'Traducciones certificadas', href: '/inmigracion/traducciones-certificadas', description: 'Traducciones con la certificación del traductor' },
          { text: 'Otros formularios migratorios', href: '/inmigracion/formularios-inmigracion', description: 'Ayuda con formularios de USCIS que no tienen página propia' },
        ],
      },
      {
        id: 'caso',
        nav: '¿Cuál es tu caso?',
        title: '¿Cuál es tu caso?',
        intro: 'Según el trámite que ya decidiste hacer, empieza por aquí:',
        items: [
          { text: 'Mi permiso de trabajo está por vencer', href: '/inmigracion/renovacion-permiso-trabajo', description: 'Renovación de permiso de trabajo.' },
          { text: 'Mi green card está por vencer', href: '/inmigracion/renovacion-residencia', description: 'Renovación de residencia permanente.' },
          { text: 'Mi DACA está por vencer', href: '/inmigracion/renovacion-daca', description: 'Renovación de DACA.' },
          { text: 'Ya voy a presentar una petición por un familiar', href: '/inmigracion/peticiones-familiares', description: 'Petición familiar (I-130).' },
          { text: 'Me pidieron un I-864', href: '/inmigracion/affidavit-of-support', description: 'Affidavit of Support.' },
          { text: 'Necesito traducir mi acta de nacimiento para USCIS', href: '/inmigracion/traducciones-certificadas', description: 'Traducciones con la certificación del traductor.' },
          { text: 'Voy a sacar mi pasaporte americano', href: '/inmigracion/pasaporte-americano', description: 'Formularios DS-11 y DS-82.' },
          { text: 'No sé qué trámite necesito', description: 'No lo decidimos nosotros. Habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu primera visita',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir.',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'Los documentos migratorios que ya tienes: green card, permiso de trabajo, recibos de USCIS, pasaporte' },
          { text: 'El formulario o la carta que USCIS te envió, si es el caso' },
          { text: 'Los datos que mencionan los formularios: familiares, direcciones, historial de viajes y de empleo' },
          { text: 'Los documentos que estén en otro idioma. USCIS pide su traducción al inglés' },
        ],
      },
      {
        id: 'quien',
        nav: 'Quién puede usar este servicio',
        title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que ya saben qué trámite necesitan y quieren ayuda para llenar el formulario' },
          { text: 'Quienes ya tienen sus documentos, o saben cuáles les piden' },
          { text: 'Quienes prefieren llenar sus formularios en español, con ayuda' },
          { text: 'Quienes entienden que las respuestas son suyas y firman por voluntad propia' },
          { text: 'Si no sabes qué trámite te corresponde, habla antes con un abogado de inmigración o un representante acreditado' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: 'Lo que no hacemos',
        title: 'Lo que no hacemos',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: ['No somos abogados ni damos asesoría legal.', 'No decidimos qué trámite o formulario te corresponde ni si calificas.', 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.', 'No prometemos resultados, tiempos ni que te aprueben el trámite.', 'No arreglamos situaciones migratorias: llenamos formularios con la información que tú nos das.'],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada, sin cita. Trae tu identificación y los documentos que pide el formulario.' },
      { title: 'Llenamos el formulario con tus datos', body: 'Con la información que tú nos das, llenamos el formulario y revisamos que no falte nada.' },
      { title: 'Revisas, firmas y presentas tú', body: 'Lees todo con calma, decides cada respuesta y firmas. Tú presentas el formulario, según las instrucciones de USCIS.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Lo que más nos piden',
    heading: 'Los trámites que',
    headingAccent: 'más nos piden',
    cards: [
      {
        title: 'Petición familiar (I-130)',
        body: 'Te ayudamos a llenar el formulario con el que un familiar presenta su petición.',
        href: '/inmigracion/peticiones-familiares',
        image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
      },
      {
        title: 'Solicitud de residencia permanente',
        body: 'Te ayudamos a llenar el I-485 con tus datos.',
        href: '/inmigracion/residencia-permanente',
        image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" },
      },
      {
        title: 'Solicitud de ciudadanía americana',
        body: 'Te ayudamos a llenar el N-400 con tus datos.',
        href: '/inmigracion/ciudadania-americana',
        image: { src: imgCta, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" },
      },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      {
        q: '¿Pueden arreglarme los papeles?',
        a: 'No arreglamos situaciones migratorias ni decidimos qué trámite te corresponde: eso lo hace un abogado de inmigración o un representante acreditado por el Departamento de Justicia. Nosotros llenamos formularios con la información que tú nos das.',
      },
      {
        q: '¿Son abogados? ¿Cuándo necesito uno?',
        a: 'No somos abogados ni damos asesoría legal. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).',
      },
      {
        q: '¿Cómo sé qué formulario me toca?',
        a: 'No lo decidimos nosotros. Lo define tu trámite, la carta o el recibo que te mandó USCIS, o un abogado de inmigración o un representante acreditado. Cuando ya sabes cuál es, venimos a llenarlo contigo.',
      },
      {
        q: '¿Cómo me cuido del fraude en inmigración?',
        a: 'Desconfía de quien promete resolver tu caso, asegura que te aprueben o te cobra por "arreglar" tus papeles. En Estados Unidos, un Notary Public no es abogado y no puede aconsejarte sobre tu caso migratorio, aunque en otros países esa persona sí lo sea. Solo los abogados y los representantes acreditados pueden asesorarte o representarte. Aquí solo llenamos formularios con tu información.',
      },
      {
        q: '¿Hablan con USCIS por mí?',
        a: 'No. No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte. Tú recibes tus avisos, los lees y decides. Si necesitas que alguien te represente, busca a un abogado de inmigración o a un representante acreditado.',
      },
      { q: '¿Necesito cita?', a: 'No. Te atendemos por orden de llegada. Trae tu identificación y los documentos que tengas. Si es urgente, llámanos antes de venir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Immigration Form Preparation in Las Vegas | Bilingual',
  description: 'Immigration form preparation in Las Vegas: family petitions, green card, citizenship, DACA and more. Walk in, no appointment needed. We are not attorneys.',
  breadcrumbLabel: 'Immigration Form Preparation in Las Vegas',
  service: { name: 'Immigration forms', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Immigration',
    heading: 'Immigration Form Preparation',
    headingAccent: 'in Las Vegas',
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' },
    paragraphs: ['We help you fill out immigration forms with the information you give us. You decide every answer, review and sign. We fill out the form and check that no field or document on the official list is missing. Service in English and Spanish.', 'We are not attorneys and do not give legal advice: we do not decide which process applies to you, and we do not represent anyone before USCIS. We see you first come, first served, with no appointment.'],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why fill out your form with',
    headingAccent: 'us',
    intro: 'An immigration form has many fields, and any mistake matters. Here we fill it out with you, in English or Spanish, and tell you from the start what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain each field of the form and each document, without jargon.' },
      { icon: 'support', title: 'You decide every answer', body: 'We fill out the form with the information you give us. You decide what is written and review everything before signing.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the fields and the official document list with you before you sign.' },
      { icon: 'price', title: 'Clear price before we start', body: 'We tell you the cost before we start.' },
      { icon: 'clock', title: 'No appointment needed', body: 'We see you first come, first served. If it is urgent, call us before you come.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come with your ID and your documents. We tell you how to get here.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything you need',
    headingAccent: 'to know before you come',
    groups: [
      {
        id: 'servicios-tramites',
        nav: 'Immigration Procedures',
        title: 'Immigration Procedures',
        intro: 'Choose the process you have already decided to do. If you are not sure which one applies to you, do not guess: speak first with an immigration attorney or an accredited representative.',
        items: [
          { text: 'Family petitions', href: '/en/immigration/family-petitions', description: 'Form I-130 for a family petition' },
          { text: 'U.S. citizenship', href: '/en/immigration/us-citizenship', description: 'Form N-400 for citizenship' },
          { text: 'DACA renewal', href: '/en/immigration/daca-renewal', description: 'We help you fill out your DACA renewal' },
          { text: 'Permanent residency', href: '/en/immigration/permanent-residency', description: 'Form I-485 for permanent residency (green card)' },
          { text: 'Residency renewal', href: '/en/immigration/residency-renewal', description: 'Form I-90 to renew or replace your 10-year card' },
          { text: 'Work permit application', href: '/en/immigration/work-permit', description: 'Form I-765 for a work permit (EAD)' },
          { text: 'Work permit renewal', href: '/en/immigration/work-permit-renewal', description: 'Form I-765 to renew your work permit' },
          { text: 'Asylum application', href: '/en/immigration/asylum', description: 'Form I-589 for asylum' },
        ],
      },
      {
        id: 'servicios-documentos',
        nav: 'Documents & Immigration Support',
        title: 'Documents & Immigration Support',
        items: [
          { text: 'U.S. passport', href: '/en/immigration/us-passport', description: 'Forms DS-11 and DS-82 for a U.S. passport' },
          { text: 'Foreign passport', href: '/en/immigration/foreign-passport', description: 'Forms and requirements for your home country passport, issued by your consulate' },
          { text: 'Social Security card', href: '/en/immigration/social-security-card', description: 'Form SS-5: first card, replacement or name change' },
          { text: 'Affidavit of Support (I-864)', href: '/en/immigration/affidavit-of-support', description: 'Forms I-864 and I-864A for financial sponsorship' },
          { text: 'Good moral character letters', href: '/en/immigration/good-moral-letter', description: 'A format and a review of your good moral character letter' },
          { text: 'Certified translations', href: '/en/immigration/certified-translations', description: "Translations with the translator's certification" },
          { text: 'Other immigration forms', href: '/en/immigration/immigration-forms', description: 'Help with USCIS forms that do not have their own page' },
        ],
      },
      {
        id: 'caso',
        nav: 'What is your situation?',
        title: 'What is your situation?',
        intro: 'Depending on the process you have already decided to do, start here:',
        items: [
          { text: 'My work permit is about to expire', href: '/en/immigration/work-permit-renewal', description: 'Work permit renewal.' },
          { text: 'My green card is about to expire', href: '/en/immigration/residency-renewal', description: 'Residency renewal.' },
          { text: 'My DACA is about to expire', href: '/en/immigration/daca-renewal', description: 'DACA renewal.' },
          { text: 'I am about to file a petition for a relative', href: '/en/immigration/family-petitions', description: 'Family petition (I-130).' },
          { text: 'I was asked for an I-864', href: '/en/immigration/affidavit-of-support', description: 'Affidavit of Support.' },
          { text: 'I need to translate my birth certificate for USCIS', href: '/en/immigration/certified-translations', description: "Translations with the translator's certification." },
          { text: 'I am going to get my U.S. passport', href: '/en/immigration/us-passport', description: 'Forms DS-11 and DS-82.' },
          { text: 'I do not know which process I need', description: 'We do not decide that. Speak first with an immigration attorney or a representative accredited by the Department of Justice.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your first visit',
        intro: 'If you are missing something on this list, call us before you come.',
        items: [
          { text: 'A valid photo ID' },
          { text: 'The immigration documents you already have: green card, work permit, USCIS receipts, passport' },
          { text: 'The form or the letter USCIS sent you, if that applies' },
          { text: 'The details the forms mention: relatives, addresses, travel and employment history' },
          { text: 'Any document in another language. USCIS asks for an English translation' },
        ],
      },
      {
        id: 'quien',
        nav: 'Who can use this service',
        title: 'Who can use this service',
        items: [
          { text: 'People who already know which process they need and want help filling out the form' },
          { text: 'People who already have their documents, or know which ones they are asked for' },
          { text: 'People who prefer to fill out their forms with help, in English or Spanish' },
          { text: 'People who understand that the answers are their own and who sign voluntarily' },
          { text: 'If you do not know which process applies to you, speak first with an immigration attorney or an accredited representative' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: "What we don't do",
        title: "What we don't do",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: ['We are not attorneys and do not give legal advice.', 'We do not decide which process or form is right for you, or whether you qualify.', 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.', 'We do not promise results, timelines or that your application will be approved.', 'We do not fix immigration situations: we fill out forms with the information you give us.'],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Arrive with your documents', body: 'No appointment needed: we see you first come, first served. Bring your ID and the documents the form asks for.' },
      { title: 'We fill out the form with your details', body: 'With the information you give us, we fill out the form and check that nothing is missing.' },
      { title: 'You review, sign and file it yourself', body: 'You read everything calmly, decide every answer and sign. You file the form yourself, following the USCIS instructions.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Most requested',
    heading: 'The services',
    headingAccent: 'we get asked for most',
    cards: [
      {
        title: 'Family petition (I-130)',
        body: 'We help you fill out the form a relative files to submit their petition.',
        href: '/en/immigration/family-petitions',
        image: { src: imgDocumentos, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
      },
      {
        title: 'Permanent residency application',
        body: 'We help you fill out the I-485 with your details.',
        href: '/en/immigration/permanent-residency',
        image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the sign for taxes and notary public services on the glass" },
      },
      {
        title: 'U.S. citizenship application',
        body: 'We help you fill out the N-400 with your details.',
        href: '/en/immigration/us-citizenship',
        image: { src: imgCta, alt: "Data's & Multiservices advisor in a gray suit sitting at his desk in the office" },
      },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      {
        q: 'Can you fix my immigration papers?',
        a: 'We do not fix immigration situations or decide which process applies to you: an immigration attorney or a representative accredited by the Department of Justice does that. We fill out forms with the information you give us.',
      },
      {
        q: 'Are you attorneys? When do I need one?',
        a: 'We are not attorneys and do not give legal advice. If you are not sure which process applies to you, or if you have a criminal record, a removal order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir).',
      },
      {
        q: 'How do I know which form I need?',
        a: 'We do not decide that. It is set by your process, the letter or receipt USCIS sent you, or an immigration attorney or an accredited representative. Once you know which one it is, we fill it out with you.',
      },
      {
        q: 'How do I protect myself from immigration fraud?',
        a: 'Be wary of anyone who promises to solve your case, assures you of an approval or charges you to "fix" your papers. In the United States, a notary public is not an attorney and cannot advise you on your immigration case, even though in other countries that person may be one. Only attorneys and accredited representatives can advise or represent you. Here we only fill out forms with your information.',
      },
      {
        q: 'Do you speak with USCIS for me?',
        a: 'No. We do not speak with USCIS for you or represent you before USCIS, a consulate or a court. You receive your notices, read them and decide. If you need someone to represent you, look for an immigration attorney or an accredited representative.',
      },
      { q: 'Do I need an appointment?', a: 'No. We see you first come, first served. Bring your ID and the documents you have. If it is urgent, call us before you come.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

## 3.2 `/inmigracion/peticiones-familiares` ↔ `/en/immigration/family-petitions` (`src/data/inmigracion/peticiones-familiares.ts`)

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgCta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: 'Petición Familiar I-130 en Español | Las Vegas',
  description: 'Te ayudamos a llenar el formulario I-130 de petición familiar con tus datos, en español, en Las Vegas. No somos abogados ni damos asesoría legal.',
  breadcrumbLabel: 'Petición Familiar (I-130) en Las Vegas',
  service: { name: 'Petición familiar (I-130)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Inmigración',
    heading: 'Petición Familiar (I-130)',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: ['El I-130 es el formulario que usa USCIS para que quien lo presenta demuestre su parentesco con un familiar que quiere inmigrar. Si ya decidiste presentarlo, te ayudamos a llenarlo con la información que tú nos das, en español.', 'Tú decides cada respuesta, revisas todo y lo firmas. No somos abogados: no te decimos quién puede pedir a quién ni qué categoría te corresponde.'],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué llenar tu formulario con',
    headingAccent: 'nosotros',
    intro: 'Un formulario de inmigración tiene muchos campos y cualquier error pesa. Aquí lo llenamos contigo, en español, y te decimos desde el inicio qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada campo del formulario y cada documento, sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Llenamos con la información que tú nos das. Tú decides qué se escribe y revisas todo antes de firmar.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y la lista oficial de documentos contigo, para que no quede nada vacío.' },
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación y tus documentos. Te decimos cómo llegar.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que necesitas',
    headingAccent: 'saber antes de venir',
    groups: [
      {
        id: 'incluye',
        nav: 'Qué incluye',
        title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a llenar el formulario I-130 con tus datos y los de tu familiar' },
          { text: 'Los formularios que acompañan al I-130 según sus propias instrucciones, como el I-130A para un cónyuge. Las instrucciones de USCIS dicen cuáles aplican' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta y firmas tu formulario' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué necesitas traer',
        intro: 'La lista oficial está en las instrucciones del I-130. En general:',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'La prueba de tu estatus como peticionario. Las instrucciones del I-130 dicen cuál pide USCIS' },
          { text: 'El acta de nacimiento o de matrimonio que muestre el parentesco con tu familiar' },
          { text: 'Los datos de tu familiar: nombre completo, fecha y lugar de nacimiento y direcciones' },
          { text: 'Traducción de tus documentos para USCIS', href: '/inmigracion/traducciones-certificadas', description: 'USCIS pide la traducción completa al inglés de los documentos que estén en otro idioma.' },
        ],
      },
      {
        id: 'quien',
        nav: 'Quién puede usar este servicio',
        title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que ya decidieron presentar una petición por un familiar' },
          { text: 'Quienes ya saben qué formulario van a presentar' },
          { text: 'Quienes prefieren llenar el formulario en español, con ayuda' },
          { text: 'Si no estás seguro de a quién puedes pedir o con qué categoría, habla antes con un abogado de inmigración o un representante acreditado' },
        ],
      },
      {
        id: 'formularios',
        nav: 'Formularios que acompañan',
        title: 'El I-130 y los formularios que lo acompañan',
        intro: 'Cada petición pide documentos distintos según el parentesco. Esto es lo que dice USCIS:',
        items: [
          { text: 'Cada familiar que se pide lleva su propio I-130, según las instrucciones de USCIS' },
          { text: 'Para un cónyuge, las instrucciones piden además el I-130A' },
          { text: 'La lista de pruebas que pide USCIS está en las instrucciones del formulario' },
          { text: 'Las tarifas del gobierno están en uscis.gov' },
        ],
      },
      {
        id: 'despues',
        nav: 'Después de presentarlo',
        title: 'Después de presentar tu petición',
        items: [
          { text: 'USCIS te manda avisos por correo. Léelos con atención y respóndelos dentro del plazo que indiquen' },
          { text: 'USCIS decide los tiempos de cada petición. Revisa tu estado en uscis.gov' },
          { text: 'Si USCIS te pide más información, habla con un abogado de inmigración o un representante acreditado antes de contestar' },
          { text: 'Solicitud de residencia permanente', href: '/inmigracion/residencia-permanente', description: 'La solicitud de residencia de tu familiar es otro trámite, con su propia página.' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: ['No somos abogados ni damos asesoría legal.', 'No decidimos qué trámite o formulario te corresponde ni si calificas.', 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.', 'No prometemos resultados, tiempos ni que te aprueben el trámite.', 'No decidimos si puedes pedir a tu familiar ni cuál categoría te corresponde.'],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada, sin cita. Trae tu identificación y los documentos que pide el formulario.' },
      {
        title: 'Llenamos el formulario con tus datos',
        body: 'Llenamos el I-130 con la información que tú nos das, y los formularios que lo acompañan según las instrucciones. Si falta algo, te lo decimos.',
      },
      { title: 'Revisas cada respuesta', body: 'Lees todo con calma. Tú decides cada respuesta y corriges lo que haga falta. Nosotros no cambiamos tus datos.' },
      {
        title: 'Firmas y presentas tú',
        body: 'Firmas tu formulario y lo presentas tú, según las instrucciones de USCIS. Nosotros firmamos solo la sección de preparador, si el formulario la tiene.',
      },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      {
        title: 'Affidavit of Support (I-864)',
        body: 'Formulario de patrocinio económico que USCIS o el consulado pueden pedir.',
        href: '/inmigracion/affidavit-of-support',
        image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
      },
      {
        title: 'Solicitud de residencia permanente',
        body: 'Formulario I-485 de residencia, un trámite aparte de la petición.',
        href: '/inmigracion/residencia-permanente',
        image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" },
      },
      {
        title: 'Traducción de documentos para USCIS',
        body: 'Traducción completa al inglés de tus actas y otros documentos.',
        href: '/inmigracion/traducciones-certificadas',
        image: { src: imgCta, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" },
      },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      {
        q: '¿Qué es el I-130 y quién lo presenta?',
        a: 'Es el formulario con el que USCIS recibe una petición por un familiar. Lo presenta el ciudadano o el residente permanente que pide a su familiar. Para saber quién puede pedir a quién, lee las instrucciones del formulario en uscis.gov o consúltalo con un abogado de inmigración.',
      },
      {
        q: '¿Qué documentos suelen pedir?',
        a: 'La prueba de tu estatus, actas que muestren el parentesco y, si están en otro idioma, su traducción al inglés. La lista oficial está en las instrucciones del I-130. Trae lo que tengas y revisamos contigo qué falta.',
      },
      { q: '¿Pueden decirme cuánto tarda?', a: 'No. USCIS decide los tiempos y cambian. Revisa los tiempos vigentes en uscis.gov. No prometemos plazos.' },
      {
        q: '¿Pueden decirme si califico?',
        a: 'No. Decidir si calificas es asesoría legal y no la damos. USCIS publica los requisitos de cada trámite en uscis.gov: léelos o consúltalos con un abogado de inmigración o un representante acreditado. Nosotros llenamos el formulario con lo que tú nos dices.',
      },
      {
        q: '¿Necesito un abogado?',
        a: 'Eso depende de tu situación y no lo decidimos nosotros. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir). Nosotros solo llenamos el formulario con la información que tú nos das.',
      },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Family Petition I-130 Form Help | Las Vegas',
  description: 'We help you fill out Form I-130 for a family petition with the details you give us, in Las Vegas. Not attorneys: no legal advice.',
  breadcrumbLabel: 'Family Petition (I-130) Form Help in Las Vegas',
  service: { name: 'Family petition (I-130)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Immigration',
    heading: 'Family Petition (I-130)',
    headingAccent: 'Form Help in Las Vegas',
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' },
    paragraphs: ['Form I-130 is the form USCIS uses so the person filing it can show their family relationship to a relative who wants to immigrate. If you have already decided to file it, we help you fill it out with the information you give us. Service in English and Spanish.', 'You decide every answer, review everything and sign it. We are not attorneys: we do not tell you who can petition for whom or which category applies to you.'],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why fill out your form with',
    headingAccent: 'us',
    intro: 'An immigration form has many fields, and any mistake matters. Here we fill it out with you, in English or Spanish, and tell you from the start what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain each field of the form and each document, without jargon.' },
      { icon: 'support', title: 'You decide every answer', body: 'We fill out the form with the information you give us. You decide what is written and review everything before signing.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the fields and the official document list with you, so nothing is left blank.' },
      { icon: 'price', title: 'Clear price before we start', body: 'We tell you the cost before we start.' },
      { icon: 'clock', title: 'No appointment needed', body: 'We see you first come, first served. If it is urgent, call us before you come.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come with your ID and your documents. We tell you how to get here.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything you need',
    headingAccent: 'to know before you come',
    groups: [
      {
        id: 'incluye',
        nav: "What's included",
        title: "What's included in this service",
        items: [
          { text: "We help you fill out Form I-130 with your details and your relative's" },
          { text: 'The forms that go with the I-130 according to its own instructions, such as Form I-130A for a spouse. The USCIS instructions say which ones apply' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer and sign your form' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What you need to bring',
        intro: 'The official list is in the I-130 instructions. In general:',
        items: [
          { text: 'A valid photo ID' },
          { text: 'Proof of your status as the petitioner. The I-130 instructions say which proof USCIS asks for' },
          { text: 'The birth or marriage certificate that shows your relationship to your relative' },
          { text: "Your relative's details: full name, date and place of birth, and addresses" },
          { text: 'Translation of your documents for USCIS', href: '/en/immigration/certified-translations', description: 'USCIS asks for a complete English translation of any document in another language.' },
        ],
      },
      {
        id: 'quien',
        nav: 'Who can use this service',
        title: 'Who can use this service',
        items: [
          { text: 'People who have already decided to file a petition for a relative' },
          { text: 'People who already know which form they will file' },
          { text: 'People who prefer to fill out the form with help, in English or Spanish' },
          { text: 'If you are not sure whom you can petition for or under which category, speak first with an immigration attorney or an accredited representative' },
        ],
      },
      {
        id: 'formularios',
        nav: 'Accompanying forms',
        title: 'The I-130 and the forms that go with it',
        intro: 'Each petition asks for different documents depending on the relationship. This is what USCIS says:',
        items: [
          { text: 'Each relative you petition for gets their own I-130, according to the USCIS instructions' },
          { text: 'For a spouse, the instructions also ask for Form I-130A' },
          { text: 'The list of evidence USCIS asks for is in the form instructions' },
          { text: 'Government fees are listed at uscis.gov' },
        ],
      },
      {
        id: 'despues',
        nav: 'After you file',
        title: 'After you file your petition',
        items: [
          { text: 'USCIS sends you notices by mail. Read them carefully and answer them within the deadline they give' },
          { text: 'USCIS decides the processing time for each petition. Check your status at uscis.gov' },
          { text: 'If USCIS asks you for more information, speak with an immigration attorney or an accredited representative before you answer' },
          { text: 'Permanent residency application', href: '/en/immigration/permanent-residency', description: "Your relative's residency application is a separate process, with its own page." },
        ],
      },
      {
        id: 'no-hacemos',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: ['We are not attorneys and do not give legal advice.', 'We do not decide which process or form is right for you, or whether you qualify.', 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.', 'We do not promise results, timelines or that your application will be approved.', 'We do not decide whether you can petition for your relative or which category applies to you.'],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Arrive with your documents', body: 'No appointment needed: we see you first come, first served. Bring your ID and the documents the form asks for.' },
      {
        title: 'We fill out the form with your details',
        body: 'We fill out the I-130 with the information you give us, plus the forms that go with it according to the instructions. If something is missing, we tell you.',
      },
      { title: 'You review every answer', body: 'You read everything calmly. You decide every answer and fix whatever needs fixing. We do not change your information.' },
      { title: 'You sign and file it yourself', body: 'You sign your form and file it yourself, following the USCIS instructions. We sign only the preparer section, if the form has one.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      {
        title: 'Affidavit of Support (I-864)',
        body: 'The financial sponsorship form USCIS or the consulate may ask for.',
        href: '/en/immigration/affidavit-of-support',
        image: { src: imgDocumentos, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
      },
      {
        title: 'Permanent residency application',
        body: 'Form I-485 for residency, a separate process from the petition.',
        href: '/en/immigration/permanent-residency',
        image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the sign for taxes and notary public services on the glass" },
      },
      {
        title: 'Document translation for USCIS',
        body: 'Complete English translation of your records and other documents.',
        href: '/en/immigration/certified-translations',
        image: { src: imgCta, alt: "Data's & Multiservices advisor in a gray suit sitting at his desk in the office" },
      },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      {
        q: 'What is the I-130 and who files it?',
        a: 'It is the form USCIS uses to receive a petition for a relative. It is filed by the citizen or permanent resident who petitions for their relative. To know who can petition for whom, read the form instructions at uscis.gov or review it with an immigration attorney.',
      },
      {
        q: 'What documents are usually required?',
        a: 'Proof of your status, birth or marriage certificates that show the relationship and, if they are in another language, an English translation. The official list is in the I-130 instructions. Bring what you have and we go over what is missing.',
      },
      { q: 'Can you tell me how long it takes?', a: 'No. USCIS decides processing times and they change. Check the current times at uscis.gov. We do not promise timelines.' },
      {
        q: 'Can you tell me if I qualify?',
        a: 'No. Deciding whether you qualify is legal advice, and we do not give it. USCIS publishes the requirements for each process at uscis.gov: read them or review them with an immigration attorney or a DOJ-accredited representative. We fill out the form with what you tell us.',
      },
      {
        q: 'Do I need an attorney?',
        a: 'That depends on your situation, and it is not for us to decide. If you are not sure which process applies to you, or if you have a criminal record, a removal order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir). We only fill out the form with the information you give us.',
      },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

## 3.3 `/inmigracion/ciudadania-americana` ↔ `/en/immigration/us-citizenship` (`src/data/inmigracion/ciudadania-americana.ts`)

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgCta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: 'Ciudadanía Americana N-400 | Las Vegas',
  description: 'Te ayudamos a llenar el formulario N-400 de ciudadanía americana con tus datos, en español, en Las Vegas. No somos abogados ni damos asesoría legal.',
  breadcrumbLabel: 'Solicitud de Ciudadanía Americana (N-400) en Las Vegas',
  service: { name: 'Solicitud de ciudadanía americana (N-400)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Inmigración',
    heading: 'Solicitud de Ciudadanía Americana (N-400)',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: ['El N-400 es el formulario que usa USCIS para la naturalización, el trámite para hacerse ciudadano estadounidense. Si ya decidiste solicitarla, te ayudamos a llenarlo con tus datos, en español.', 'El N-400 pide historial de viajes, domicilios y empleos. Esa información la das tú y tú decides cada respuesta. No somos abogados: no te decimos si cumples los requisitos ni preparamos tu examen o tu entrevista.'],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué llenar tu formulario con',
    headingAccent: 'nosotros',
    intro: 'Un formulario de inmigración tiene muchos campos y cualquier error pesa. Aquí lo llenamos contigo, en español, y te decimos desde el inicio qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada campo del formulario y cada documento, sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Llenamos con la información que tú nos das. Tú decides qué se escribe y revisas todo antes de firmar.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos contigo cada sección del N-400 para que no queden campos vacíos.' },
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación y tus documentos. Te decimos cómo llegar.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que necesitas',
    headingAccent: 'saber antes de venir',
    groups: [
      {
        id: 'incluye',
        nav: 'Qué incluye',
        title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a llenar el formulario N-400 campo por campo con tus datos' },
          { text: 'Ordenamos contigo el historial de viajes, domicilios y empleos que tú nos das' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta y firmas tu formulario' },
          { text: 'Pasaporte americano', href: '/inmigracion/pasaporte-americano', description: 'Cuando ya seas ciudadano, aquí te ayudamos a llenar tu solicitud de pasaporte.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué necesitas traer',
        intro: 'La lista oficial está en las instrucciones del N-400. En general:',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'Tu green card y los documentos migratorios que ya tienes' },
          { text: 'Fechas y direcciones de tus domicilios, empleos y viajes fuera de EE. UU., como pide el formulario' },
          { text: 'Los documentos que indique USCIS para tu caso, según las instrucciones del N-400' },
          { text: 'Traducción de tus documentos para USCIS', href: '/inmigracion/traducciones-certificadas', description: 'USCIS pide la traducción completa al inglés de los documentos que estén en otro idioma.' },
        ],
      },
      {
        id: 'quien',
        nav: 'Quién puede usar este servicio',
        title: 'Quién puede usar este servicio',
        items: [
          { text: 'Residentes permanentes que ya decidieron solicitar la ciudadanía' },
          { text: 'Quienes ya leyeron los requisitos de USCIS y quieren ayuda para llenar el formulario' },
          { text: 'Quienes prefieren llenar el N-400 en español, con ayuda' },
          { text: 'Si no estás seguro de cumplir los requisitos, habla antes con un abogado de inmigración o un representante acreditado' },
        ],
      },
      {
        id: 'requisitos',
        nav: 'Requisitos',
        title: 'Los requisitos los publica USCIS',
        intro: 'No decidimos si los cumples. USCIS los publica en uscis.gov: léelos antes de venir.',
        items: [
          { text: 'Lee los requisitos de la naturalización en uscis.gov antes de presentar tu solicitud' },
          { text: 'Si tienes dudas sobre un requisito, consúltalas con un abogado de inmigración o un representante acreditado' },
          { text: 'Si tienes un arresto, una multa o una negativa anterior, habla con un abogado antes de presentar el formulario' },
          { text: 'Las tarifas del gobierno están en uscis.gov' },
        ],
      },
      {
        id: 'despues',
        nav: 'Después de enviarlo',
        title: 'Después de enviar tu N-400',
        items: [
          { text: 'USCIS te manda avisos y citas por correo. Léelos con atención' },
          { text: 'USCIS decide los tiempos. Revisa tu estado en uscis.gov' },
          { text: 'Estudiar para el examen y la entrevista es cosa tuya: USCIS publica material de estudio en su sitio' },
          { text: 'Cartas de buena moral', href: '/inmigracion/cartas-buena-moral', description: 'Formato y revisión de la carta. No decimos que sea necesaria para tu trámite.' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: ['No somos abogados ni damos asesoría legal.', 'No decidimos qué trámite o formulario te corresponde ni si calificas.', 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.', 'No prometemos resultados, tiempos ni que te aprueben el trámite.', 'No preparamos tu examen ni tu entrevista, ni decidimos si cumples los requisitos.'],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada, sin cita. Trae tu identificación y los documentos que pide el formulario.' },
      { title: 'Llenamos el N-400 con tus datos', body: 'Llenamos el N-400 sección por sección, con el historial y los datos que tú nos das.' },
      { title: 'Revisas cada respuesta', body: 'Lees todo con calma. Tú decides cada respuesta y corriges lo que haga falta. Nosotros no cambiamos tus datos.' },
      {
        title: 'Firmas y presentas tú',
        body: 'Firmas tu formulario y lo presentas tú, según las instrucciones de USCIS. Nosotros firmamos solo la sección de preparador, si el formulario la tiene.',
      },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      {
        title: 'Pasaporte americano',
        body: 'Formularios DS-11 y DS-82, para cuando ya seas ciudadano.',
        href: '/inmigracion/pasaporte-americano',
        image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
      },
      {
        title: 'Cartas de buena moral',
        body: 'Un formato y la revisión de la carta de quien te conoce.',
        href: '/inmigracion/cartas-buena-moral',
        image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" },
      },
      {
        title: 'Traducción de documentos para USCIS',
        body: 'Traducción completa al inglés de tus actas y otros documentos.',
        href: '/inmigracion/traducciones-certificadas',
        image: { src: imgCta, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" },
      },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      {
        q: '¿Qué trae el N-400?',
        a: 'Es la solicitud de naturalización de USCIS. Pide tus datos personales, domicilios, empleos, viajes fuera de EE. UU. y otras preguntas sobre tu historial. Las instrucciones oficiales están en uscis.gov.',
      },
      {
        q: '¿Qué pasa después de enviarlo?',
        a: 'USCIS te manda avisos y citas por correo. No hablamos con USCIS por ti: tú recibes y lees cada aviso. Si tienes dudas sobre uno, consúltalo con un abogado de inmigración o un representante acreditado.',
      },
      { q: '¿Preparan el examen o la entrevista?', a: 'No. No preparamos el examen cívico ni la entrevista, y no vamos contigo. USCIS publica material de estudio en su sitio.' },
      {
        q: '¿Pueden decirme si califico?',
        a: 'No. Decidir si calificas es asesoría legal y no la damos. USCIS publica los requisitos de cada trámite en uscis.gov: léelos o consúltalos con un abogado de inmigración o un representante acreditado. Nosotros llenamos el formulario con lo que tú nos dices.',
      },
      {
        q: '¿Necesito un abogado?',
        a: 'Eso depende de tu situación y no lo decidimos nosotros. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir). Nosotros solo llenamos el formulario con la información que tú nos das.',
      },
    ],
  },
};

const en: ServicePageContent = {
  title: 'U.S. Citizenship N-400 Form Help | Las Vegas',
  description: 'We help you fill out Form N-400 for U.S. citizenship with the details you give us, in Las Vegas. We are not attorneys and give no legal advice.',
  breadcrumbLabel: 'U.S. Citizenship (N-400) Form Help in Las Vegas',
  service: { name: 'U.S. citizenship application (N-400)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Immigration',
    heading: 'U.S. Citizenship (N-400)',
    headingAccent: 'Form Help in Las Vegas',
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' },
    paragraphs: ['Form N-400 is the form USCIS uses for naturalization, the process of becoming a U.S. citizen. If you have already decided to apply, we help you fill it out with your details. Service in English and Spanish.', 'The N-400 asks for your travel, address and employment history. You provide that information and you decide every answer. We are not attorneys: we do not tell you whether you meet the requirements, and we do not prepare you for the test or the interview.'],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why fill out your form with',
    headingAccent: 'us',
    intro: 'An immigration form has many fields, and any mistake matters. Here we fill it out with you, in English or Spanish, and tell you from the start what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain each field of the form and each document, without jargon.' },
      { icon: 'support', title: 'You decide every answer', body: 'We fill out the form with the information you give us. You decide what is written and review everything before signing.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over each section of the N-400 with you so no field is left blank.' },
      { icon: 'price', title: 'Clear price before we start', body: 'We tell you the cost before we start.' },
      { icon: 'clock', title: 'No appointment needed', body: 'We see you first come, first served. If it is urgent, call us before you come.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come with your ID and your documents. We tell you how to get here.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything you need',
    headingAccent: 'to know before you come',
    groups: [
      {
        id: 'incluye',
        nav: "What's included",
        title: "What's included in this service",
        items: [
          { text: 'We help you fill out Form N-400 field by field with your details' },
          { text: 'We organize with you the travel, address and employment history you give us' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer and sign your form' },
          { text: 'U.S. passport', href: '/en/immigration/us-passport', description: 'Once you are a citizen, we help you fill out your passport application here.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What you need to bring',
        intro: 'The official list is in the N-400 instructions. In general:',
        items: [
          { text: 'A valid photo ID' },
          { text: 'Your green card and the immigration documents you already have' },
          { text: 'Dates and addresses of your residences, jobs and trips outside the U.S., as the form asks' },
          { text: 'The documents USCIS lists for your situation, according to the N-400 instructions' },
          { text: 'Translation of your documents for USCIS', href: '/en/immigration/certified-translations', description: 'USCIS asks for a complete English translation of any document in another language.' },
        ],
      },
      {
        id: 'quien',
        nav: 'Who can use this service',
        title: 'Who can use this service',
        items: [
          { text: 'Permanent residents who have already decided to apply for citizenship' },
          { text: 'People who have already read the USCIS requirements and want help filling out the form' },
          { text: 'People who prefer to fill out the N-400 with help, in English or Spanish' },
          { text: 'If you are not sure you meet the requirements, speak first with an immigration attorney or an accredited representative' },
        ],
      },
      {
        id: 'requisitos',
        nav: 'Requirements',
        title: 'USCIS publishes the requirements',
        intro: 'We do not decide whether you meet them. USCIS publishes them at uscis.gov: read them before you come.',
        items: [
          { text: 'Read the naturalization requirements at uscis.gov before you file your application' },
          { text: 'If you have questions about a requirement, review them with an immigration attorney or an accredited representative' },
          { text: 'If you have an arrest, a fine or a prior denial, speak with an attorney before filing the form' },
          { text: 'Government fees are listed at uscis.gov' },
        ],
      },
      {
        id: 'despues',
        nav: 'After you file',
        title: 'After you file your N-400',
        items: [
          { text: 'USCIS sends you notices and appointments by mail. Read them carefully' },
          { text: 'USCIS decides the processing time. Check your status at uscis.gov' },
          { text: 'Studying for the test and the interview is up to you: USCIS publishes study materials on its website' },
          { text: 'Good moral character letters', href: '/en/immigration/good-moral-letter', description: 'A format and a review of the letter. We do not say it is required for your process.' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: ['We are not attorneys and do not give legal advice.', 'We do not decide which process or form is right for you, or whether you qualify.', 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.', 'We do not promise results, timelines or that your application will be approved.', 'We do not prepare you for the test or the interview, and we do not decide whether you meet the requirements.'],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Arrive with your documents', body: 'No appointment needed: we see you first come, first served. Bring your ID and the documents the form asks for.' },
      { title: 'We fill out the N-400 with your details', body: 'We fill out the N-400 section by section, with the history and details you give us.' },
      { title: 'You review every answer', body: 'You read everything calmly. You decide every answer and fix whatever needs fixing. We do not change your information.' },
      { title: 'You sign and file it yourself', body: 'You sign your form and file it yourself, following the USCIS instructions. We sign only the preparer section, if the form has one.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      {
        title: 'U.S. passport',
        body: 'Forms DS-11 and DS-82, for when you are already a citizen.',
        href: '/en/immigration/us-passport',
        image: { src: imgDocumentos, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
      },
      {
        title: 'Good moral character letters',
        body: 'A format and a review of the letter from someone who knows you.',
        href: '/en/immigration/good-moral-letter',
        image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the sign for taxes and notary public services on the glass" },
      },
      {
        title: 'Document translation for USCIS',
        body: 'Complete English translation of your records and other documents.',
        href: '/en/immigration/certified-translations',
        image: { src: imgCta, alt: "Data's & Multiservices advisor in a gray suit sitting at his desk in the office" },
      },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      {
        q: 'What does the N-400 include?',
        a: 'It is the USCIS naturalization application. It asks for your personal details, addresses, jobs, trips outside the U.S. and other questions about your history. The official instructions are at uscis.gov.',
      },
      {
        q: 'What happens after I file it?',
        a: 'USCIS sends you notices and appointments by mail. We do not speak with USCIS for you: you receive and read each notice. If you have questions about one, review it with an immigration attorney or an accredited representative.',
      },
      { q: 'Do you prepare the test or the interview?', a: 'No. We do not prepare the civics test or the interview, and we do not go with you. USCIS publishes study materials on its website.' },
      {
        q: 'Can you tell me if I qualify?',
        a: 'No. Deciding whether you qualify is legal advice, and we do not give it. USCIS publishes the requirements for each process at uscis.gov: read them or review them with an immigration attorney or a DOJ-accredited representative. We fill out the form with what you tell us.',
      },
      {
        q: 'Do I need an attorney?',
        a: 'That depends on your situation, and it is not for us to decide. If you are not sure which process applies to you, or if you have a criminal record, a removal order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir). We only fill out the form with the information you give us.',
      },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

## 3.4 `/inmigracion/renovacion-daca` ↔ `/en/immigration/daca-renewal` (`src/data/inmigracion/renovacion-daca.ts`)

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgCta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: 'Renovación de DACA en Español | Las Vegas',
  description: 'Te ayudamos a llenar tu renovación de DACA con tus datos, en español, en Las Vegas. USCIS decide cada caso. No somos abogados ni damos asesoría legal.',
  breadcrumbLabel: 'Renovación de DACA en Las Vegas',
  service: { name: 'Renovación de DACA', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Inmigración',
    heading: 'Renovación de DACA',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: ['Si ya tienes una aprobación de DACA y quieres renovarla, te ayudamos a llenar los formularios de la renovación con tus datos, en español. Las instrucciones vigentes de USCIS dicen qué formularios van juntos.', 'Tú decides cada respuesta, revisas todo y firmas. USCIS decide cada caso y no podemos prometer un resultado. No somos abogados ni damos asesoría legal.'],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué llenar tu formulario con',
    headingAccent: 'nosotros',
    intro: 'Un formulario de inmigración tiene muchos campos y cualquier error pesa. Aquí lo llenamos contigo, en español, y te decimos desde el inicio qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada campo del formulario y cada documento, sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Llenamos con la información que tú nos das. Tú decides qué se escribe y revisas todo antes de firmar.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y los documentos de la lista oficial contigo antes de que firmes.' },
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación y tus documentos. Te decimos cómo llegar.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que necesitas',
    headingAccent: 'saber antes de venir',
    groups: [
      {
        id: 'incluye',
        nav: 'Qué incluye',
        title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a llenar los formularios de la renovación que USCIS indica en sus instrucciones vigentes, como el I-821D y la solicitud de permiso de trabajo que lo acompaña' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta y firmas tu formulario' },
          { text: '¿Renuevas un permiso de trabajo que no es de DACA?', href: '/inmigracion/renovacion-permiso-trabajo', description: 'Ve a Renovación de permiso de trabajo.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué necesitas traer',
        intro: 'La lista oficial está en las instrucciones de USCIS. En general:',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'Tu aprobación o tu permiso de trabajo de DACA actual' },
          { text: 'Los datos que pide el formulario, como domicilios y otros datos personales' },
          { text: 'Cualquier aviso que USCIS te haya mandado, si lo tienes' },
        ],
      },
      {
        id: 'quien',
        nav: 'Quién puede usar este servicio',
        title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas con una aprobación de DACA que quieren renovarla' },
          { text: 'Quienes ya saben que van a presentar la renovación' },
          { text: 'Quienes prefieren llenar los formularios en español, con ayuda' },
          { text: 'Si tu DACA ya venció o tienes antecedentes, habla antes con un abogado de inmigración o un representante acreditado' },
        ],
      },
      {
        id: 'ventana',
        nav: 'Cuándo enviarlo',
        title: 'Cuándo enviar tu renovación',
        intro: 'Los plazos los define USCIS y pueden cambiar. No prometemos que tu renovación llegue a tiempo.',
        items: [
          { text: 'USCIS recomienda enviar la renovación con varios meses de anticipación' },
          { text: 'Revisa la ventana vigente en uscis.gov antes de enviar' },
          { text: 'Si ya pasó la fecha de vencimiento, habla con un abogado de inmigración o un representante acreditado' },
          { text: 'Las tarifas del gobierno están en uscis.gov' },
        ],
      },
      {
        id: 'permiso',
        nav: 'Tu permiso de trabajo',
        title: 'Tu permiso de trabajo',
        items: [
          { text: 'Según USCIS, el permiso de trabajo de DACA se pide junto con la renovación. Las instrucciones vigentes dicen qué formularios van juntos' },
          { text: 'Renovación de permiso de trabajo', href: '/inmigracion/renovacion-permiso-trabajo', description: 'Para permisos de trabajo que no son de DACA.' },
          { text: 'Revisa en uscis.gov si tu permiso tiene alguna extensión. No cuentes con ella y presenta la renovación cuanto antes' },
          { text: 'Si tu permiso ya venció o tienes dudas sobre tu empleo, habla con un abogado de inmigración o un representante acreditado' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: ['No somos abogados ni damos asesoría legal.', 'No decidimos qué trámite o formulario te corresponde ni si calificas.', 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.', 'No prometemos resultados, tiempos ni que te aprueben el trámite.', 'Esta página es solo para renovar un DACA que ya tienes. No vemos otros casos aquí.'],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada, sin cita. Trae tu identificación y los documentos que pide el formulario.' },
      { title: 'Llenamos los formularios con tus datos', body: 'Llenamos los formularios de la renovación con la información que tú nos das, siguiendo las instrucciones vigentes de USCIS.' },
      { title: 'Revisas cada respuesta', body: 'Lees todo con calma. Tú decides cada respuesta y corriges lo que haga falta. Nosotros no cambiamos tus datos.' },
      {
        title: 'Firmas y presentas tú',
        body: 'Firmas tu formulario y lo presentas tú, según las instrucciones de USCIS. Nosotros firmamos solo la sección de preparador, si el formulario la tiene.',
      },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      {
        title: 'Renovación de permiso de trabajo',
        body: 'Si tu permiso de trabajo no es de DACA, esta es su página.',
        href: '/inmigracion/renovacion-permiso-trabajo',
        image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
      },
      {
        title: 'Tarjeta de Social Security',
        body: 'Formulario SS-5 para primera vez, duplicado o cambio de nombre.',
        href: '/inmigracion/tarjeta-social-security',
        image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" },
      },
      {
        title: 'Traducción de documentos para USCIS',
        body: 'Traducción completa al inglés de tus actas y otros documentos.',
        href: '/inmigracion/traducciones-certificadas',
        image: { src: imgCta, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" },
      },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      {
        q: '¿Cuándo debo enviar mi renovación?',
        a: 'USCIS recomienda enviarla con varios meses de anticipación. La ventana exacta la define USCIS y puede cambiar: revísala en uscis.gov antes de enviar. No prometemos que tu renovación llegue a tiempo.',
      },
      {
        q: '¿Qué pasa si mi DACA ya venció?',
        a: 'Las reglas de USCIS son distintas en ese caso y no decidimos qué te conviene hacer. Habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia.',
      },
      {
        q: '¿Mi permiso de trabajo también se renueva?',
        a: 'Según USCIS, el permiso de trabajo de DACA se pide junto con la renovación. Te ayudamos a llenar esa solicitud con tus datos. Las instrucciones vigentes dicen qué formularios van juntos.',
      },
      {
        q: '¿Pueden decirme si califico?',
        a: 'No. Decidir si calificas es asesoría legal y no la damos. USCIS publica los requisitos de cada trámite en uscis.gov: léelos o consúltalos con un abogado de inmigración o un representante acreditado. Nosotros llenamos el formulario con lo que tú nos dices.',
      },
      {
        q: '¿Necesito un abogado?',
        a: 'Eso depende de tu situación y no lo decidimos nosotros. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir). Nosotros solo llenamos el formulario con la información que tú nos das.',
      },
    ],
  },
};

const en: ServicePageContent = {
  title: 'DACA Renewal Form Help | Las Vegas',
  description: 'We help you fill out your DACA renewal forms with the details you give us, in Las Vegas. USCIS decides each case. We are not attorneys.',
  breadcrumbLabel: 'DACA Renewal Form Help in Las Vegas',
  service: { name: 'DACA renewal', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Immigration',
    heading: 'DACA Renewal',
    headingAccent: 'Form Help in Las Vegas',
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' },
    paragraphs: ['If you already have a DACA approval and want to renew it, we help you fill out the renewal forms with your details. The current USCIS instructions say which forms are filed together. Service in English and Spanish.', 'You decide every answer, review everything and sign. USCIS decides each case and we cannot promise a result. We are not attorneys and do not give legal advice.'],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why fill out your form with',
    headingAccent: 'us',
    intro: 'An immigration form has many fields, and any mistake matters. Here we fill it out with you, in English or Spanish, and tell you from the start what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain each field of the form and each document, without jargon.' },
      { icon: 'support', title: 'You decide every answer', body: 'We fill out the form with the information you give us. You decide what is written and review everything before signing.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the fields and the official document list with you before you sign.' },
      { icon: 'price', title: 'Clear price before we start', body: 'We tell you the cost before we start.' },
      { icon: 'clock', title: 'No appointment needed', body: 'We see you first come, first served. If it is urgent, call us before you come.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come with your ID and your documents. We tell you how to get here.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything you need',
    headingAccent: 'to know before you come',
    groups: [
      {
        id: 'incluye',
        nav: "What's included",
        title: "What's included in this service",
        items: [
          { text: 'We help you fill out the renewal forms USCIS lists in its current instructions, such as Form I-821D and the work permit application that goes with it' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer and sign your form' },
          { text: 'Renewing a work permit that is not DACA?', href: '/en/immigration/work-permit-renewal', description: 'Go to Work permit renewal.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What you need to bring',
        intro: 'The official list is in the USCIS instructions. In general:',
        items: [
          { text: 'A valid photo ID' },
          { text: 'Your current DACA approval or work permit' },
          { text: 'The details the form asks for, such as addresses and other personal information' },
          { text: 'Any notice USCIS has sent you, if you have one' },
        ],
      },
      {
        id: 'quien',
        nav: 'Who can use this service',
        title: 'Who can use this service',
        items: [
          { text: 'People with a DACA approval who want to renew it' },
          { text: 'People who already know they will file the renewal' },
          { text: 'People who prefer to fill out the forms with help, in English or Spanish' },
          { text: 'If your DACA has already expired or you have a record, speak first with an immigration attorney or an accredited representative' },
        ],
      },
      {
        id: 'ventana',
        nav: 'When to file',
        title: 'When to file your renewal',
        intro: 'USCIS sets the deadlines and they can change. We do not promise that your renewal will arrive on time.',
        items: [
          { text: 'USCIS recommends filing the renewal several months ahead of time' },
          { text: 'Check the current window at uscis.gov before you file' },
          { text: 'If the expiration date has already passed, speak with an immigration attorney or an accredited representative' },
          { text: 'Government fees are listed at uscis.gov' },
        ],
      },
      {
        id: 'permiso',
        nav: 'Your work permit',
        title: 'Your work permit',
        items: [
          { text: 'According to USCIS, the DACA work permit is requested together with the renewal. The current instructions say which forms go together' },
          { text: 'Work permit renewal', href: '/en/immigration/work-permit-renewal', description: 'For work permits that are not DACA.' },
          { text: 'Check at uscis.gov whether your permit has any extension. Do not count on it and file the renewal as soon as you can' },
          { text: 'If your permit has already expired or you have questions about your job, speak with an immigration attorney or an accredited representative' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: ['We are not attorneys and do not give legal advice.', 'We do not decide which process or form is right for you, or whether you qualify.', 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.', 'We do not promise results, timelines or that your application will be approved.', 'This page is only for renewing a DACA approval you already have. We do not handle other cases here.'],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Arrive with your documents', body: 'No appointment needed: we see you first come, first served. Bring your ID and the documents the form asks for.' },
      { title: 'We fill out the forms with your details', body: 'We fill out the renewal forms with the information you give us, following the current USCIS instructions.' },
      { title: 'You review every answer', body: 'You read everything calmly. You decide every answer and fix whatever needs fixing. We do not change your information.' },
      { title: 'You sign and file it yourself', body: 'You sign your form and file it yourself, following the USCIS instructions. We sign only the preparer section, if the form has one.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      {
        title: 'Work permit renewal',
        body: 'If your work permit is not DACA, this is its page.',
        href: '/en/immigration/work-permit-renewal',
        image: { src: imgDocumentos, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
      },
      {
        title: 'Social Security card',
        body: 'Form SS-5 for a first card, a replacement or a name change.',
        href: '/en/immigration/social-security-card',
        image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the sign for taxes and notary public services on the glass" },
      },
      {
        title: 'Document translation for USCIS',
        body: 'Complete English translation of your records and other documents.',
        href: '/en/immigration/certified-translations',
        image: { src: imgCta, alt: "Data's & Multiservices advisor in a gray suit sitting at his desk in the office" },
      },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      {
        q: 'When should I send my renewal?',
        a: 'USCIS recommends sending it several months ahead of time. The exact window is set by USCIS and can change: check it at uscis.gov before you file. We do not promise that your renewal will arrive on time.',
      },
      {
        q: 'What if my DACA has already expired?',
        a: 'USCIS has different rules in that case, and we do not decide what is best for you. Speak first with an immigration attorney or a representative accredited by the Department of Justice.',
      },
      {
        q: 'Is my work permit renewed too?',
        a: 'According to USCIS, the DACA work permit is requested together with the renewal. We help you fill out that application with your details. The current instructions say which forms go together.',
      },
      {
        q: 'Can you tell me if I qualify?',
        a: 'No. Deciding whether you qualify is legal advice, and we do not give it. USCIS publishes the requirements for each process at uscis.gov: read them or review them with an immigration attorney or a DOJ-accredited representative. We fill out the form with what you tell us.',
      },
      {
        q: 'Do I need an attorney?',
        a: 'That depends on your situation, and it is not for us to decide. If you are not sure which process applies to you, or if you have a criminal record, a removal order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir). We only fill out the form with the information you give us.',
      },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

## 3.5 `/inmigracion/residencia-permanente` ↔ `/en/immigration/permanent-residency` (`src/data/inmigracion/residencia-permanente.ts`)

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgCta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: 'Solicitud de Green Card en Español | Las Vegas',
  description: 'Te ayudamos a llenar los formularios de tu solicitud de residencia permanente (green card) con tus datos, en español, en Las Vegas. No somos abogados.',
  breadcrumbLabel: 'Solicitud de Residencia Permanente (Green Card) en Las Vegas',
  service: { name: 'Solicitud de residencia permanente (green card)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Inmigración',
    heading: 'Solicitud de Residencia Permanente (Green Card)',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: ['El I-485 es el formulario que se usa para pedir la residencia permanente desde Estados Unidos, lo que USCIS llama ajuste de estatus. Si ya sabes que lo vas a presentar, te ayudamos a llenarlo con tus datos, en español.', 'Tú decides cada respuesta, revisas todo y firmas. No somos abogados: no elegimos tu vía migratoria ni te decimos si tienes derecho a la residencia.'],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué llenar tu formulario con',
    headingAccent: 'nosotros',
    intro: 'Un formulario de inmigración tiene muchos campos y cualquier error pesa. Aquí lo llenamos contigo, en español, y te decimos desde el inicio qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada campo del formulario y cada documento, sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Llenamos con la información que tú nos das. Tú decides qué se escribe y revisas todo antes de firmar.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y la lista oficial de documentos contigo antes de que firmes.' },
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación y tus documentos. Te decimos cómo llegar.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que necesitas',
    headingAccent: 'saber antes de venir',
    groups: [
      {
        id: 'incluye',
        nav: 'Qué incluye',
        title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a llenar el I-485 con tus datos, y los formularios que lo acompañan según las instrucciones de USCIS' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta y firmas tu formulario' },
          { text: 'Traducción de tus documentos para USCIS', href: '/inmigracion/traducciones-certificadas', description: 'USCIS pide la traducción completa al inglés de los documentos que estén en otro idioma.' },
          { text: 'Tarjeta de Social Security', href: '/inmigracion/tarjeta-social-security', description: 'Si necesitas tu tarjeta, tiene su propia página.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué necesitas traer',
        intro: 'La lista oficial está en las instrucciones del I-485. En general:',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'Tu pasaporte y los documentos migratorios que ya tienes' },
          { text: 'El recibo o la aprobación de USCIS de tu petición, si ya la tienes' },
          { text: 'Actas de nacimiento y de matrimonio, según pida el formulario' },
          { text: 'Los datos que pide el formulario: domicilios, empleos y viajes' },
        ],
      },
      {
        id: 'quien',
        nav: 'Quién puede usar este servicio',
        title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que ya saben que van a pedir la residencia desde Estados Unidos' },
          { text: 'Quienes ya tienen definida su base para pedirla, por ejemplo una petición familiar' },
          { text: 'Quienes prefieren llenar los formularios en español, con ayuda' },
          { text: 'Si no sabes si puedes pedirla, habla antes con un abogado de inmigración o un representante acreditado' },
        ],
      },
      {
        id: 'renovar',
        nav: '¿Ya tienes tu green card?',
        title: '¿Ya tienes tu green card?',
        intro: 'Esta página es para pedir la residencia por primera vez. Si ya la tienes, ve a la página que corresponde.',
        items: [
          { text: 'Renovación de residencia permanente', href: '/inmigracion/renovacion-residencia', description: 'Si tu tarjeta está por vencer, vencida, perdida o dañada.' },
          { text: 'Petición familiar (I-130)', href: '/inmigracion/peticiones-familiares', description: 'Si lo que necesitas es que un familiar presente su petición.' },
          { text: 'Elegir entre pedir la residencia desde Estados Unidos o desde un consulado es una decisión legal. La toma un abogado de inmigración o un representante acreditado, no nosotros' },
        ],
      },
      {
        id: 'patrocinio',
        nav: 'Patrocinio económico',
        title: 'Si te piden un patrocinador',
        items: [
          { text: 'En algunos trámites, USCIS pide el I-864, un formulario en el que el patrocinador se compromete a apoyar económicamente a su familiar' },
          { text: 'Affidavit of Support (I-864)', href: '/inmigracion/affidavit-of-support', description: 'Te ayudamos a llenar el I-864 con tus datos.' },
          { text: 'USCIS decide cuándo hace falta. Lo dicen las instrucciones del formulario' },
          { text: 'Las tarifas del gobierno están en uscis.gov' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: ['No somos abogados ni damos asesoría legal.', 'No decidimos qué trámite o formulario te corresponde ni si calificas.', 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.', 'No prometemos resultados, tiempos ni que te aprueben el trámite.', 'No elegimos tu vía migratoria ni decimos si tienes derecho a la residencia.'],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada, sin cita. Trae tu identificación y los documentos que pide el formulario.' },
      { title: 'Llenamos el I-485 con tus datos', body: 'Llenamos el I-485 y los formularios que lo acompañan con los datos que tú nos das.' },
      { title: 'Revisas cada respuesta', body: 'Lees todo con calma. Tú decides cada respuesta y corriges lo que haga falta. Nosotros no cambiamos tus datos.' },
      {
        title: 'Firmas y presentas tú',
        body: 'Firmas tu formulario y lo presentas tú, según las instrucciones de USCIS. Nosotros firmamos solo la sección de preparador, si el formulario la tiene.',
      },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      {
        title: 'Affidavit of Support (I-864)',
        body: 'Formulario de patrocinio económico que USCIS puede pedir.',
        href: '/inmigracion/affidavit-of-support',
        image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
      },
      {
        title: 'Petición familiar (I-130)',
        body: 'El formulario con el que un familiar presenta su petición.',
        href: '/inmigracion/peticiones-familiares',
        image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" },
      },
      {
        title: 'Tarjeta de Social Security',
        body: 'Formulario SS-5 para primera vez, duplicado o cambio de nombre.',
        href: '/inmigracion/tarjeta-social-security',
        image: { src: imgCta, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" },
      },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      {
        q: '¿Es lo mismo que renovar mi green card?',
        a: 'No. Esta página es para pedir la residencia por primera vez. Para renovar o reemplazar una tarjeta de 10 años se usa el I-90, que tiene su propia página: Renovación de residencia permanente.',
      },
      {
        q: '¿Qué documentos suelen pedir?',
        a: 'Identificación, documentos migratorios, actas y la prueba de tu petición, según tu caso. La lista oficial está en las instrucciones del I-485. Trae lo que tengas y revisamos contigo qué falta.',
      },
      {
        q: '¿Qué es el affidavit of support (I-864)?',
        a: 'Es un formulario de USCIS en el que el patrocinador se compromete a apoyar económicamente a su familiar. USCIS decide cuándo lo pide. Te ayudamos a llenarlo en su propia página.',
      },
      {
        q: '¿Pueden decirme si califico?',
        a: 'No. Decidir si calificas es asesoría legal y no la damos. USCIS publica los requisitos de cada trámite en uscis.gov: léelos o consúltalos con un abogado de inmigración o un representante acreditado. Nosotros llenamos el formulario con lo que tú nos dices.',
      },
      {
        q: '¿Necesito un abogado?',
        a: 'Eso depende de tu situación y no lo decidimos nosotros. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir). Nosotros solo llenamos el formulario con la información que tú nos das.',
      },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Green Card Application Form Help | Las Vegas',
  description: 'We help you fill out your green card (permanent residency) application forms with the details you give us, in Las Vegas. We are not attorneys.',
  breadcrumbLabel: 'Green Card Application Form Help in Las Vegas',
  service: { name: 'Permanent residency application (green card)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Immigration',
    heading: 'Green Card Application',
    headingAccent: 'Form Help in Las Vegas',
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' },
    paragraphs: ['Form I-485 is the form used to apply for permanent residency from inside the United States, which USCIS calls adjustment of status. If you already know you will file it, we help you fill it out with your details. Service in English and Spanish.', 'You decide every answer, review everything and sign. We are not attorneys: we do not choose your immigration path or tell you whether you are entitled to residency.'],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why fill out your form with',
    headingAccent: 'us',
    intro: 'An immigration form has many fields, and any mistake matters. Here we fill it out with you, in English or Spanish, and tell you from the start what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain each field of the form and each document, without jargon.' },
      { icon: 'support', title: 'You decide every answer', body: 'We fill out the form with the information you give us. You decide what is written and review everything before signing.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the fields and the official document list with you before you sign.' },
      { icon: 'price', title: 'Clear price before we start', body: 'We tell you the cost before we start.' },
      { icon: 'clock', title: 'No appointment needed', body: 'We see you first come, first served. If it is urgent, call us before you come.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come with your ID and your documents. We tell you how to get here.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything you need',
    headingAccent: 'to know before you come',
    groups: [
      {
        id: 'incluye',
        nav: "What's included",
        title: "What's included in this service",
        items: [
          { text: 'We help you fill out Form I-485 with your details, plus the forms that go with it according to the USCIS instructions' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer and sign your form' },
          { text: 'Translation of your documents for USCIS', href: '/en/immigration/certified-translations', description: 'USCIS asks for a complete English translation of any document in another language.' },
          { text: 'Social Security card', href: '/en/immigration/social-security-card', description: 'If you need your card, it has its own page.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What you need to bring',
        intro: 'The official list is in the I-485 instructions. In general:',
        items: [
          { text: 'A valid photo ID' },
          { text: 'Your passport and the immigration documents you already have' },
          { text: 'The USCIS receipt or approval for your petition, if you already have it' },
          { text: 'Birth certificates and marriage certificates, as the form asks' },
          { text: 'The details the form asks for: addresses, jobs and trips' },
        ],
      },
      {
        id: 'quien',
        nav: 'Who can use this service',
        title: 'Who can use this service',
        items: [
          { text: 'People who already know they will apply for residency from inside the United States' },
          { text: 'People who already have a basis to apply, for example a family petition' },
          { text: 'People who prefer to fill out the forms with help, in English or Spanish' },
          { text: 'If you do not know whether you can apply, speak first with an immigration attorney or an accredited representative' },
        ],
      },
      {
        id: 'renovar',
        nav: 'Already have a green card?',
        title: 'Already have a green card?',
        intro: 'This page is for applying for residency for the first time. If you already have it, go to the right page.',
        items: [
          { text: 'Residency renewal', href: '/en/immigration/residency-renewal', description: 'If your card is about to expire, expired, lost or damaged.' },
          { text: 'Family petition (I-130)', href: '/en/immigration/family-petitions', description: 'If what you need is for a relative to file their petition.' },
          { text: 'Choosing between applying from inside the United States or through a consulate is a legal decision. An immigration attorney or an accredited representative makes it, not us' },
        ],
      },
      {
        id: 'patrocinio',
        nav: 'Financial sponsorship',
        title: 'If you are asked for a sponsor',
        items: [
          { text: 'In some processes, USCIS asks for Form I-864, in which the sponsor commits to support a relative financially' },
          { text: 'Affidavit of Support (I-864)', href: '/en/immigration/affidavit-of-support', description: 'We help you fill out the I-864 with your details.' },
          { text: 'USCIS decides when it is needed. The form instructions say so' },
          { text: 'Government fees are listed at uscis.gov' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: ['We are not attorneys and do not give legal advice.', 'We do not decide which process or form is right for you, or whether you qualify.', 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.', 'We do not promise results, timelines or that your application will be approved.', 'We do not choose your immigration path or say whether you are entitled to residency.'],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Arrive with your documents', body: 'No appointment needed: we see you first come, first served. Bring your ID and the documents the form asks for.' },
      { title: 'We fill out the I-485 with your details', body: 'We fill out the I-485 and the forms that go with it with the details you give us.' },
      { title: 'You review every answer', body: 'You read everything calmly. You decide every answer and fix whatever needs fixing. We do not change your information.' },
      { title: 'You sign and file it yourself', body: 'You sign your form and file it yourself, following the USCIS instructions. We sign only the preparer section, if the form has one.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      {
        title: 'Affidavit of Support (I-864)',
        body: 'The financial sponsorship form USCIS may ask for.',
        href: '/en/immigration/affidavit-of-support',
        image: { src: imgDocumentos, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
      },
      {
        title: 'Family petition (I-130)',
        body: 'The form a relative files to submit their petition.',
        href: '/en/immigration/family-petitions',
        image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the sign for taxes and notary public services on the glass" },
      },
      {
        title: 'Social Security card',
        body: 'Form SS-5 for a first card, a replacement or a name change.',
        href: '/en/immigration/social-security-card',
        image: { src: imgCta, alt: "Data's & Multiservices advisor in a gray suit sitting at his desk in the office" },
      },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      {
        q: 'Is this the same as renewing my green card?',
        a: 'No. This page is for applying for residency for the first time. To renew or replace a 10-year card, the form is the I-90, which has its own page: Residency renewal.',
      },
      {
        q: 'What documents are usually required?',
        a: 'ID, immigration documents, birth and marriage records and proof of your petition, depending on your situation. The official list is in the I-485 instructions. Bring what you have and we go over what is missing.',
      },
      {
        q: 'What is the affidavit of support (I-864)?',
        a: 'It is a USCIS form in which the sponsor commits to support a relative financially. USCIS decides when it asks for it. We help you fill it out on its own page.',
      },
      {
        q: 'Can you tell me if I qualify?',
        a: 'No. Deciding whether you qualify is legal advice, and we do not give it. USCIS publishes the requirements for each process at uscis.gov: read them or review them with an immigration attorney or a DOJ-accredited representative. We fill out the form with what you tell us.',
      },
      {
        q: 'Do I need an attorney?',
        a: 'That depends on your situation, and it is not for us to decide. If you are not sure which process applies to you, or if you have a criminal record, a removal order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir). We only fill out the form with the information you give us.',
      },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

## 3.6 `/inmigracion/renovacion-residencia` ↔ `/en/immigration/residency-renewal` (`src/data/inmigracion/renovacion-residencia.ts`)

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgCta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: 'Renovar Green Card I-90 en Español | Las Vegas',
  description: 'Te ayudamos a llenar el formulario I-90 para renovar o reemplazar tu green card de 10 años, en español, en Las Vegas. No somos abogados.',
  breadcrumbLabel: 'Renovación de Residencia Permanente (I-90) en Las Vegas',
  service: { name: 'Renovación de residencia permanente (I-90)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Inmigración',
    heading: 'Renovación de Residencia Permanente (I-90)',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: ['El I-90 es el formulario de USCIS para renovar o reemplazar tu tarjeta de residente permanente de 10 años: por vencer, vencida, perdida o dañada. Si ya decidiste presentarlo, te ayudamos a llenarlo con tus datos, en español.', 'Según el plazo oficial de USCIS, puedes renovarla desde 6 meses antes de que venza. Tú decides cada respuesta y firmas. No somos abogados ni damos asesoría legal.'],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué llenar tu formulario con',
    headingAccent: 'nosotros',
    intro: 'Un formulario de inmigración tiene muchos campos y cualquier error pesa. Aquí lo llenamos contigo, en español, y te decimos desde el inicio qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada campo del formulario y cada documento, sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Llenamos con la información que tú nos das. Tú decides qué se escribe y revisas todo antes de firmar.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y los documentos de la lista oficial contigo antes de que firmes.' },
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación y tus documentos. Te decimos cómo llegar.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que necesitas',
    headingAccent: 'saber antes de venir',
    groups: [
      {
        id: 'incluye',
        nav: 'Qué incluye',
        title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a llenar el I-90 con tus datos' },
          { text: 'Los motivos del formulario son los que describe USCIS: tarjeta por vencer o vencida, perdida, robada o dañada. Tú indicas cuál es el tuyo' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta y firmas tu formulario' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué necesitas traer',
        intro: 'Las instrucciones del I-90 dicen qué aplica según tu motivo. En general:',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'Tu green card actual, si la tienes' },
          { text: 'Tu pasaporte u otro documento que pida el formulario' },
          { text: 'Los datos que pide el formulario: nombre, fecha de nacimiento, domicilio y número de registro de extranjero (A-Number)' },
          { text: 'Si cambió tu nombre, el documento que lo muestra' },
        ],
      },
      {
        id: 'quien',
        nav: 'Quién puede usar este servicio',
        title: 'Quién puede usar este servicio',
        items: [
          { text: 'Residentes permanentes con tarjeta de 10 años que quieren renovarla o reemplazarla' },
          { text: 'Quienes ya saben que van a presentar el I-90' },
          { text: 'Quienes prefieren llenar el formulario en español, con ayuda' },
          { text: 'Si tu tarjeta es de 2 años (residencia condicional), el I-90 no es el trámite: lee la sección siguiente' },
        ],
      },
      {
        id: 'plazo',
        nav: 'Plazo y tipo de tarjeta',
        title: 'Plazo oficial y tipo de tarjeta',
        intro: 'Mira qué dice tu tarjeta antes de presentar el formulario.',
        items: [
          { text: 'El plazo oficial de USCIS para renovar la tarjeta de 10 años es desde 6 meses antes de que venza' },
          { text: 'La tarjeta de 2 años es una residencia condicional. No se renueva con el I-90: tiene otro trámite, el I-751, que se presenta dentro de los 90 días antes del vencimiento' },
          { text: 'Esta página no cubre el I-751. Si ese es tu caso, habla con un abogado de inmigración o un representante acreditado' },
          { text: 'Las tarifas del gobierno están en uscis.gov' },
        ],
      },
      {
        id: 'viajes',
        nav: 'Viajes y ciudadanía',
        title: 'Viajes y ciudadanía',
        items: [
          { text: 'Si puedes viajar mientras USCIS procesa tu I-90 es una pregunta para USCIS o para un abogado de inmigración. No la respondemos' },
          { text: 'USCIS decide los tiempos. Revisa tu estado en uscis.gov' },
          { text: 'Solicitud de ciudadanía americana', href: '/inmigracion/ciudadania-americana', description: 'Renovar tu green card no te hace ciudadano. La ciudadanía es otro trámite.' },
          { text: 'Solicitud de residencia permanente', href: '/inmigracion/residencia-permanente', description: '¿Es tu primera vez pidiendo la residencia? Ve a esta página.' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: ['No somos abogados ni damos asesoría legal.', 'No decidimos qué trámite o formulario te corresponde ni si calificas.', 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.', 'No prometemos resultados, tiempos ni que te aprueben el trámite.', 'No decidimos si debes renovar, reemplazar o hacer otro trámite.'],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada, sin cita. Trae tu identificación y los documentos que pide el formulario.' },
      { title: 'Llenamos el I-90 con tus datos', body: 'Llenamos el I-90 con tus datos y el motivo que tú nos indicas.' },
      { title: 'Revisas cada respuesta', body: 'Lees todo con calma. Tú decides cada respuesta y corriges lo que haga falta. Nosotros no cambiamos tus datos.' },
      {
        title: 'Firmas y presentas tú',
        body: 'Firmas tu formulario y lo presentas tú, según las instrucciones de USCIS. Nosotros firmamos solo la sección de preparador, si el formulario la tiene.',
      },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      {
        title: 'Solicitud de residencia permanente',
        body: 'Si es tu primera vez pidiendo la residencia, ve aquí.',
        href: '/inmigracion/residencia-permanente',
        image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
      },
      {
        title: 'Solicitud de ciudadanía americana',
        body: 'Formulario N-400, para quien ya decidió naturalizarse.',
        href: '/inmigracion/ciudadania-americana',
        image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" },
      },
      {
        title: 'Otros formularios de inmigración',
        body: 'Formularios de USCIS que no tienen página propia.',
        href: '/inmigracion/formularios-inmigracion',
        image: { src: imgCta, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" },
      },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuándo puedo renovar?', a: 'El plazo oficial de USCIS es desde 6 meses antes de que venza tu tarjeta de 10 años. USCIS decide los tiempos: revisa las reglas vigentes en uscis.gov.' },
      {
        q: '¿Mi tarjeta es de 2 o de 10 años, y por qué importa?',
        a: 'Lo dice tu tarjeta. La de 10 años se renueva con el I-90. La de 2 años es una residencia condicional y no se renueva con el I-90: tiene otro trámite, el I-751, que se presenta dentro de los 90 días antes del vencimiento. Esta página no cubre el I-751.',
      },
      { q: '¿Qué pasa si se me perdió?', a: 'El formulario es el mismo, el I-90, con otro motivo. Tú indicas el motivo y nosotros llenamos el formulario con tus datos.' },
      {
        q: '¿Pueden decirme si califico?',
        a: 'No. Decidir si calificas es asesoría legal y no la damos. USCIS publica los requisitos de cada trámite en uscis.gov: léelos o consúltalos con un abogado de inmigración o un representante acreditado. Nosotros llenamos el formulario con lo que tú nos dices.',
      },
      {
        q: '¿Necesito un abogado?',
        a: 'Eso depende de tu situación y no lo decidimos nosotros. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir). Nosotros solo llenamos el formulario con la información que tú nos das.',
      },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Green Card Renewal I-90 Form Help | Las Vegas',
  description: 'We help you fill out Form I-90 to renew or replace a 10-year green card, in Las Vegas. USCIS decides each case. We are not attorneys.',
  breadcrumbLabel: 'Green Card Renewal (I-90) Form Help in Las Vegas',
  service: { name: 'Green card renewal (I-90)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Immigration',
    heading: 'Green Card Renewal (I-90)',
    headingAccent: 'Form Help in Las Vegas',
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' },
    paragraphs: ['Form I-90 is the USCIS form to renew or replace your 10-year permanent resident card: about to expire, expired, lost or damaged. If you have already decided to file it, we help you fill it out with your details. Service in English and Spanish.', 'Under the official USCIS window, you can renew starting 6 months before the card expires. You decide every answer and sign. We are not attorneys and do not give legal advice.'],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why fill out your form with',
    headingAccent: 'us',
    intro: 'An immigration form has many fields, and any mistake matters. Here we fill it out with you, in English or Spanish, and tell you from the start what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain each field of the form and each document, without jargon.' },
      { icon: 'support', title: 'You decide every answer', body: 'We fill out the form with the information you give us. You decide what is written and review everything before signing.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the fields and the official document list with you before you sign.' },
      { icon: 'price', title: 'Clear price before we start', body: 'We tell you the cost before we start.' },
      { icon: 'clock', title: 'No appointment needed', body: 'We see you first come, first served. If it is urgent, call us before you come.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come with your ID and your documents. We tell you how to get here.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything you need',
    headingAccent: 'to know before you come',
    groups: [
      {
        id: 'incluye',
        nav: "What's included",
        title: "What's included in this service",
        items: [
          { text: 'We help you fill out Form I-90 with your details' },
          { text: 'The reasons on the form are the ones USCIS describes: card about to expire or expired, lost, stolen or damaged. You tell us which one is yours' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer and sign your form' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What you need to bring',
        intro: 'The I-90 instructions say what applies for your reason. In general:',
        items: [
          { text: 'A valid photo ID' },
          { text: 'Your current green card, if you have it' },
          { text: 'Your passport or another document the form asks for' },
          { text: 'The details the form asks for: name, date of birth, address and Alien Registration Number (A-Number)' },
          { text: 'If your name changed, the document that shows it' },
        ],
      },
      {
        id: 'quien',
        nav: 'Who can use this service',
        title: 'Who can use this service',
        items: [
          { text: 'Permanent residents with a 10-year card who want to renew or replace it' },
          { text: 'People who already know they will file the I-90' },
          { text: 'People who prefer to fill out the form with help, in English or Spanish' },
          { text: 'If your card is a 2-year card (conditional residence), the I-90 is not the right process: read the next section' },
        ],
      },
      {
        id: 'plazo',
        nav: 'Window and card type',
        title: 'Official window and card type',
        intro: 'Check what your card says before you file the form.',
        items: [
          { text: 'The official USCIS window to renew the 10-year card is starting 6 months before it expires' },
          { text: 'The 2-year card is conditional residence. It is not renewed with the I-90: it has a different process, Form I-751, filed within the 90 days before it expires' },
          { text: 'This page does not cover the I-751. If that is your case, speak with an immigration attorney or an accredited representative' },
          { text: 'Government fees are listed at uscis.gov' },
        ],
      },
      {
        id: 'viajes',
        nav: 'Travel and citizenship',
        title: 'Travel and citizenship',
        items: [
          { text: 'Whether you can travel while USCIS processes your I-90 is a question for USCIS or for an immigration attorney. We do not answer it' },
          { text: 'USCIS decides the processing time. Check your status at uscis.gov' },
          { text: 'U.S. citizenship application', href: '/en/immigration/us-citizenship', description: 'Renewing your green card does not make you a citizen. Citizenship is a separate process.' },
          { text: 'Permanent residency application', href: '/en/immigration/permanent-residency', description: 'Is this your first time applying for residency? Go to this page.' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: ['We are not attorneys and do not give legal advice.', 'We do not decide which process or form is right for you, or whether you qualify.', 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.', 'We do not promise results, timelines or that your application will be approved.', 'We do not decide whether you should renew, replace or file something else.'],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Arrive with your documents', body: 'No appointment needed: we see you first come, first served. Bring your ID and the documents the form asks for.' },
      { title: 'We fill out the I-90 with your details', body: 'We fill out the I-90 with your details and the reason you tell us.' },
      { title: 'You review every answer', body: 'You read everything calmly. You decide every answer and fix whatever needs fixing. We do not change your information.' },
      { title: 'You sign and file it yourself', body: 'You sign your form and file it yourself, following the USCIS instructions. We sign only the preparer section, if the form has one.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      {
        title: 'Permanent residency application',
        body: 'If this is your first time applying for residency, go here.',
        href: '/en/immigration/permanent-residency',
        image: { src: imgDocumentos, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
      },
      {
        title: 'U.S. citizenship application',
        body: 'Form N-400, for people who have already decided to naturalize.',
        href: '/en/immigration/us-citizenship',
        image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the sign for taxes and notary public services on the glass" },
      },
      {
        title: 'Other immigration forms',
        body: 'USCIS forms that do not have their own page.',
        href: '/en/immigration/immigration-forms',
        image: { src: imgCta, alt: "Data's & Multiservices advisor in a gray suit sitting at his desk in the office" },
      },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'When can I renew?', a: 'The official USCIS window starts 6 months before your 10-year card expires. USCIS decides processing times: check the current rules at uscis.gov.' },
      {
        q: 'Is my card a 2-year or a 10-year card, and why does it matter?',
        a: 'Your card says. The 10-year card is renewed with the I-90. The 2-year card is conditional residence and is not renewed with the I-90: it has a different process, Form I-751, filed within the 90 days before it expires. This page does not cover the I-751.',
      },
      { q: 'What if I lost my card?', a: 'The form is the same, the I-90, with a different reason. You tell us the reason and we fill out the form with your details.' },
      {
        q: 'Can you tell me if I qualify?',
        a: 'No. Deciding whether you qualify is legal advice, and we do not give it. USCIS publishes the requirements for each process at uscis.gov: read them or review them with an immigration attorney or a DOJ-accredited representative. We fill out the form with what you tell us.',
      },
      {
        q: 'Do I need an attorney?',
        a: 'That depends on your situation, and it is not for us to decide. If you are not sure which process applies to you, or if you have a criminal record, a removal order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir). We only fill out the form with the information you give us.',
      },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

## 4. Dudas nuevas

A1. **Enlaces y etiquetas con "certificadas" / "certified".** El pilar usa la etiqueta exacta del menú "Traducciones certificadas" (ES) y "Certified translations" (EN), y su descripción "con la certificación del traductor"; además el `href` `/inmigracion/traducciones-certificadas` (EN `/en/immigration/certified-translations`) aparece en el HTML de `main` de cualquier página que enlace a esa página. Los tests ES (`certificad`) y EN (`certifi`) fallarían en esas páginas. Las tarjetas de las hijas ya evitan la palabra en el texto ("Traducción de documentos para USCIS"), pero el `href` sigue. **Supuesto:** el implementador agrega una excepción de test (la `allowCertified` del mapa §9.3) para el pilar y que el test quite los `href` de esa página antes de revisar el vocabulario. Si prefieres no tocar tests: cambiar la etiqueta del pilar a "Traducciones para inmigración" (ES) / "Translations for immigration" (EN), pero se aparta del menú aprobado.

A2. **Social Security "en el mismo trámite" (duda E8).** El mapa pide decir que el I-485 y el I-765 permiten pedir la tarjeta de Social Security en el mismo trámite, pero el supuesto seguro de E8 dice quitarlo hasta confirmarlo en las instrucciones vigentes. Quité la afirmación: `residencia-permanente` solo enlaza a `tarjeta-social-security` con "Si necesitas tu tarjeta, tiene su propia página" y no hay FAQ sobre eso. Si E8 lo confirma, agregar la frase en `incluye` de `residencia-permanente` (ES y EN).

A3. **DACA: mapa contradictorio sobre solicitudes iniciales.** §1.4 dice "no se menciona" y a la vez pide la fila "No aceptamos ni evaluamos solicitudes nuevas de DACA" y una FAQ "¿Pueden aplicar por primera vez?". La duda C5 dice "sin mencionar iniciales". Seguí C5: la fila propia dice "Esta página es solo para renovar un DACA que ya tienes. No vemos otros casos aquí." y no hay FAQ de primera vez. Confirmar con el cliente (pregunta 62) si quiere decirlo explícito.

A4. **Hechos nuevos que agregué y no están verificados.** Salen de conocimiento general del formulario, no de las fuentes del mapa. Verificar en las instrucciones vigentes de USCIS: (a) "cada familiar que se pide lleva su propio I-130"; (b) "para un cónyuge piden además el I-130A"; (c) "USCIS publica material de estudio para el examen y la entrevista" (N-400); (d) el I-90 pide el A-Number y, si cambió el nombre, el documento del cambio; (e) los motivos del I-90 ("por vencer o vencida, perdida, robada o dañada"). Si alguno no se confirma, se quita la fila (ES y EN).

A5. **"Precio claro antes de empezar".** El bloque de features dice "Te decimos cuánto cuesta antes de empezar", igual que en Notary. Confirmar que en inmigración también se le dice el precio antes (y cómo cobran, duda C4: por formulario o por trámite). Sin cifra en el sitio.

A6. **Atención por orden de llegada.** Las 6 páginas dicen "sin cita". Confirmar que Inmigración se atiende igual que Taxes y Notary Public (el mapa §0 regla 12 lo da por hecho).

A7. **"Sección de preparador".** El paso 4 de cada hija dice "Nosotros firmamos solo la sección de preparador, si el formulario la tiene". Supuesto de la duda C4. Si la oficina no firma como preparador (o no puede según NRS 240A), el paso cambia en las 5 hijas y el pilar (ES y EN). No cité el nombre exacto de la sección (duda E4).

A8. **Fraude y "Notary Public" en el pilar.** La FAQ "¿Cómo me cuido del fraude en inmigración?" nombra al Notary Public (ES: "Notary Public", EN: "notary public") para explicar que no es abogado. El mapa pide no usar la palabra prohibida "notario" (no aparece); la duda E2 permite "Notary Public" si el nombramiento está vigente. Si el usuario prefiere no mencionarlo en una página de inmigración (mapa §0 regla 10), borrar esa frase en las dos lenguas.

A9. **Tarjetas del pilar.** El pilar ya enlaza a las 15 hijas por `servicios-*`; las 3 tarjetas ("lo que más nos piden") repiten tres de ellas. Confirmar que esas tres son las que más piden (supuesto del mapa §5, no hay datos).

A10. **Rutas del lote B y C.** El lote A enlaza a hijas que escriben otros (`affidavit-of-support`, `traducciones-certificadas`, `tarjeta-social-security`, `pasaporte-americano`, `cartas-buena-moral`, `renovacion-permiso-trabajo`, `formularios-inmigracion`). Los textos de los ítems usan los labels del menú; si el otro redactor cambia un slug, hay que alinear (el verificador `check-links` lo cacharía).

## 5. Desvíos del mapa

1. **4 pasos en las hijas, no 3.** El mapa §1 dice 3 pasos para las hijas; el encargo pide "hijas con 4 pasos, como las existentes". Dividí el último: "Revisas cada respuesta" y "Firmas y presentas tú" (Paso 2 propio de cada página). El pilar mantiene 3 pasos.
2. **6 grupos en las hijas, no 4.** El mapa pide `incluye`, `documentos`, `quien`, `no-hacemos`; para igualar a las hijas de Notary agregué dos grupos propios por página (p. ej. `formularios` y `despues`, `requisitos` y `despues`, `ventana` y `permiso`, `renovar` y `patrocinio`, `plazo` y `viajes`). Todos están dentro del alcance de cada página y no ofrecen nada que el mapa prohíba.
3. **5 FAQ por hija, no 6.** Cada hija conserva "¿Pueden decirme si califico?" y "¿Necesito un abogado?" (obligatorias del mapa) y 3 propias. Salieron de las listas del mapa: I-130 "¿Qué pasa con el I-864?" y "¿Qué hago si ya tengo una negativa antes?" (cubiertas por la tarjeta y por la FAQ del abogado); N-400 "¿Y mi pasaporte?" y "¿Qué hacen si tengo un arresto?" (cubiertas por la tarjeta y la FAQ del abogado); DACA "¿Pueden aplicar por primera vez?" (A3); I-485 "¿Puedo pedir mi tarjeta de Social Security en el mismo trámite?" (A2); I-90 "¿Puedo viajar mientras tanto?" (pasó a una fila de `viajes` que lo remite a USCIS o a un abogado) y "¿Esto me hace ciudadano?" (fila de `viajes`).
4. **Pilar: la FAQ de fraude no cita "notarios".** El mapa propone "las personas que se anuncian como 'consultores' o 'notarios'"; "notarios" está prohibido en ES (NRS 240.085 y test). Usé "quien promete resolver tu caso, asegura que te aprueben o te cobra por arreglar tus papeles" y el contraste con el Notary Public (A8).
5. **Pilar: ítem "No sé qué trámite necesito"** del grupo `caso` va sin `href` (es una derivación al abogado, no a una página), según el mapa §1.1.
6. **Hero con "Service in English and Spanish" (EN).** Va como frase final del primer párrafo del hero y como título de la primera tarjeta de features, no como diferenciador en EN.
7. **Tarjetas relacionadas de las hijas con título "Traducción de documentos para USCIS"**, en lugar de "Traducciones certificadas" del mapa §5, para no activar el test de vocabulario por el texto (el `href` sigue, ver A1).
8. **Cadena EN de fachada**: el alt dice "sign for taxes and notary public services", no "Taxes & Notary" literal, porque el test EN prohíbe "notary" solo sin `allowNotary` (E2: escribir siempre "notary public" en EN).
9. **Descripciones de los ítems del pilar** usan las propuestas de la duda E1 (p. ej. DACA "Te ayudamos a llenar tu renovación de DACA"), no las del `Navbar.astro` actual. No toqué el menú.
10. **Sin cambios en title, meta ni H1**: coinciden con el mapa §7 (largos verificados con script arriba).
