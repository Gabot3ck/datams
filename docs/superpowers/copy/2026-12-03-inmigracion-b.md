# Copy de Inmigración, lote B: permiso de trabajo, renovación, asilo y pasaportes (2026-12-03)

Borrador para revisión. Cubre 5 páginas hijas de Inmigración (ES y EN). Los otros dos lotes los escriben otros redactores. Fuente: `docs/superpowers/copy/2026-12-03-inmigracion-mapa.md` (el "mapa") y `docs/superpowers/plans/2026-12-03-inmigracion-dudas.md` (se citan como "duda C3" o "duda E5"; las nuevas de este archivo van al final como B1, B2…). Cada bloque TypeScript va completo en `src/data/inmigracion/<slug-es>.ts`.

| Página | ES | EN | Archivo |
|---|---|---|---|
| Solicitud de permiso de trabajo | `/inmigracion/permiso-trabajo` | `/en/immigration/work-permit` | `src/data/inmigracion/permiso-trabajo.ts` |
| Renovación de permiso de trabajo | `/inmigracion/renovacion-permiso-trabajo` | `/en/immigration/work-permit-renewal` | `src/data/inmigracion/renovacion-permiso-trabajo.ts` |
| Solicitud de asilo (`noindex,follow`) | `/inmigracion/asilo` | `/en/immigration/asylum` | `src/data/inmigracion/asilo.ts` |
| Pasaporte americano | `/inmigracion/pasaporte-americano` | `/en/immigration/us-passport` | `src/data/inmigracion/pasaporte-americano.ts` |
| Pasaporte de tu país de origen | `/inmigracion/pasaporte-otros-paises` | `/en/immigration/foreign-passport` | `src/data/inmigracion/pasaporte-otros-paises.ts` |

## 1. Estrategia

**Qué somos aquí:** preparadores de formularios, no asesores. Todas las páginas dicen lo mismo: "te ayudamos a llenar el formulario con tu información"; el cliente decide cada respuesta, revisa y firma; nosotros firmamos solo la sección de preparador; el cliente presenta (supuesto de la duda C4). Ninguna página decide qué trámite, categoría o formulario corresponde, ni promete tiempos, tarifas o resultados.

**Una búsqueda = una página.** `permiso-trabajo` no ataca "renovar" y `renovacion-permiso-trabajo` no ataca "sacar permiso": cada una tiene una sola línea con enlace a la otra (en el grupo `quien` y en una tarjeta). `pasaporte-americano` y `pasaporte-otros-paises` se desambiguan igual. Ninguna de las dos de pasaporte nombra el trámite de la cita del consulado (eso es de `/otros/ayuda-citas`, que no existe aún).

**Fórmula del abogado** (mapa §0 regla 4) en cada página, sin enlace externo: "si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir)". Va en una FAQ (permiso, renovación, asilo, pasaporte de otros países) o dentro de la FAQ de menores (pasaporte americano).

**Asilo (decisión del usuario):** texto mínimo y prudente. Solo llenamos el I-589 con lo que el cliente dicta; no escribimos ni sugerimos la declaración personal; recomendación fuerte de abogado o representante acreditado; plazo de 1 año solo con el texto del supuesto de la duda E13, sin decir si aplica al cliente; `robots: 'noindex,follow'` como propiedad de nivel superior en los objetos `es` y `en` (ver nota técnica abajo).

**Datos volátiles:** sin precios, sin tarifas, sin tiempos de procesamiento, sin fechas de reglas. Del permiso de trabajo se publica solo el plazo oficial ya aprobado (6 meses, DECISIONES §4.3) y el aviso de que USCIS dejó de extender automáticamente muchos permisos cuando se pide la renovación, sin fecha ni cifra (supuesto de la duda E6).

## 2. Metadatos

| Página | | ES | EN |
|---|---|---|---|
| permiso-trabajo | Title | `Permiso de Trabajo I-765 en Español \| Las Vegas` (47) | `Work Permit I-765 (EAD) Form Help \| Las Vegas` (45) |
| | Meta | Te ayudamos a llenar el formulario I-765 de tu solicitud de permiso de trabajo (EAD) con tus datos, en español, en Las Vegas. No somos abogados. (144) | We help you fill out Form I-765 for your work permit (EAD) with the details you give us, in Las Vegas. We are not attorneys and give no legal advice. (149) |
| | H1 | **Solicitud de Permiso de Trabajo (I-765)** + *en Las Vegas* | **Work Permit (I-765)** + *Form Help in Las Vegas* |
| renovacion-permiso-trabajo | Title | `Renovar Permiso de Trabajo en Español \| Las Vegas` (49) | `Work Permit Renewal (EAD) Form Help \| Las Vegas` (47) |
| | Meta | Te ayudamos a llenar el I-765 para renovar tu permiso de trabajo (EAD), en español, en Las Vegas. Pídelo con tiempo. No somos abogados ni damos asesoría legal. (159) | We help you fill out Form I-765 to renew your work permit (EAD), in Las Vegas. Apply early. We are not attorneys and give no legal advice. (138) |
| | H1 | **Renovación de Permiso de Trabajo (I-765)** + *en Las Vegas* | **Work Permit Renewal (I-765)** + *Form Help in Las Vegas* |
| asilo | Title | `Solicitud de Asilo I-589 \| Las Vegas` (36) | `Asylum Application I-589 Form Help \| Las Vegas` (46) |
| | Meta | Llenamos el I-589 con la información que tú nos das. Te recomendamos un abogado de inmigración o un representante acreditado. No somos abogados. (144) | We fill out Form I-589 with what you tell us. We strongly recommend an immigration attorney or a DOJ-accredited representative. We are not attorneys. (149) |
| | H1 | **Solicitud de Asilo (I-589)** + *en Las Vegas* | **Asylum Application (I-589)** + *Form Help in Las Vegas* |
| pasaporte-americano | Title | `Pasaporte Americano en Español \| Las Vegas` (42) | `U.S. Passport Application Help \| Las Vegas` (42) |
| | Meta | Te ayudamos a llenar tu solicitud de pasaporte americano (DS-11 o DS-82) y te decimos dónde presentarla, en español, en Las Vegas. No somos abogados. (149) | We help you fill out your U.S. passport application (DS-11 or DS-82) and tell you where to submit it, in Las Vegas. We are not the State Department. (148) |
| | H1 | **Pasaporte Americano** + *en Las Vegas* | **U.S. Passport** + *Application Help in Las Vegas* |
| pasaporte-otros-paises | Title | `Pasaporte de tu País de Origen \| Las Vegas` (42) | `Foreign Passport Form Help \| Las Vegas` (38) |
| | Meta | Te ayudamos con los formularios y requisitos del pasaporte de tu país de origen, que emite tu consulado, en español, en Las Vegas. No somos el consulado. (153) | We help with the forms and requirements for a passport from your home country, which your consulate issues, in Las Vegas. We are not a consulate. (145) |
| | H1 | **Pasaporte de tu País de Origen** + *en Las Vegas* | **Foreign Passport** + *Form Help in Las Vegas* |

Los largos exactos de title (máx. 60) y meta (máx. 160) están en el reporte de la sección 5 (contados con script).

## Notas de uso

- Imágenes: solo existen 2 de Inmigración (`megamenu/inmigracion-tramites` y `megamenu/inmigracion-documentos`, mapa §6). Hero de trámites = `tramites` (permiso, renovación, asilo); hero de documentos = `documentos` (los dos pasaportes). Las tres tarjetas, la imagen de "Por qué elegirnos" y la del FAQ son distintas del hero y entre sí dentro de cada página (6 imágenes distintas por página). No se usan los `banners/` del slide de Notary (mapa §0 regla 10). Se reutilizan imágenes de otras categorías (office, cta, faq, megamenu de ITIN y Notary) con los alts verdaderos que ya usan las páginas existentes.
- Las rutas `/inmigracion/...` y `/en/immigration/...` apuntan a páginas del mismo proyecto (tanda de las 16 de Inmigración); `check-links` las verificará cuando existan todas. `/en/immigration/*` tampoco está aún en `routes.ts` (mapa §9.2).
- "Preferimos que lo sepas desde el inicio." es la intro del bloque de exclusiones. Las 4 primeras filas son el bloque fijo (mapa §4, literales, mismo orden); la 5ª es propia de cada página.
- Asilo lleva 3 pasos, 3 FAQ y 3 tarjetas de features (no 4, 5 y 6 como las demás) para que el texto sea mínimo; ver "Desvíos del mapa y del encargo".
- Sin "—", sin "gratis", sin "agendar cita", sin "garantizamos/guarantee", sin precios.
- **Nota técnica: `robots`.** `ServicePageContent` no tiene `robots`. En `asilo.ts` los objetos `es` y `en` llevan `robots: 'noindex,follow'` como propiedad de nivel superior; el tipo se extenderá al implementar (campo opcional `robots?: string` en `src/data/service-page.ts`, pasado por `ServicePage.astro` a `ServiceLayout`, que ya acepta `robots`). Mientras el tipo no cambie, `tsc` marcará esa línea.
- **Nota técnica: anclas y slugs que los tests leen.** `expectLegalCopy` y `expectLegalCopyEn` corren sobre el HTML crudo de `<main>`, así que también leen los `href`. Dos efectos: (1) las tarjetas de `asilo` y `pasaporte-otros-paises` que enlazan a `traducciones-certificadas` / `certified-translations` rompen `certificad` / `certifi` por el slug, aunque el ancla visible sea "Traducciones para inmigración" / "Translations for Immigration"; (2) las páginas EN `pasaporte-americano` y `pasaporte-otros-paises` enlazan a `/en/notary-public/...`, y `notary(?! public)` coincide con el slug "notary-public". Ver B1.

---

## 1. /inmigracion/permiso-trabajo

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgAsesor from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import imgItin from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';

const es: ServicePageContent = {
  title: "Permiso de Trabajo I-765 en Español | Las Vegas",
  description:
    "Te ayudamos a llenar el formulario I-765 de tu solicitud de permiso de trabajo (EAD) con tus datos, en español, en Las Vegas. No somos abogados.",
  breadcrumbLabel: "Solicitud de Permiso de Trabajo (I-765) en Las Vegas",
  service: { name: 'Solicitud de permiso de trabajo (I-765)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Formulario I-765",
    heading: "Solicitud de Permiso de Trabajo (I-765)",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: [
      'El I-765 es el formulario que USCIS usa para pedir un permiso de trabajo (EAD). Te ayudamos a llenarlo con la información y los documentos que tú nos das, en español. Tú decides cada respuesta, revisas todo y firmas.',
      'Esta página es para quien ya sabe que va a pedir su primer permiso de trabajo. No decidimos si tienes derecho a uno ni qué categoría te toca: eso lo indican tus documentos y las instrucciones de USCIS. Preparamos formularios; no somos abogados.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "permiso de trabajo",
    intro: 'Un formulario de inmigración da nervios, sobre todo en otro idioma. Aquí lo llenamos contigo, campo por campo, y te decimos con claridad qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada campo del formulario sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Escribimos lo que tú nos dictas y lo que dicen tus documentos. Tú revisas y firmas.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y los documentos de la lista oficial antes de que firmes.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'No hace falta cita. Si tienes prisa, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus documentos. Te decimos cómo llegar.' },
      { icon: 'pin', title: 'Información oficial a la mano', body: 'Te mostramos dónde están las instrucciones y las tarifas vigentes del formulario en uscis.gov.' },
    ],
  },
  includes: {
    eyebrow: "Antes de venir",
    heading: "Todo lo que incluye",
    headingAccent: "este servicio",
    groups: [
      {
        id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a llenar el formulario I-765 con tus datos' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Revisamos que tengas a la mano el documento que prueba tu base para pedir el permiso, como tu recibo o tu aprobación de USCIS' },
          { text: 'La categoría que pide el formulario la indicas tú, según tus documentos y las instrucciones de USCIS. Nosotros solo la escribimos donde tú nos dices' },
          { text: 'Tú decides cada respuesta, revisas todo y firmas tu formulario' },
          { text: 'Tarjeta de Social Security', href: '/inmigracion/tarjeta-social-security', description: 'Si el formulario lo permite, puedes pedir tu tarjeta en el mismo trámite. Revisa las instrucciones vigentes de USCIS.' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'Según tu caso, las instrucciones del I-765 indican la lista oficial. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Identificación vigente con foto' },
          { text: 'Tu pasaporte, tu visa o tu I-94, según lo que tengas' },
          { text: 'Los documentos migratorios que ya tienes, como recibos o aprobaciones de USCIS (I-797)' },
          { text: 'El documento que prueba tu base para pedir el permiso (la lista oficial está en las instrucciones del I-765)' },
          { text: 'Tu número de Seguro Social y tu número de registro de extranjero (A-Number), si los tienes' },
          { text: 'Las fotos de pasaporte que pida tu caso. No las tomamos en la oficina' },
        ],
      },
      {
        id: 'quien', nav: 'Quién puede usarlo', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que ya saben que van a pedir un permiso de trabajo' },
          { text: 'Quienes ya tienen clara su categoría porque lo dicen sus documentos o su abogado' },
          { text: 'Quienes prefieren llenar el formulario en español, con alguien que les explique cada campo' },
          { text: 'Renovación de permiso de trabajo', href: '/inmigracion/renovacion-permiso-trabajo', description: '¿Ya tienes un permiso y necesitas otro? Esa página es la tuya.' },
          { text: 'Este servicio no es para quien no sabe qué categoría o qué trámite le toca: esa decisión es de un abogado de inmigración o de un representante acreditado por el Departamento de Justicia' },
        ],
      },
      {
        id: 'no-hacemos', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No decidimos qué trámite o formulario te corresponde ni si calificas.' },
          { text: 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.' },
          { text: 'No prometemos resultados, tiempos ni que te aprueben el trámite.' },
          { text: 'No decidimos qué categoría de permiso te corresponde.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada. Trae tu identificación y los documentos migratorios que ya tienes.' },
      { title: 'Llenamos el formulario con tus datos', body: 'Escribimos en el I-765 lo que tú nos dictas y lo que dicen tus documentos. Tú decides cada respuesta.' },
      { title: 'Revisas y firmas', body: 'Lees el formulario completo con calma. Si algo no es correcto, se cambia. Tú firmas; nosotros firmamos solo la sección de quien prepara el formulario.' },
      { title: 'Presentas tú', body: 'Tú presentas tu solicitud a USCIS, como indican sus instrucciones. Los tiempos y las tarifas los publica USCIS en uscis.gov.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Tarjeta de Social Security', body: 'Si ya tienes tu permiso aprobado y necesitas tu tarjeta, te ayudamos a llenar el formulario SS-5.', href: '/inmigracion/tarjeta-social-security', image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' } },
      { title: 'Renovación de permiso de trabajo', body: 'Para quien ya tiene un permiso y necesita pedirlo de nuevo, hay una página aparte.', href: '/inmigracion/renovacion-permiso-trabajo', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" } },
      { title: 'Solicitar ITIN', body: 'Un ITIN no autoriza a trabajar ni es un número de Seguro Social. Si necesitas un ITIN para tus impuestos, mira esta página.', href: '/itin-ein/solicitar-itin', image: { src: imgItin, alt: 'Persona llenando un formulario de solicitud junto a un pasaporte azul, unas llaves y una mochila vino' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Qué es el I-765 y para qué se usa?', a: 'Es el formulario que USCIS usa para pedir un permiso de trabajo, también llamado EAD (Employment Authorization Document). Te ayudamos a llenarlo con tu información. USCIS decide cada solicitud.' },
      { q: '¿Pueden decirme si tengo derecho a un permiso o qué categoría pongo?', a: 'No. El formulario pide un código de categoría y lo que te corresponde lo indican tus documentos y las instrucciones de USCIS. Nosotros no decidimos si calificas ni cuál categoría te toca. Si tienes dudas, habla con un abogado de inmigración o con un representante acreditado por el Departamento de Justicia.' },
      { q: '¿Cuánto tarda y puedo trabajar mientras espero?', a: 'No podemos responderte ninguna de las dos cosas. Los tiempos los publica USCIS en uscis.gov y cambian. Si puedes trabajar mientras esperas depende de tu caso: pregúntalo a un abogado de inmigración o a un representante acreditado por el Departamento de Justicia.' },
      { q: '¿Cómo saco mi Social Security después?', a: 'Según las instrucciones vigentes de USCIS, el formulario puede permitirte pedir tu tarjeta de Social Security en el mismo trámite. Si ya tienes tu permiso y todavía no tienes tu tarjeta, en la página Tarjeta de Social Security te explicamos cómo te ayudamos a llenar el SS-5.' },
      { q: '¿Necesito un abogado?', a: 'Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir). Nosotros solo llenamos el formulario con la información que tú nos das.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Work Permit I-765 (EAD) Form Help | Las Vegas",
  description:
    "We help you fill out Form I-765 for your work permit (EAD) with the details you give us, in Las Vegas. We are not attorneys and give no legal advice.",
  breadcrumbLabel: "Work Permit (I-765) Form Help in Las Vegas",
  service: { name: 'Work permit application (I-765)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Form I-765",
    heading: "Work Permit (I-765)",
    headingAccent: "Form Help in Las Vegas",
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and burgundy notebooks' },
    paragraphs: [
      'Form I-765 is what USCIS uses to request a work permit (EAD). We help you fill it out with the information and documents you give us. You decide every answer, review everything and sign. Service in English and Spanish.',
      'This page is for people who already know they are applying for their first work permit. We do not decide whether you are entitled to one or which category applies: your documents and the USCIS instructions say that. We prepare forms; we are not attorneys.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "work permit form",
    intro: 'An immigration form can be stressful, especially in a second language. We fill it out with you, field by field, and tell you clearly what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain every field of the form in plain language.' },
      { icon: 'support', title: 'You decide every answer', body: 'We write what you tell us and what your documents say. You review and sign.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the fields and the documents on the official list before you sign.' },
      { icon: 'clock', title: 'First come, first served', body: 'No appointment needed. If you are in a hurry, call us before you come.' },
      { icon: 'office', title: 'A real office in Las Vegas', body: 'Come in with your documents. We tell you how to get here.' },
      { icon: 'pin', title: 'Official information at hand', body: 'We show you where the current form instructions and fees are on uscis.gov.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "in this service",
    groups: [
      {
        id: 'incluye', nav: "What's included", title: 'What this service includes',
        items: [
          { text: 'We help you fill out Form I-765 with your details' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'We check that you have the document that supports your request for the permit, such as your USCIS receipt or approval notice' },
          { text: 'You tell us the category the form asks for, based on your documents and the USCIS instructions. We only write it where you tell us' },
          { text: 'You decide every answer, review everything and sign your form' },
          { text: 'Social Security card', href: '/en/immigration/social-security-card', description: 'If the form allows it, you can request your card in the same filing. Check the current USCIS instructions.' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'Depending on your case, the I-765 instructions give the official list. If something is missing, call us before you come.',
        items: [
          { text: 'Valid photo ID' },
          { text: 'Your passport, your visa or your I-94, depending on what you have' },
          { text: 'The immigration documents you already have, such as USCIS receipts or approval notices (I-797)' },
          { text: 'The document that supports your request for the permit (the official list is in the I-765 instructions)' },
          { text: 'Your Social Security number and your Alien Registration Number (A-Number), if you have them' },
          { text: 'Any passport photos your case calls for. We do not take them at the office' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: "Who it's for",
        items: [
          { text: 'People who already know they are applying for a work permit' },
          { text: 'People whose category is already clear because their documents or their attorney say so' },
          { text: 'People who prefer to fill out the form with someone who explains each field' },
          { text: 'Work permit renewal', href: '/en/immigration/work-permit-renewal', description: 'Already have a permit and need another one? That page is yours.' },
          { text: 'This service is not for people who do not know which category or process applies to them: that decision belongs to an immigration attorney or a Department of Justice accredited representative' },
        ],
      },
      {
        id: 'no-hacemos', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not decide which process or form is right for you, or whether you qualify.' },
          { text: 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.' },
          { text: 'We do not promise results, timelines or that your application will be approved.' },
          { text: 'We do not decide which work permit category applies to you.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come in with your documents', body: 'Walk-ins welcome, first come, first served. Bring your ID and the immigration documents you already have.' },
      { title: 'We fill out the form with your details', body: 'We write on the I-765 what you tell us and what your documents say. You decide every answer.' },
      { title: 'You review and sign', body: 'You read the whole form without rushing. If something is wrong, we change it. You sign; we sign only the preparer section.' },
      { title: 'You file it', body: 'You submit your application to USCIS as its instructions say. USCIS publishes the processing times and fees on uscis.gov.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Social Security card', body: 'If your permit is already approved and you need your card, we help you fill out Form SS-5.', href: '/en/immigration/social-security-card', image: { src: imgDocumentos, alt: 'Hands on some documents on a table next to two closed passports, a dictionary and an open burgundy suitcase' } },
      { title: 'Work permit renewal', body: 'For people who already have a permit and need to request it again, there is a separate page.', href: '/en/immigration/work-permit-renewal', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" } },
      { title: 'Apply for an ITIN', body: 'An ITIN does not authorize you to work and is not a Social Security number. If you need an ITIN for your taxes, see this page.', href: '/en/itin-ein/itin-application', image: { src: imgItin, alt: 'Person filling out an application form next to a blue passport, a set of keys and a wine-colored backpack' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'What is Form I-765 and what is it for?', a: 'It is the form USCIS uses to request a work permit, also called an EAD (Employment Authorization Document). We help you fill it out with your information. USCIS decides each application.' },
      { q: 'Can you tell me if I am entitled to a permit or which category to choose?', a: 'No. The form asks for a category code, and what applies to you is shown by your documents and the USCIS instructions. We do not decide whether you qualify or which category fits. If you have doubts, talk with an immigration attorney or a Department of Justice accredited representative.' },
      { q: 'How long does it take, and can I work while I wait?', a: 'We cannot answer either one. USCIS publishes processing times on uscis.gov and they change. Whether you can work while you wait depends on your case: ask an immigration attorney or a Department of Justice accredited representative.' },
      { q: 'How do I get my Social Security card afterward?', a: 'According to the current USCIS instructions, the form may let you request your Social Security card in the same filing. If you already have your permit and no card yet, our Social Security card page explains how we help you fill out Form SS-5.' },
      { q: 'Do I need an attorney?', a: 'If you are not sure which process applies to you, or you have a criminal record, a removal order, a prior denial or questions about your status, talk first with an immigration attorney or a Department of Justice accredited representative (official list at justice.gov/eoir). We only fill out the form with the information you give us.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

---

## 2. /inmigracion/renovacion-permiso-trabajo

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgAsesor from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';

const es: ServicePageContent = {
  title: "Renovar Permiso de Trabajo en Español | Las Vegas",
  description:
    "Te ayudamos a llenar el I-765 para renovar tu permiso de trabajo (EAD), en español, en Las Vegas. Pídelo con tiempo. No somos abogados ni damos asesoría legal.",
  breadcrumbLabel: "Renovación de Permiso de Trabajo (I-765) en Las Vegas",
  service: { name: 'Renovación de permiso de trabajo (I-765)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Formulario I-765",
    heading: "Renovación de Permiso de Trabajo (I-765)",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: [
      'Si tu permiso de trabajo (EAD) está por vencer, el I-765 es el formulario que USCIS usa para pedir uno nuevo. Te ayudamos a llenarlo con tus datos y los de tu permiso actual, en español. Tú decides cada respuesta, revisas todo y firmas.',
      'El plazo oficial de USCIS es pedirlo hasta 6 meses antes de que venza. En la mayoría de los casos, USCIS dejó de extender automáticamente el permiso mientras esperas: no cuentes con eso y pídelo cuanto antes. Revisa la regla vigente en uscis.gov.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para",
    headingAccent: "renovar tu permiso",
    intro: 'Pedir tu permiso con tiempo importa. Te ayudamos a llenar el formulario con calma, sin tecnicismos, y te decimos con claridad qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada campo del formulario sin tecnicismos.' },
      { icon: 'support', title: 'Copiamos los datos de tu permiso', body: 'Tomamos del permiso que ya tienes lo que ahí aparece. Tú revisas todo antes de firmar.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y los documentos de la lista oficial antes de que firmes.' },
      { icon: 'clock', title: 'Con tiempo', body: 'El plazo oficial es hasta 6 meses antes de que venza. Si ya estás dentro de ese plazo, ven cuanto antes.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu permiso y tus documentos. Te atendemos por orden de llegada.' },
      { icon: 'pin', title: 'Información oficial a la mano', body: 'Te mostramos dónde están las instrucciones y las tarifas vigentes del formulario en uscis.gov.' },
    ],
  },
  includes: {
    eyebrow: "Antes de venir",
    heading: "Todo lo que incluye",
    headingAccent: "este servicio",
    groups: [
      {
        id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a llenar el formulario I-765 con tus datos' },
          { text: 'Copiamos de tu permiso actual los datos que ya aparecen en él, incluida la categoría. No decidimos si sigue siendo la que te corresponde' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta, revisas todo y firmas tu formulario' },
          { text: 'Te decimos que el plazo oficial de USCIS es hasta 6 meses antes de que venza tu permiso, y dónde ver la regla vigente en uscis.gov' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'Según tu caso, las instrucciones del I-765 indican la lista oficial. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu permiso de trabajo actual, por los dos lados' },
          { text: 'Identificación vigente con foto' },
          { text: 'Tu pasaporte y los documentos migratorios que ya tienes, como recibos o aprobaciones de USCIS (I-797)' },
          { text: 'Tu número de USCIS o de registro de extranjero (A-Number), que aparece en tu permiso' },
          { text: 'Las fotos de pasaporte que pida USCIS para tu caso. No las tomamos en la oficina' },
          { text: 'Cualquier carta que USCIS te haya enviado' },
        ],
      },
      {
        id: 'quien', nav: 'Quién puede usarlo', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que ya tienen un permiso de trabajo y saben que van a pedir otro' },
          { text: 'Quienes prefieren llenar el formulario en español, con alguien que les explique cada campo' },
          { text: 'Solicitud de permiso de trabajo', href: '/inmigracion/permiso-trabajo', description: '¿Es tu primer permiso? Ve a esta página.' },
          { text: 'Renovación de DACA', href: '/inmigracion/renovacion-daca', description: 'Si tu permiso es de DACA, la renovación incluye el permiso y tiene su propia página.' },
          { text: 'Este servicio no es para quien ya tiene el permiso vencido ni para quien no sabe qué trámite le toca: habla antes con un abogado de inmigración o con un representante acreditado por el Departamento de Justicia' },
        ],
      },
      {
        id: 'no-hacemos', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No decidimos qué trámite o formulario te corresponde ni si calificas.' },
          { text: 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.' },
          { text: 'No prometemos resultados, tiempos ni que te aprueben el trámite.' },
          { text: 'No decidimos si te corresponde una extensión automática ni qué pasa con tu empleo.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tu permiso actual', body: 'Te atendemos por orden de llegada. Trae tu permiso, tu identificación y tus documentos migratorios.' },
      { title: 'Llenamos el formulario con tus datos', body: 'Escribimos en el I-765 lo que tú nos dictas y lo que aparece en tu permiso actual. Tú decides cada respuesta.' },
      { title: 'Revisas y firmas', body: 'Lees el formulario completo con calma. Si algo no es correcto, se cambia. Tú firmas; nosotros firmamos solo la sección de quien prepara el formulario.' },
      { title: 'Presentas tú, con tiempo', body: 'Tú presentas tu solicitud a USCIS, como indican sus instrucciones. Los tiempos y las tarifas los publica USCIS en uscis.gov.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Solicitud de permiso de trabajo', body: 'Para quien pide su primer permiso de trabajo, con el formulario I-765.', href: '/inmigracion/permiso-trabajo', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
      { title: 'Renovación de DACA', body: 'La renovación de DACA incluye el permiso de trabajo y se hace en su propia página.', href: '/inmigracion/renovacion-daca', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" } },
      { title: 'Tarjeta de Social Security', body: 'Si tu permiso ya fue aprobado y necesitas tu tarjeta, te ayudamos a llenar el formulario SS-5.', href: '/inmigracion/tarjeta-social-security', image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuándo debo pedir la renovación?', a: 'El plazo oficial de USCIS es hasta 6 meses antes de que venza tu permiso. Pídela cuanto antes: USCIS decide los tiempos y no podemos prometerlos.' },
      { q: '¿Sigo trabajando mientras USCIS responde?', a: 'No podemos responderte eso. USCIS dejó de extender automáticamente muchos permisos de trabajo cuando se pide la renovación, y la regla vigente está en uscis.gov. Habla con tu empleador y con un abogado de inmigración o un representante acreditado por el Departamento de Justicia.' },
      { q: '¿Qué datos copian de mi permiso actual?', a: 'Tu nombre, tu número de USCIS (A-Number) y la categoría que aparece en la tarjeta, entre otros. Los copiamos tal como están en tu permiso y tú los revisas antes de firmar. No decidimos si esa categoría sigue siendo la que te corresponde.' },
      { q: '¿Qué pasa si mi permiso ya se venció?', a: 'USCIS tiene reglas distintas para esos casos y no podemos decirte qué hacer. Habla cuanto antes con un abogado de inmigración o con un representante acreditado por el Departamento de Justicia.' },
      { q: '¿Necesito un abogado?', a: 'Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir). Nosotros solo llenamos el formulario con la información que tú nos das.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Work Permit Renewal (EAD) Form Help | Las Vegas",
  description:
    "We help you fill out Form I-765 to renew your work permit (EAD), in Las Vegas. Apply early. We are not attorneys and give no legal advice.",
  breadcrumbLabel: "Work Permit Renewal (I-765) Form Help in Las Vegas",
  service: { name: 'Work permit renewal (I-765)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Form I-765",
    heading: "Work Permit Renewal (I-765)",
    headingAccent: "Form Help in Las Vegas",
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and burgundy notebooks' },
    paragraphs: [
      'If your work permit (EAD) is about to expire, Form I-765 is what USCIS uses to request a new one. We help you fill it out with your details and those on your current permit. You decide every answer, review everything and sign. Service in English and Spanish.',
      'USCIS says you can apply up to 6 months before your permit expires. In most cases, USCIS no longer automatically extends your permit while you wait: do not count on it, and apply as early as you can. Check the current rule on uscis.gov.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us to",
    headingAccent: "renew your permit",
    intro: 'Applying early matters. We help you fill out the form without rushing, in plain language, and tell you clearly what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain every field of the form in plain language.' },
      { icon: 'support', title: 'We copy the details from your permit', body: 'We take what already appears on the permit you have. You review everything before you sign.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the fields and the documents on the official list before you sign.' },
      { icon: 'clock', title: 'Apply early', body: 'The official window opens 6 months before your permit expires. If you are already inside it, come in as soon as you can.' },
      { icon: 'office', title: 'A real office in Las Vegas', body: 'Come in with your permit and your documents. Walk-ins welcome, first come, first served.' },
      { icon: 'pin', title: 'Official information at hand', body: 'We show you where the current form instructions and fees are on uscis.gov.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "in this service",
    groups: [
      {
        id: 'incluye', nav: "What's included", title: 'What this service includes',
        items: [
          { text: 'We help you fill out Form I-765 with your details' },
          { text: 'We copy from your current permit the details already printed on it, including the category. We do not decide whether it is still the one that applies to you' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer, review everything and sign your form' },
          { text: 'We tell you that USCIS lets you apply up to 6 months before your permit expires, and where to see the current rule on uscis.gov' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'Depending on your case, the I-765 instructions give the official list. If something is missing, call us before you come.',
        items: [
          { text: 'Your current work permit, front and back' },
          { text: 'Valid photo ID' },
          { text: 'Your passport and the immigration documents you already have, such as USCIS receipts or approval notices (I-797)' },
          { text: 'Your USCIS or Alien Registration Number (A-Number), printed on your permit' },
          { text: 'Any passport photos USCIS calls for in your case. We do not take them at the office' },
          { text: 'Any letter USCIS has sent you' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: "Who it's for",
        items: [
          { text: 'People who already have a work permit and know they are applying for another one' },
          { text: 'People who prefer to fill out the form with someone who explains each field' },
          { text: 'Work permit application', href: '/en/immigration/work-permit', description: 'Is this your first permit? Go to this page.' },
          { text: 'DACA renewal', href: '/en/immigration/daca-renewal', description: 'If your permit is a DACA permit, the renewal includes it and has its own page.' },
          { text: 'This service is not for people whose permit has already expired or who do not know which process applies to them: talk first with an immigration attorney or a Department of Justice accredited representative' },
        ],
      },
      {
        id: 'no-hacemos', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not decide which process or form is right for you, or whether you qualify.' },
          { text: 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.' },
          { text: 'We do not promise results, timelines or that your application will be approved.' },
          { text: 'We do not decide whether an automatic extension applies to you or what happens with your job.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come in with your current permit', body: 'Walk-ins welcome, first come, first served. Bring your permit, your ID and your immigration documents.' },
      { title: 'We fill out the form with your details', body: 'We write on the I-765 what you tell us and what appears on your current permit. You decide every answer.' },
      { title: 'You review and sign', body: 'You read the whole form without rushing. If something is wrong, we change it. You sign; we sign only the preparer section.' },
      { title: 'You file it, early', body: 'You submit your application to USCIS as its instructions say. USCIS publishes the processing times and fees on uscis.gov.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Work permit application', body: 'For people requesting their first work permit, with Form I-765.', href: '/en/immigration/work-permit', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with a sign on the glass" } },
      { title: 'DACA renewal', body: 'A DACA renewal includes the work permit and has its own page.', href: '/en/immigration/daca-renewal', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" } },
      { title: 'Social Security card', body: 'If your permit is already approved and you need your card, we help you fill out Form SS-5.', href: '/en/immigration/social-security-card', image: { src: imgDocumentos, alt: 'Hands on some documents on a table next to two closed passports, a dictionary and an open burgundy suitcase' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'When should I apply to renew?', a: 'USCIS says you can apply up to 6 months before your permit expires. Apply as early as you can: USCIS decides the timing and we cannot promise it.' },
      { q: 'Can I keep working while USCIS reviews my application?', a: 'We cannot answer that. USCIS stopped automatically extending many work permits when a renewal is filed, and the current rule is on uscis.gov. Talk with your employer and with an immigration attorney or a Department of Justice accredited representative.' },
      { q: 'What details do you copy from my current permit?', a: 'Your name, your USCIS number (A-Number) and the category printed on the card, among others. We copy them as they appear on your permit and you review them before you sign. We do not decide whether that category is still the one that applies to you.' },
      { q: 'What if my permit has already expired?', a: 'USCIS has different rules for those cases and we cannot tell you what to do. Talk as soon as you can with an immigration attorney or a Department of Justice accredited representative.' },
      { q: 'Do I need an attorney?', a: 'If you are not sure which process applies to you, or you have a criminal record, a removal order, a prior denial or questions about your status, talk first with an immigration attorney or a Department of Justice accredited representative (official list at justice.gov/eoir). We only fill out the form with the information you give us.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

---

## 3. /inmigracion/asilo (`noindex,follow`)

Texto mínimo y prudente por decisión del usuario. No ataca ninguna keyword. Va fuera del sitemap (duda E16). Las tarjetas son traducciones, otros formularios y contacto, sin otro trámite migratorio (mapa §1.9).

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgAsesor from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import imgContacta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  // robots: propiedad nueva de nivel superior; el tipo ServicePageContent se extiende al implementar.
  robots: 'noindex,follow',
  title: "Solicitud de Asilo I-589 | Las Vegas",
  description:
    "Llenamos el I-589 con la información que tú nos das. Te recomendamos un abogado de inmigración o un representante acreditado. No somos abogados.",
  breadcrumbLabel: "Solicitud de Asilo (I-589) en Las Vegas",
  service: { name: 'Solicitud de asilo (I-589)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Formulario I-589",
    heading: "Solicitud de Asilo (I-589)",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: [
      'Llenamos el formulario I-589 con la información que tú nos das. Tú escribes tu historia con tus palabras: no la redactamos ni la mejoramos.',
      'Te recomendamos fuertemente que hables con un abogado de inmigración o con un representante acreditado por el Departamento de Justicia antes de presentar tu solicitud. Un error en este trámite puede tener consecuencias graves. No somos abogados.',
    ],
  },
  features: {
    eyebrow: "Cómo te ayudamos",
    heading: "Lo que sí hacemos",
    headingAccent: "y lo que no",
    intro: 'Este es un trámite delicado. Por eso somos claros desde el inicio sobre el alcance de nuestra ayuda.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'En español', body: 'Te explicamos los campos del formulario sin tecnicismos.' },
      { icon: 'support', title: 'Con la información que tú nos das', body: 'Escribimos tus datos de identificación y los de tu familia, tal como tú nos los dictas.' },
      { icon: 'idcard', title: 'Revisamos que no falte ningún campo', body: 'Repasamos el formulario antes de que lo revises con tu abogado o representante.' },
    ],
  },
  includes: {
    eyebrow: "Antes de venir",
    heading: "Todo lo que incluye",
    headingAccent: "este servicio",
    groups: [
      {
        id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
        items: [
          { text: 'Llenamos los datos de identificación y de tu familia que tú nos dictas' },
          { text: 'Revisamos que no falte ningún campo del formulario' },
          { text: 'Lo que cuentas sobre tu caso lo escribes tú, con tus palabras. No lo escribimos ni sugerimos qué decir' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu pasaporte o un documento de identidad' },
          { text: 'Los documentos de viaje y de estancia en Estados Unidos que ya tengas' },
          { text: 'Los datos de tus familiares que el formulario pide' },
        ],
      },
      {
        id: 'plazo', nav: 'Plazo de un año', title: 'Plazo de un año',
        items: [
          { text: 'USCIS indica que normalmente se debe presentar el I-589 dentro del primer año de tu última llegada a Estados Unidos, con excepciones' },
          { text: 'No podemos decirte si estás a tiempo ni si una excepción te aplica' },
          { text: 'Revisa los detalles en uscis.gov o habla con un abogado de inmigración o con un representante acreditado por el Departamento de Justicia' },
        ],
      },
      {
        id: 'no-hacemos', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No decidimos qué trámite o formulario te corresponde ni si calificas.' },
          { text: 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.' },
          { text: 'No prometemos resultados, tiempos ni que te aprueben el trámite.' },
          { text: 'No decidimos si debes pedir asilo ni escribimos tu declaración.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llegas con tus datos', body: 'Te atendemos por orden de llegada. Trae tu identificación y tus documentos de viaje.' },
      { title: 'Llenamos el formulario con lo que tú nos das', body: 'Escribimos tus datos tal como tú nos los dictas. Lo que cuentas sobre tu caso lo escribes tú.' },
      { title: 'Lo revisas con tu abogado o representante', body: 'Te recomendamos revisar el formulario con un abogado de inmigración o un representante acreditado antes de firmar y presentar.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Traducciones para inmigración', body: 'Traducción completa al inglés de tus documentos para USCIS.', href: '/inmigracion/traducciones-certificadas', image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' } },
      { title: 'Formularios de inmigración', body: 'Te ayudamos a llenar otros formularios que ya tengas definidos.', href: '/inmigracion/formularios-inmigracion', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" } },
      { title: 'Contáctanos', body: 'Llámanos o escríbenos si tienes preguntas antes de venir a la oficina.', href: '/contacto', image: { src: imgContacta, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Necesito un abogado?', a: 'Te lo recomendamos fuertemente. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir). Nosotros solo llenamos el formulario con la información que tú nos das.' },
      { q: '¿Pueden escribir mi historia?', a: 'No. No escribimos, mejoramos ni sugerimos nada de tu declaración. Tú la cuentas con tus palabras, y un abogado o un representante acreditado puede orientarte sobre ella.' },
      { q: '¿Pueden decirme si califico?', a: 'No. No decidimos si debes presentar esta solicitud ni si cumples los requisitos: eso es asesoría legal y solo la dan abogados y representantes acreditados.' },
    ],
  },
};

const en: ServicePageContent = {
  // robots: new top-level property; the ServicePageContent type is extended at implementation.
  robots: 'noindex,follow',
  title: "Asylum Application I-589 Form Help | Las Vegas",
  description:
    "We fill out Form I-589 with what you tell us. We strongly recommend an immigration attorney or a DOJ-accredited representative. We are not attorneys.",
  breadcrumbLabel: "Asylum Application (I-589) Form Help in Las Vegas",
  service: { name: 'Asylum application (I-589)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Form I-589",
    heading: "Asylum Application (I-589)",
    headingAccent: "Form Help in Las Vegas",
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and burgundy notebooks' },
    paragraphs: [
      'We fill out Form I-589 with the information you give us. You write your story in your own words: we do not draft it or improve it. Service in English and Spanish.',
      'We strongly recommend that you talk with an immigration attorney or a Department of Justice accredited representative before you file your application. A mistake in this process can have serious consequences. We are not attorneys.',
    ],
  },
  features: {
    eyebrow: "How we help",
    heading: "What we do",
    headingAccent: "and what we do not",
    intro: 'This is a sensitive process. That is why we are clear from the start about the limits of our help.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'In English and Spanish', body: 'We explain the fields of the form in plain language.' },
      { icon: 'support', title: 'With the information you give us', body: 'We write your identification details and your family details exactly as you tell us.' },
      { icon: 'idcard', title: 'We check no field is missing', body: 'We go over the form before you review it with your attorney or representative.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "in this service",
    groups: [
      {
        id: 'incluye', nav: "What's included", title: 'What this service includes',
        items: [
          { text: 'We fill in the identification and family details that you dictate to us' },
          { text: 'We check that no field of the form is missing' },
          { text: 'What you say about your case, you write yourself, in your own words. We do not write it or suggest what to say' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'If something is missing, call us before you come.',
        items: [
          { text: 'Your passport or an identity document' },
          { text: 'The travel documents and proof of stay in the United States that you already have' },
          { text: 'The details of your relatives that the form asks for' },
        ],
      },
      {
        id: 'plazo', nav: 'One-year deadline', title: 'One-year deadline',
        items: [
          { text: 'USCIS states that Form I-589 should normally be filed within one year of your last arrival in the United States, with exceptions' },
          { text: 'We cannot tell you whether you are on time or whether an exception applies to you' },
          { text: 'Check the details on uscis.gov or talk with an immigration attorney or a Department of Justice accredited representative' },
        ],
      },
      {
        id: 'no-hacemos', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not decide which process or form is right for you, or whether you qualify.' },
          { text: 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.' },
          { text: 'We do not promise results, timelines or that your application will be approved.' },
          { text: 'We do not decide whether you should apply for asylum, and we do not write your statement.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'You come in with your details', body: 'Walk-ins welcome, first come, first served. Bring your ID and your travel documents.' },
      { title: 'We fill out the form with what you give us', body: 'We write your details exactly as you tell us. What you say about your case, you write yourself.' },
      { title: 'You review it with your attorney or representative', body: 'We recommend reviewing the form with an immigration attorney or an accredited representative before you sign and file.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Translations for Immigration', body: 'Complete English translations of your documents for USCIS.', href: '/en/immigration/certified-translations', image: { src: imgDocumentos, alt: 'Hands on some documents on a table next to two closed passports, a dictionary and an open burgundy suitcase' } },
      { title: 'Immigration forms', body: 'We help you fill out other forms that you have already identified.', href: '/en/immigration/immigration-forms', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" } },
      { title: 'Contact us', body: 'Call or write to us if you have questions before you come to the office.', href: '/en/contact', image: { src: imgContacta, alt: "Data's & Multiservices advisor in a gray suit sitting at his desk in the office" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Do I need an attorney?', a: 'We strongly recommend one. If you are not sure which process applies to you, or you have a criminal record, a removal order, a prior denial or questions about your status, talk first with an immigration attorney or a Department of Justice accredited representative (official list at justice.gov/eoir). We only fill out the form with the information you give us.' },
      { q: 'Can you write my story?', a: 'No. We do not write, improve or suggest anything for your statement. You tell it in your own words, and an attorney or an accredited representative can advise you on it.' },
      { q: 'Can you tell me if I qualify?', a: 'No. We do not decide whether you should file this application or whether you meet the requirements: that is legal advice, and only attorneys and accredited representatives can give it.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

---

## 4. /inmigracion/pasaporte-americano

Supuesto de la duda C6: no somos una oficina autorizada por el Departamento de Estado para aceptar solicitudes (passport acceptance facility) y no tomamos fotos. Llenamos el formulario y decimos dónde presentarlo; no firmamos ni presentamos nada.

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgTramites from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import imgAsesor from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';

const es: ServicePageContent = {
  title: "Pasaporte Americano en Español | Las Vegas",
  description:
    "Te ayudamos a llenar tu solicitud de pasaporte americano (DS-11 o DS-82) y te decimos dónde presentarla, en español, en Las Vegas. No somos abogados.",
  breadcrumbLabel: "Pasaporte Americano en Las Vegas",
  service: { name: 'Pasaporte americano', serviceType: 'Passport application form preparation' },
  hero: {
    eyebrow: "Formularios DS-11 y DS-82",
    heading: "Pasaporte Americano",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
    paragraphs: [
      'El pasaporte americano lo emite el Departamento de Estado. Nosotros no somos parte del gobierno: te ayudamos a llenar el formulario DS-11 o DS-82 con tus datos, en español, y te decimos dónde presentarlo.',
      'Cuál de los dos formularios te toca lo indica el Departamento de Estado en travel.state.gov. El DS-11 se presenta en persona en una oficina autorizada y no se firma hasta estar frente al agente. No tomamos fotos de pasaporte ni recibimos tu solicitud.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "pasaporte americano",
    intro: 'Un error en el formulario puede retrasar tu viaje. Aquí lo llenamos contigo con calma y te decimos con claridad qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada campo del formulario sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Escribimos lo que tú nos dictas y lo que dicen tus documentos. Tú revisas todo.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y los documentos de la lista oficial antes de que salgas de la oficina.' },
      { icon: 'pin', title: 'Te decimos dónde presentarlo', body: 'Te explicamos que se presenta en una oficina autorizada por el Departamento de Estado.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'No hace falta cita con nosotros. Si tienes prisa, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus documentos. Te decimos cómo llegar.' },
    ],
  },
  includes: {
    eyebrow: "Antes de venir",
    heading: "Todo lo que incluye",
    headingAccent: "este servicio",
    groups: [
      {
        id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a llenar con tus datos el formulario que el Departamento de Estado indica para ti, DS-11 o DS-82. Cuál te toca lo dice su sitio, no nosotros' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Te decimos dónde presentar tu solicitud: una oficina autorizada por el Departamento de Estado (passport acceptance facility)' },
          { text: 'Tú decides cada respuesta y revisas todo. Si es el DS-11, lo firmas frente al agente de la oficina autorizada' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'La lista oficial está en travel.state.gov. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Una prueba de ciudadanía de las que pide el Departamento de Estado' },
          { text: 'Identificación vigente con foto' },
          { text: 'Tu pasaporte anterior, si ya tuviste uno' },
          { text: 'Los datos que pide el formulario, como tu domicilio, tus datos de contacto y, si el formulario los pide, los de tus padres' },
          { text: 'Las fotos de pasaporte que pide el Departamento de Estado. No las tomamos en la oficina' },
        ],
      },
      {
        id: 'quien', nav: 'Quién puede usarlo', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Ciudadanos estadounidenses que necesitan su primer pasaporte, o pedirlo de nuevo o reponerlo' },
          { text: 'Quienes ya saben cuál formulario les toca porque lo indica el sitio del Departamento de Estado' },
          { text: 'Pasaporte de tu país de origen', href: '/inmigracion/pasaporte-otros-paises', description: '¿Necesitas el pasaporte de otro país? Lo emite tu consulado y tiene su propia página.' },
          { text: 'Este servicio no es para resolver dudas sobre tu ciudadanía: para eso habla con un abogado de inmigración o con un representante acreditado por el Departamento de Justicia' },
        ],
      },
      {
        id: 'no-hacemos', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No decidimos qué trámite o formulario te corresponde ni si calificas.' },
          { text: 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.' },
          { text: 'No prometemos resultados, tiempos ni que te aprueben el trámite.' },
          { text: 'No tomamos fotos de pasaporte ni recibimos tu solicitud: se presenta en una oficina autorizada por el Departamento de Estado.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada. Trae tu identificación y tu prueba de ciudadanía.' },
      { title: 'Llenamos el formulario con tus datos', body: 'Escribimos lo que tú nos dictas en el DS-11 o el DS-82, el que el Departamento de Estado indique para ti.' },
      { title: 'Revisas con calma', body: 'Lees el formulario completo. Si algo no es correcto, se cambia. Nosotros no firmamos por ti.' },
      { title: 'Presentas en una oficina autorizada', body: 'Te decimos dónde. Si es el DS-11, lo firmas frente al agente. Las tarifas y los tiempos los publica travel.state.gov.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Solicitud de ciudadanía americana (N-400)', body: 'Para quien ya decidió naturalizarse y necesita ayuda con el formulario.', href: '/inmigracion/ciudadania-americana', image: { src: imgTramites, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' } },
      { title: 'Pasaporte de tu país de origen', body: 'El pasaporte de otro país lo emite tu consulado. Esa página es la tuya.', href: '/inmigracion/pasaporte-otros-paises', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" } },
      { title: 'Permiso de salida para menores', body: 'Si tu hijo va a viajar sin uno de sus padres, se firma el permiso ante notary public.', href: '/notary-public/permiso-salida-menores', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿DS-11 o DS-82?', a: 'Lo indica el Departamento de Estado en travel.state.gov. En general, el DS-11 se presenta en persona y el DS-82 puede enviarse por correo o en línea si cumples los requisitos de ese sitio. No decidimos cuál te toca: te ayudamos a llenar el que el sitio oficial te indique.' },
      { q: '¿Dónde presento mi solicitud?', a: 'El DS-11 se presenta en persona en una oficina autorizada por el Departamento de Estado (passport acceptance facility). Nosotros no somos esa oficina y no recibimos tu solicitud. El DS-82, si te corresponde, se envía como indica el Departamento de Estado.' },
      { q: '¿Qué documentos suelen pedir?', a: 'Una prueba de ciudadanía, una identificación con foto y las fotos de pasaporte que indica el Departamento de Estado. La lista oficial está en travel.state.gov. Te ayudamos a revisar que no falte nada.' },
      { q: '¿Cuánto tarda y cuánto cuesta?', a: 'No podemos decírtelo: los tiempos y las tarifas los publica el Departamento de Estado en travel.state.gov y cambian.' },
      { q: '¿Y el pasaporte de mi hijo, o si tengo dudas sobre mi ciudadanía?', a: 'Para menores, el Departamento de Estado tiene requisitos propios sobre quién debe firmar o estar presente: revisa los detalles en travel.state.gov. Si tienes dudas sobre tu ciudadanía, antecedentes, una orden de deportación o una negativa anterior, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).' },
    ],
  },
};

const en: ServicePageContent = {
  title: "U.S. Passport Application Help | Las Vegas",
  description:
    "We help you fill out your U.S. passport application (DS-11 or DS-82) and tell you where to submit it, in Las Vegas. We are not the State Department.",
  breadcrumbLabel: "U.S. Passport Application Help in Las Vegas",
  service: { name: 'U.S. passport', serviceType: 'Passport application form preparation' },
  hero: {
    eyebrow: "Forms DS-11 and DS-82",
    heading: "U.S. Passport",
    headingAccent: "Application Help in Las Vegas",
    image: { src: heroImg, alt: 'Hands on some documents on a table next to two closed passports, a dictionary and an open burgundy suitcase' },
    paragraphs: [
      'The U.S. passport is issued by the State Department. We are not part of the government: we help you fill out Form DS-11 or DS-82 with your details and tell you where to submit it. Service in English and Spanish.',
      'Which of the two forms applies to you is shown by the State Department at travel.state.gov. Form DS-11 is submitted in person at an authorized office and is not signed until you are in front of the agent. We do not take passport photos and we do not accept your application.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "U.S. passport",
    intro: 'A mistake on the form can delay your trip. We fill it out with you without rushing and tell you clearly what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain every field of the form in plain language.' },
      { icon: 'support', title: 'You decide every answer', body: 'We write what you tell us and what your documents say. You review everything.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the fields and the documents on the official list before you leave the office.' },
      { icon: 'pin', title: 'We tell you where to submit it', body: 'We explain that it is submitted at an office authorized by the State Department.' },
      { icon: 'clock', title: 'First come, first served', body: 'No appointment needed with us. If you are in a hurry, call us before you come.' },
      { icon: 'office', title: 'A real office in Las Vegas', body: 'Come in with your documents. We tell you how to get here.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "in this service",
    groups: [
      {
        id: 'incluye', nav: "What's included", title: 'What this service includes',
        items: [
          { text: 'We help you fill out, with your details, the form the State Department indicates for you, DS-11 or DS-82. Its website says which one applies, not us' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'We tell you where to submit your application: an office authorized by the State Department (a passport acceptance facility)' },
          { text: 'You decide every answer and review everything. If it is Form DS-11, you sign it in front of the agent at the authorized office' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'The official list is on travel.state.gov. If something is missing, call us before you come.',
        items: [
          { text: 'Proof of citizenship of the kind the State Department asks for' },
          { text: 'Valid photo ID' },
          { text: 'Your previous passport, if you have had one' },
          { text: 'The details the form asks for, such as your address, your contact details and, if the form asks, your parents' details' },
          { text: 'The passport photos the State Department requires. We do not take them at the office' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: "Who it's for",
        items: [
          { text: 'U.S. citizens who need a first passport, or need to request one again or replace it' },
          { text: 'People who already know which form applies because the State Department website says so' },
          { text: 'Foreign passport', href: '/en/immigration/foreign-passport', description: 'Need a passport from another country? Your consulate issues it, and it has its own page.' },
          { text: 'This service is not for answering questions about your citizenship: for that, talk with an immigration attorney or a Department of Justice accredited representative' },
        ],
      },
      {
        id: 'no-hacemos', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not decide which process or form is right for you, or whether you qualify.' },
          { text: 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.' },
          { text: 'We do not promise results, timelines or that your application will be approved.' },
          { text: 'We do not take passport photos or accept your application: it is submitted at an office authorized by the State Department.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come in with your documents', body: 'Walk-ins welcome, first come, first served. Bring your ID and your proof of citizenship.' },
      { title: 'We fill out the form with your details', body: 'We write what you tell us on Form DS-11 or DS-82, whichever the State Department indicates for you.' },
      { title: 'You review it carefully', body: 'You read the whole form. If something is wrong, we change it. We do not sign for you.' },
      { title: 'You submit at an authorized office', body: 'We tell you where. If it is Form DS-11, you sign it in front of the agent. travel.state.gov publishes the fees and processing times.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'U.S. citizenship application (N-400)', body: 'For people who have already decided to naturalize and need help with the form.', href: '/en/immigration/us-citizenship', image: { src: imgTramites, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and burgundy notebooks' } },
      { title: 'Foreign passport', body: 'A passport from another country is issued by your consulate. That page is yours.', href: '/en/immigration/foreign-passport', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" } },
      { title: 'Minor travel permit', body: 'If your child will travel without one of the parents, the permit is signed before a notary public.', href: '/en/notary-public/minor-travel-permit', image: { src: imgPoderes, alt: 'Hands signing a document on a burgundy folder while another person holds the sheet, with a stamp on the desk' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'DS-11 or DS-82?', a: 'The State Department says which one at travel.state.gov. In general, Form DS-11 is submitted in person and Form DS-82 can be sent by mail or online if you meet the requirements on that site. We do not decide which one applies to you: we help you fill out the one the official site indicates.' },
      { q: 'Where do I submit my application?', a: 'Form DS-11 is submitted in person at an office authorized by the State Department (a passport acceptance facility). We are not that office and we do not accept your application. Form DS-82, if it applies to you, is sent as the State Department directs.' },
      { q: 'What documents do they usually ask for?', a: 'Proof of citizenship, a photo ID and the passport photos the State Department specifies. The official list is on travel.state.gov. We help you check that nothing is missing.' },
      { q: 'How long does it take and how much does it cost?', a: 'We cannot tell you: the State Department publishes processing times and fees on travel.state.gov, and they change.' },
      { q: 'What about my child\'s passport, or if I have doubts about my citizenship?', a: 'For minors, the State Department has its own requirements about who must sign or be present: check the details on travel.state.gov. If you have questions about your citizenship, a criminal record, a removal order or a prior denial, talk first with an immigration attorney or a Department of Justice accredited representative (official list at justice.gov/eoir).' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

---

## 5. /inmigracion/pasaporte-otros-paises

Supuesto de la duda C7: formularios y requisitos "según tu país"; la cita se pide en el consulado; sin doble nacionalidad; sin nombrar consulados.

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgApostillas from '../../assets/images/megamenu/datamultiservices-notary-apostillas.webp';
import imgAsesor from '../../assets/images/office/datamultiservices-asesor-oficina.webp';

const es: ServicePageContent = {
  title: "Pasaporte de tu País de Origen | Las Vegas",
  description:
    "Te ayudamos con los formularios y requisitos del pasaporte de tu país de origen, que emite tu consulado, en español, en Las Vegas. No somos el consulado.",
  breadcrumbLabel: "Pasaporte de tu País de Origen en Las Vegas",
  service: { name: 'Pasaporte de tu país de origen', serviceType: 'Foreign passport form preparation' },
  hero: {
    eyebrow: "Pasaporte de otro país",
    heading: "Pasaporte de tu País de Origen",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
    paragraphs: [
      'El pasaporte de tu país de origen lo emite tu consulado, no nosotros ni el gobierno de Estados Unidos. Te ayudamos a revisar los requisitos que publica tu consulado y a llenar los formularios que pide, con tus datos y en español.',
      'Cada consulado decide qué documentos pide, cuándo atiende y si acepta tu solicitud. Antes de venir, revisa el sitio de tu consulado. Si tienes dudas, llámanos.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para el pasaporte de",
    headingAccent: "tu país",
    intro: 'Cada consulado pide cosas distintas y es fácil equivocarse. Te ayudamos a llegar con todo listo y te decimos con claridad qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada campo del formulario sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Escribimos lo que tú nos dictas y lo que dicen tus documentos. Tú revisas todo.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los documentos de la lista que publica tu consulado antes de que vayas.' },
      { icon: 'pin', title: 'Según tu país', body: 'Los requisitos cambian de país en país. Te ayudamos a revisar los de tu consulado.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'No hace falta cita con nosotros. Si tienes prisa, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus documentos. Te decimos cómo llegar.' },
    ],
  },
  includes: {
    eyebrow: "Antes de venir",
    heading: "Todo lo que incluye",
    headingAccent: "este servicio",
    groups: [
      {
        id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a revisar los requisitos que publica tu consulado' },
          { text: 'Te ayudamos a llenar con tus datos los formularios que pide tu consulado' },
          { text: 'Revisamos que tengas a la mano los documentos de la lista de tu consulado' },
          { text: 'Tú decides cada respuesta, revisas todo y firmas lo que te corresponda' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'La lista depende de tu país y la publica tu consulado. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Identificación vigente con foto' },
          { text: 'Tu pasaporte actual, si tienes uno' },
          { text: 'Tu acta de nacimiento y los otros documentos que pida tu consulado' },
          { text: 'Para el pasaporte de un menor, los documentos que el consulado pida' },
          { text: 'Las fotos que pida tu consulado, si las pide. No las tomamos en la oficina' },
        ],
      },
      {
        id: 'quien', nav: 'Quién puede usarlo', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que necesitan el pasaporte de su país de origen y quieren ayuda con los formularios y los requisitos' },
          { text: 'Padres que quieren el pasaporte de su hijo, si el país de origen y el consulado lo permiten' },
          { text: 'Pasaporte americano', href: '/inmigracion/pasaporte-americano', description: '¿Necesitas el pasaporte de Estados Unidos? Lo emite el Departamento de Estado y tiene su propia página.' },
        ],
      },
      {
        id: 'no-hacemos', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No decidimos qué trámite o formulario te corresponde ni si calificas.' },
          { text: 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.' },
          { text: 'No prometemos resultados, tiempos ni que te aprueben el trámite.' },
          { text: 'No somos el consulado, no emitimos pasaportes y no pedimos la cita por ti: la cita se pide en el consulado.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada. Trae tu identificación y tus documentos, y dinos de qué país es tu pasaporte.' },
      { title: 'Revisamos los requisitos y llenamos tu formulario', body: 'Repasamos contigo lo que publica tu consulado y llenamos el formulario con lo que tú nos dictas.' },
      { title: 'Revisas y firmas', body: 'Lees el formulario completo con calma. Si algo no es correcto, se cambia. Nosotros no firmamos por ti.' },
      { title: 'Pides tu cita y vas al consulado', body: 'La cita la pides tú en el consulado y vas tú. Cada consulado decide sus requisitos y sus tiempos.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Pasaporte americano', body: 'El pasaporte de Estados Unidos lo emite el Departamento de Estado y tiene su propia página.', href: '/inmigracion/pasaporte-americano', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
      { title: 'Apostilla de acta de nacimiento', body: 'Si tu consulado o una oficina de otro país te pide el acta de Nevada apostillada, mira esta página.', href: '/notary-public/apostillas-actas', image: { src: imgApostillas, alt: 'Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo' } },
      { title: 'Traducciones para inmigración', body: 'Traducción completa al inglés de tus documentos para USCIS.', href: '/inmigracion/traducciones-certificadas', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Dónde se saca el pasaporte de mi país y quién pide la cita?', a: 'En el consulado de tu país. Nosotros no lo emitimos. La cita la pides tú en el consulado, y cada consulado publica sus propios requisitos y tiempos.' },
      { q: '¿Qué documentos suelen pedir?', a: 'Depende de tu país. Suelen pedir una identificación, tu acta de nacimiento y, en algunos casos, tu pasaporte anterior. La lista oficial la publica tu consulado.' },
      { q: '¿Es lo mismo que un pasaporte americano?', a: 'No. Es otro documento y lo emite otra autoridad. El pasaporte americano tiene su propia página.' },
      { q: '¿Puedo sacar el pasaporte de mi hijo nacido en Estados Unidos?', a: 'Solo si el país de origen lo permite y el consulado lo pide. Lo decide el consulado: confirma con él qué documentos necesita. Nosotros no decidimos si te corresponde.' },
      { q: '¿Necesito un abogado?', a: 'Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir). Nosotros solo llenamos formularios con la información que tú nos das.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Foreign Passport Form Help | Las Vegas",
  description:
    "We help with the forms and requirements for a passport from your home country, which your consulate issues, in Las Vegas. We are not a consulate.",
  breadcrumbLabel: "Foreign Passport Form Help in Las Vegas",
  service: { name: 'Passport from your home country', serviceType: 'Foreign passport form preparation' },
  hero: {
    eyebrow: "Passport from another country",
    heading: "Foreign Passport",
    headingAccent: "Form Help in Las Vegas",
    image: { src: heroImg, alt: 'Hands on some documents on a table next to two closed passports, a dictionary and an open burgundy suitcase' },
    paragraphs: [
      'The passport from your home country is issued by your consulate, not by us or by the U.S. government. We help you review the requirements your consulate publishes and fill out the forms it asks for, with your details. Service in English and Spanish.',
      'Each consulate decides which documents it asks for, when it serves the public and whether it accepts your application. Before you come, check your consulate\'s website. If you have questions, call us.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your home-country",
    headingAccent: "passport",
    intro: 'Each consulate asks for different things and it is easy to make a mistake. We help you arrive with everything ready and tell you clearly what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain every field of the form in plain language.' },
      { icon: 'support', title: 'You decide every answer', body: 'We write what you tell us and what your documents say. You review everything.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the documents on the list your consulate publishes before you go.' },
      { icon: 'pin', title: 'Depends on your country', body: 'Requirements change from country to country. We help you review those of your consulate.' },
      { icon: 'clock', title: 'First come, first served', body: 'No appointment needed with us. If you are in a hurry, call us before you come.' },
      { icon: 'office', title: 'A real office in Las Vegas', body: 'Come in with your documents. We tell you how to get here.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "in this service",
    groups: [
      {
        id: 'incluye', nav: "What's included", title: 'What this service includes',
        items: [
          { text: 'We help you review the requirements your consulate publishes' },
          { text: 'We help you fill out, with your details, the forms your consulate asks for' },
          { text: 'We check that you have on hand the documents on your consulate\'s list' },
          { text: 'You decide every answer, review everything and sign whatever applies to you' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'The list depends on your country and your consulate publishes it. If something is missing, call us before you come.',
        items: [
          { text: 'Valid photo ID' },
          { text: 'Your current passport, if you have one' },
          { text: 'Your birth certificate and any other documents your consulate asks for' },
          { text: 'For a minor\'s passport, the documents the consulate asks for' },
          { text: 'Any photos your consulate asks for, if it does. We do not take them at the office' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: "Who it's for",
        items: [
          { text: 'People who need a passport from their home country and want help with the forms and requirements' },
          { text: 'Parents who want a passport for their child, if the home country and the consulate allow it' },
          { text: 'U.S. passport', href: '/en/immigration/us-passport', description: 'Need a U.S. passport? The State Department issues it, and it has its own page.' },
        ],
      },
      {
        id: 'no-hacemos', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not decide which process or form is right for you, or whether you qualify.' },
          { text: 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.' },
          { text: 'We do not promise results, timelines or that your application will be approved.' },
          { text: 'We are not the consulate, we do not issue passports and we do not book your consulate appointment for you: you request it from the consulate.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come in with your documents', body: 'Walk-ins welcome, first come, first served. Bring your ID and your documents, and tell us which country your passport is from.' },
      { title: 'We review the requirements and fill out your form', body: 'We go over what your consulate publishes with you and fill out the form with what you tell us.' },
      { title: 'You review and sign', body: 'You read the whole form without rushing. If something is wrong, we change it. We do not sign for you.' },
      { title: 'You request your appointment and go to the consulate', body: 'You request the appointment from the consulate and attend yourself. Each consulate decides its own requirements and timelines.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'U.S. passport', body: 'The U.S. passport is issued by the State Department and has its own page.', href: '/en/immigration/us-passport', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with a sign on the glass" } },
      { title: 'Apostille for a birth certificate', body: 'If your consulate or an office in another country asks for your Nevada birth certificate with an apostille, see this page.', href: '/en/notary-public/apostille-birth-certificate', image: { src: imgApostillas, alt: 'Official document with a gold seal and burgundy ribbons on a desk, with a globe in the background' } },
      { title: 'Translations for Immigration', body: 'Complete English translations of your documents for USCIS.', href: '/en/immigration/certified-translations', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Where do I get my home-country passport, and who requests the appointment?', a: 'At your country\'s consulate. We do not issue it. You request the appointment from the consulate, and each consulate publishes its own requirements and timelines.' },
      { q: 'What documents do they usually ask for?', a: 'It depends on your country. They usually ask for an ID, your birth certificate and, in some cases, your previous passport. Your consulate publishes the official list.' },
      { q: 'Is it the same as a U.S. passport?', a: 'No. It is a different document issued by a different authority. The U.S. passport has its own page.' },
      { q: 'Can I get a passport for my child born in the United States?', a: 'Only if the home country allows it and the consulate asks for it. The consulate decides: confirm with it which documents it needs. We do not decide whether it applies to you.' },
      { q: 'Do I need an attorney?', a: 'If you are not sure which process applies to you, or you have a criminal record, a removal order, a prior denial or questions about your status, talk first with an immigration attorney or a Department of Justice accredited representative (official list at justice.gov/eoir). We only fill out forms with the information you give us.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

---

## 6. Reporte de largos (script)

Contados con script sobre los bloques `ts` de este archivo (title máx. 60, meta máx. 160). Todos cumplen.

| Página | title ES | title EN | meta ES | meta EN |
|---|---|---|---|---|
| permiso-trabajo | 47 | 45 | 144 | 149 |
| renovacion-permiso-trabajo | 49 | 47 | 159 | 138 |
| asilo | 36 | 46 | 144 | 149 |
| pasaporte-americano | 42 | 42 | 149 | 148 |
| pasaporte-otros-paises | 42 | 38 | 153 | 145 |

Coinciden con la tabla de largos del mapa §7. Title, meta y H1 son los del mapa sin cambios.

## Dudas nuevas

Ninguna bloquea escribir: cada una trae el supuesto con que se redactó.

B1. **Tests que leen los `href` (afecta a `asilo` ES/EN y a los dos pasaportes).** `expectLegalCopy` (ES) y `expectLegalCopyEn` (EN) se aplican al HTML crudo de `<main>`, no solo al texto visible. (a) Todo enlace a `/inmigracion/traducciones-certificadas` rompe `certificad` (y `/en/immigration/certified-translations` rompe `certifi`) por el slug, así que las tarjetas de `asilo` y `pasaporte-otros-paises` fallan aunque el ancla visible diga "Traducciones para inmigración". Lo mismo les pasará a otras páginas de los otros lotes que enlacen a esa página (mapa §5: peticiones, ciudadanía, DACA). (b) Los enlaces EN a `/en/notary-public/...` (tarjetas de `us-passport` y `foreign-passport`) coinciden con `\bnotary\b(?! public)` por el slug "notary-public". Supuesto: al implementar, o el helper quita los `href` antes de revisar el vocabulario o cada página pasa una excepción (`allowCertified`, `allowNotary`, mapa §9.3). Si no se cambia el test, hay que quitar esas tarjetas o enlazar desde texto sin `href` (no recomendado). Campos: `asilo`, `pasaporte-otros-paises`, `pasaporte-americano` (EN), test.

B2. **Social Security en el I-765 (duda E8b, sin verificar).** `permiso-trabajo` dice "Si el formulario lo permite, puedes pedir tu tarjeta en el mismo trámite. Revisa las instrucciones vigentes de USCIS" (fila de `incluye` con enlace) y lo repite en la FAQ 4. Está redactado condicional para no afirmar nada falso. Si E8b no se confirma, se quita la `description` de esa fila y la primera frase de la FAQ 4 (ES y EN). Campos: `permiso-trabajo` (ES y EN).

B3. **Fotos.** Las páginas de permiso, renovación y pasaportes dicen "las fotos que pida USCIS / el Departamento de Estado / tu consulado: no las tomamos en la oficina". Es el supuesto de la duda C6 extendido al I-765 y al pasaporte de otros países (el mapa §1.7 y §1.8 lo pide para el I-765; el mapa no lo dice para consulados). Si la oficina sí toma fotos (para el I-765, el DS-11 o consulados), cambia una fila de `documentos` y la fila propia de `no-hacemos` de `pasaporte-americano`. Campos: las 4 páginas con fotos (ES y EN).

B4. **Texto del aviso de extensión automática (duda E6).** `renovacion-permiso-trabajo` dice "En la mayoría de los casos, USCIS dejó de extender automáticamente el permiso mientras esperas" y, en la FAQ 2, "dejó de extender automáticamente muchos permisos". Sin fechas ni cifras. El texto final de la regla del 14 de octubre de 2026 no se leyó (mapa §8): si trae excepciones relevantes (por ejemplo ciertas categorías), "en la mayoría" y "muchos" ya las cubren, pero hay que confirmarlo. Campos: `renovacion-permiso-trabajo` (ES y EN).

B5. **Asilo: plazo de un año (duda E13) sin verificar en la página vigente.** Se publica la frase del supuesto ("USCIS indica que normalmente se debe presentar el I-589 dentro del primer año de tu última llegada, con excepciones"), sin tarifas y sin decir si el cliente está a tiempo, como pidió el usuario. Si el equipo no logra verificar E13, el mapa dice "no se publica el dato": entonces se elimina el grupo `plazo` (ES y EN) y los tests de estructura siguen pasando. Campos: `asilo`.

B6. **Asilo: cantidades.** El encargo pedía "mismas cantidades" (4 pasos, 5 FAQ, 6 features) y el mapa §1.9 pide 3 pasos y 3 FAQ para asilo. Prevaleció el mapa y la decisión del usuario de "texto mínimo": 3 pasos, 3 FAQ y 3 features (el componente `ProcessSteps` ya maneja 3 columnas). Si el usuario prefiere las cantidades estándar, hay que agregar un paso, dos FAQ y tres features sin rozar las reglas de asilo. Campos: `asilo`.

B7. **Datos concretos del formulario sin verificar en la fuente.** Pocas cosas son de formulario y no de política: que el I-765 pida el A-Number y el Seguro Social "si los tienes", que el permiso actual muestre el número de USCIS (A-Number) y la categoría (se copia), que el DS-11 se presente en persona y el DS-82 pueda enviarse "por correo o en línea" (viene del mapa §1.10, resumen de travel.state.gov, duda E10) y que el DS-11 pida los datos de los padres. Redactado en general y con "si el formulario lo pide". Verificar contra las instrucciones vigentes antes de publicar. Campos: `permiso-trabajo`, `renovacion-permiso-trabajo`, `pasaporte-americano`.

B8. **"Calificas" y "si califico".** Las filas fijas del bloque §4 (fila 2) contienen "ni si calificas", literal del mapa; y las FAQ de `permiso-trabajo` y `asilo` usan "¿Pueden decirme si califico?" para decir que no. Todo en negativo. Si la regla "nunca 'calificas'" debe ser absoluta, hay que cambiar la fila 2 del bloque (duda C12) en las 16 páginas. Campos: bloque fijo y esas dos FAQ.

B9. **Firma de preparador (duda C4).** `permiso-trabajo` y `renovacion-permiso-trabajo` dicen "nosotros firmamos solo la sección de quien prepara el formulario" (el I-765 la tiene). En los pasaportes se dice solo "nosotros no firmamos por ti": los formularios del Departamento de Estado no tienen esa sección, hasta donde se sabe (sin verificar). En `asilo` no se menciona. Campos: las tres.

B10. **Pasaporte de otros países: tarjeta de traducciones.** El mapa §5 asigna "traducciones" como tarjeta 3, pero para un pasaporte de consulado la relación es débil (las traducciones son para USCIS). La dejé como pide el mapa, con una frase neutra: "Traducción completa al inglés de tus documentos para USCIS". Si el usuario prefiere otra tarjeta (p. ej. Notary `permiso-salida-menores` o una de DMV cuando exista), cambiarla en ES y EN a la vez. Campos: `pasaporte-otros-paises`.

B11. **Imágenes.** Con 2 imágenes de Inmigración, las 3 hijas de trámites (permiso, renovación, asilo) comparten el mismo hero (`inmigracion-tramites`) y los 2 pasaportes comparten `inmigracion-documentos` (duda E15). En `asilo` el hero tiene fotos pequeñas con rostros en un sobre (mapa §6): conviene ver 320, 768 y 1280 px antes de publicar y, si es necesario, fijar `hero.imagePosition`. `asilo` es la que más urge con imagen propia (sobria, sin rostros). Las imágenes de otras categorías (office, cta, megamenu de ITIN y Notary) están reutilizadas con alts verdaderos ya aprobados.

B12. **Descripción de la tarjeta de ITIN en permiso de trabajo.** "Un ITIN no autoriza a trabajar ni es un número de Seguro Social" es un hecho público del IRS que el mapa §5 manda decir ahí; el texto exacto sigue sin verificar (el mapa §5 lo señala). Campos: `permiso-trabajo` (ES y EN).

## Desvíos del mapa y del encargo

1. **Asilo con 3 pasos, 3 FAQ y 3 features** en lugar de 4, 5 y 6 (B6). Sigue el mapa §1.9 y la decisión del usuario; el resto de las páginas llevan 4 pasos, 3 tarjetas, 5 FAQ y 6 features.
2. **Ancla "Traducciones para inmigración" / "Translations for Immigration"** en las tarjetas de `asilo` y `pasaporte-otros-paises`, en vez de "Traducciones certificadas": para que el texto visible no use "certificada/certified" fuera de su página (mapa §9.3). El `href` conserva el slug del mapa (B1).
3. **FAQ fusionadas para llegar a 5** (el mapa lista 6 en varias): permiso-trabajo une "¿qué categoría pongo?" con "¿pueden decirme si califico?" y "¿cuánto tarda?" con "¿puedo trabajar mientras espero?"; renovacion-permiso-trabajo pasa "¿necesito foto?" a la lista de documentos; pasaporte-americano une "pasaporte de mi hijo" con "dudas de ciudadanía y abogado"; pasaporte-otros-paises une "¿dónde se saca?" con "¿qué hago con la cita?". La fórmula del abogado está en cada página.
4. **Grupos de `includes`:** `incluye`, `documentos`, `quien`, `no-hacemos` (mapa §1, estructura base), más `plazo` solo en `asilo`. El título del bloque de exclusiones en las hijas es "Lo que no cubre" (lo que exige el test por defecto), aunque el id es `no-hacemos` como en el mapa; el pilar es el que usa "Lo que no hacemos".
5. **Pasos:** 4 pasos (el encargo) en lugar de los 3 de la base del mapa §1: se agrega "Presentas tú" (supuesto C4) como cuarto. En `renovacion-permiso-trabajo` el paso 4 es "Presentas tú, con tiempo".
6. **Iconos de features:** solo `language`, `support`, `idcard`, `clock`, `office`, `pin`. No se usan `price` (sin precios) ni `afsp` (credencial del IRS, no aplica a inmigración).
7. **Pasaporte americano, `incluye`:** el mapa dice "DS-11 para primera vez o cuando no se puede renovar por correo, DS-82 cuando sí". Se reemplazó por "el formulario que el Departamento de Estado indica para ti" y la FAQ remite a travel.state.gov, para no decidir el formulario por el cliente (regla de no-asesoría).
8. **Eyebrows de hero** ("Formulario I-765", "Formularios DS-11 y DS-82", etc.) y los textos de `features.intro` son nuevos (el mapa no los da).
9. **Social Security en el I-765:** se redactó condicional ("si el formulario lo permite"), no como afirmación del mapa, hasta que E8b se verifique (B2).
10. **Nada se apartó de H1, title, meta ni keywords del mapa.** El mapa no se tocó.
