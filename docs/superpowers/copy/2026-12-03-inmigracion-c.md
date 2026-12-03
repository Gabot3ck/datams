# Copy de Inmigración, lote C (2026-12-03)

Borrador para revisión. Cinco páginas hijas del menú Inmigración > Documentos y Apoyo Migratorio. Cada bloque TypeScript va completo en `src/data/inmigracion/<slug-es>.ts`. Mapa: `docs/superpowers/copy/2026-12-03-inmigracion-mapa.md`. Dudas: `docs/superpowers/plans/2026-12-03-inmigracion-dudas.md` ("duda C8", "duda E9"). Las dudas nuevas de este lote están al final (D1, D2...).

| # | ES | EN |
|---|---|---|
| 1 | `/inmigracion/tarjeta-social-security` | `/en/immigration/social-security-card` |
| 2 | `/inmigracion/affidavit-of-support` | `/en/immigration/affidavit-of-support` |
| 3 | `/inmigracion/cartas-buena-moral` | `/en/immigration/good-moral-letter` |
| 4 | `/inmigracion/traducciones-certificadas` | `/en/immigration/certified-translations` |
| 5 | `/inmigracion/formularios-inmigracion` | `/en/immigration/immigration-forms` |

## 1. Estrategia

**Qué somos en las cinco:** preparador de formularios, no asesor. Cada página dice "te ayudamos a llenar el formulario con tus datos" y cierra con el bloque fijo "Lo que no cubre" (4 filas del mapa §4, literales, más 1 propia). Todas tienen la fórmula de "abogado o representante acreditado por el Departamento de Justicia" (mapa §0 regla 4) en una FAQ, sin enlace externo. Pasos: 4 (llegas, llenamos, revisas y firmas, presentas tú; supuesto C4).

**Qué distingue a cada una:**
- **Social Security:** aviso de gratuidad (DECISIONES §1.9, duda E9) como primer párrafo del hero, como primera fila destacada (grupo `aviso`, primer grupo de `includes`) y como inicio de la primera FAQ. Es la única página donde se escribe "gratis"/"free", y solo dentro del aviso. Sin logo ni imitación de la tarjeta (imagen: ninguna del SSA). No damos citas ni tenemos convenio con el SSA.
- **Affidavit of Support:** I-864 + I-864A en la misma página (DECISIONES §4.2). No evaluamos si el sponsor califica ni calculamos ingresos (duda C11). Sobre notary public no se afirma nada (supuesto E8): se manda a las instrucciones vigentes. Una línea con enlace a `/notary-public/affidavit` para quien busca la declaración jurada común.
- **Cartas de buena moral:** supuesto C9/E12. Damos formato, revisamos la forma (fecha, firma, nombre, contacto), quien firma escribe con sus palabras. No decimos que USCIS las exija. Firma ante notary public opcional. La página **no usa "certificad/certified"** (solo la de traducciones puede): la tarjeta de traducciones se titula "Traducción de documentos".
- **Traducciones certificadas:** supuesto C10/E11. "Traducción completa con la certificación firmada por quien traduce". Nunca "oficial" ni "aceptada por USCIS". Única página con "certificada/certificación" (ES) y "certified/certification" (EN), solo para la certificación del traductor: **requiere excepción de test** (ver "Notas técnicas" al final). Una línea con enlace a Apostilla de otros documentos.
- **Formularios (hoja "otros"):** solo ejemplos confirmados según supuesto C2 (AR-11 y N-565 provisionales; I-131 con su fila de límite). Las páginas con trámite propio van como enlaces. Sin "qué formulario necesito", sin RFE.

**Keywords:** las del mapa §1.12 a §1.16 (inferidas, sin volumen; duda E14). Una búsqueda = una página: cada página respeta su "No atacar" del mapa y nombra otras páginas en una línea con enlace.

**Sin precios, tarifas, plazos de USCIS ni cifras de ingresos.** Sin "gratis" fuera del aviso de SSA. CTA: llamar (`BUSINESS.phoneDisplay`).

## 2. Metadatos

Largos contados con script (ver reporte al final del archivo).

| Página | | ES | EN |
|---|---|---|---|
| SSA | Title | `Tarjeta de Social Security en Español \| Las Vegas` | `Social Security Card Form Help \| Las Vegas` |
| | Meta | Este trámite es gratis en el Social Security. Cobramos por ayudarte a llenar el formulario SS-5, en español, en Las Vegas. No somos el Social Security. | This service is free at Social Security. We charge to help you fill out Form SS-5, in Las Vegas. We are not the Social Security Administration. |
| | H1 | **Tarjeta de Social Security** + *en Las Vegas* | **Social Security Card** + *Form Help in Las Vegas* |
| Affidavit | Title | `Affidavit of Support I-864 en Español \| Las Vegas` | `Affidavit of Support I-864 Form Help \| Las Vegas` |
| | Meta | Te ayudamos a llenar el I-864 y el I-864A con tus datos para la petición de tu familiar, en español, en Las Vegas. No somos abogados ni damos asesoría legal. | We help you fill out Form I-864 and I-864A with your details for your relative's petition, in Las Vegas. We are not attorneys. |
| | H1 | **Affidavit of Support (I-864)** + *en Las Vegas* | **Affidavit of Support (I-864)** + *Form Help in Las Vegas* |
| Buena moral | Title | `Cartas de Buena Moral en Español \| Las Vegas` | `Good Moral Character Letters \| Las Vegas` |
| | Meta | Te damos un formato para la carta de buena moral y la revisamos contigo. Quien la firma escribe lo que sabe de ti. En español, en Las Vegas. No somos abogados. | We give you a format for a good moral character letter and review it with you. The writer says what they know of you. Las Vegas. We are not attorneys. |
| | H1 | **Cartas de Buena Moral** + *en Las Vegas* | **Good Moral Character Letters** + *in Las Vegas* |
| Traducciones | Title | `Traducción Certificada para Inmigración \| Las Vegas` | `Certified Translations for Immigration \| Las Vegas` |
| | Meta | Traducción completa al inglés de tus documentos, con la certificación del traductor que USCIS pide, en español, en Las Vegas. USCIS decide si la acepta. | Complete English translations of your documents with the translator's certification USCIS asks for, in Las Vegas. USCIS decides whether to accept them. |
| | H1 | **Traducciones Certificadas para Inmigración** + *en Las Vegas* | **Certified Translations for Immigration** + *in Las Vegas* |
| Formularios | Title | `Formularios de Inmigración en Español \| Las Vegas` | `Other Immigration Forms Help \| Las Vegas` |
| | Meta | Te ayudamos a llenar formularios de inmigración que no tienen página propia, con tus datos, en español, en Las Vegas. No somos abogados ni damos asesoría legal. | We help you fill out immigration forms not covered elsewhere, with the details you give us, in Las Vegas. We are not attorneys and give no legal advice. |
| | H1 | **Formularios de Inmigración en Español** + *en Las Vegas* | **Other Immigration Forms** + *Help in Las Vegas* |

## 3. Imágenes (solo archivos que existen en `src/assets/images/`)

Hero de las 5 = `megamenu/datamultiservices-inmigracion-documentos.webp` (mapa §6: bloque "Documentos y Apoyo"). Ninguna tarjeta repite el hero. Sin `banners/`. `features` y `faq` iguales a las demás hijas.

| Clave | Archivo | Alt ES | Alt EN |
|---|---|---|---|
| hero | `megamenu/datamultiservices-inmigracion-documentos.webp` | Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta | Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase |
| tramites | `megamenu/datamultiservices-inmigracion-tramites.webp` | Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino | Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks |
| fachada | `office/datamultiservices-fachada-las-vegas.webp` | Fachada de la oficina de Data's & Multiservices en Las Vegas | Front of the Data's & Multiservices office in Las Vegas |
| itin | `megamenu/datamultiservices-itin-ein.webp` | Persona llenando un formulario de solicitud junto a un pasaporte azul, unas llaves y una mochila vino | Person filling out an application form next to a blue passport, a set of keys and a wine-colored backpack |
| notary-documentos | `megamenu/datamultiservices-notary-documentos.webp` | Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino | Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored binder |
| notary-poderes | `megamenu/datamultiservices-notary-poderes.webp` | Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio | Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk |
| notary-apostillas | `megamenu/datamultiservices-notary-apostillas.webp` | Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo | Official document with a gold seal and wine-colored ribbons on a desk, with a globe in the background |
| contacta | `cta/contacta-datamultiservices.webp` | Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina | Data's & Multiservices advisor in a gray suit seated at his desk in the office |

Tarjetas por página: SSA = tramites, fachada, itin · Affidavit = tramites, fachada, notary-documentos · Buena moral = tramites, fachada, notary-poderes · Traducciones = notary-apostillas, tramites, fachada · Formularios = tramites, fachada, contacta.

## 4. Contenido (`ServicePageContent`)

### 4.1 `src/data/inmigracion/tarjeta-social-security.ts`

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgTramites from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgItin from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';

const es: ServicePageContent = {
  title: "Tarjeta de Social Security en Español | Las Vegas",
  description:
    "Este trámite es gratis en el Social Security. Cobramos por ayudarte a llenar el formulario SS-5, en español, en Las Vegas. No somos el Social Security.",
  breadcrumbLabel: "Tarjeta de Social Security en Las Vegas",
  service: { name: 'Tarjeta de Social Security', serviceType: 'Social Security card form preparation' },
  hero: {
    eyebrow: "Documentos y apoyo migratorio",
    heading: "Tarjeta de Social Security",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
    paragraphs: [
      'Este trámite es gratis en el Social Security. Nosotros cobramos por ayudarte a prepararlo.',
      'Te ayudamos a llenar el formulario SS-5 con tus datos y a reunir los documentos que pide el Social Security, ya sea para tu primera tarjeta, un duplicado o un cambio de nombre. Tú decides qué necesitas, revisas todo y firmas. No somos el Social Security ni parte del gobierno: ellos emiten la tarjeta.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "tarjeta de Social Security",
    intro: 'El formulario es corto, pero un dato mal escrito o un documento que falta te hace volver. Te ayudamos a llegar con todo listo.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Atención en español', body: 'Te explicamos cada campo del formulario con palabras claras, desde que llegas hasta que terminamos.' },
      { icon: 'support', title: 'Tú decides y firmas', body: 'Llenamos el SS-5 con la información que tú nos das. Tú revisas cada respuesta y firmas tu formulario.' },
      { icon: 'idcard', title: 'Revisamos tus documentos', body: 'Antes de que vayas al Social Security, revisamos que lleves los documentos de su lista oficial.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'Te atendemos por orden de llegada, sin cita, también en la tarde y los sábados.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tus documentos. Si tienes dudas antes de venir, llámanos.' },
      { icon: 'pin', title: 'Fácil de ubicar', body: 'Usa "Cómo llegar" para ver la ruta desde donde estés.' },
    ],
  },
  includes: {
    eyebrow: "Antes de venir",
    heading: "Todo lo que incluye",
    headingAccent: "este servicio",
    groups: [
      {
        id: 'aviso', nav: 'Aviso', title: 'Aviso importante',
        items: [
          { text: 'Este trámite es gratis en el Social Security. Nosotros cobramos por ayudarte a prepararlo.' },
        ],
      },
      {
        id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a llenar el formulario SS-5 con tus datos' },
          { text: 'Primera tarjeta, duplicado o cambio de nombre: tú nos dices cuál necesitas' },
          { text: 'Te decimos qué documentos pide el Social Security, según su lista oficial en ssa.gov' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista' },
          { text: 'Te explicamos dónde se presenta: en una oficina del Social Security' },
          { text: 'Tú decides cada respuesta y firmas tu formulario' },
          { text: 'Permiso de trabajo', href: '/inmigracion/permiso-trabajo', description: 'Si pides tu permiso de trabajo, el formulario I-765 trae una pregunta para pedir tu tarjeta de Social Security en el mismo trámite.' },
          { text: 'Residencia permanente', href: '/inmigracion/residencia-permanente', description: 'Si pides tu green card, el formulario I-485 también trae esa pregunta. Revisa las instrucciones vigentes en uscis.gov.' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'La lista exacta la publica el Social Security en ssa.gov. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación vigente con foto' },
          { text: 'El documento que prueba tu estatus migratorio, por ejemplo tu green card o tu permiso de trabajo, según lo que pida el Social Security' },
          { text: 'Si es un cambio de nombre: el documento que lo respalda, como el acta de matrimonio o la sentencia de la corte' },
          { text: 'Si es un duplicado: los datos de tu tarjeta anterior, si los tienes' },
          { text: 'Los datos que pide el formulario: nombre completo, fecha y lugar de nacimiento, y datos de tus padres' },
        ],
      },
      {
        id: 'quien', nav: 'Para quién es', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quien recibió su permiso de trabajo o su green card y necesita su primera tarjeta de Social Security' },
          { text: 'Quien perdió su tarjeta y necesita un duplicado' },
          { text: 'Quien cambió de nombre y necesita actualizar su tarjeta' },
          { text: 'Este servicio es para tu propia tarjeta. No preparamos tarjetas de menores de edad' },
          { text: '¿Buscas un ITIN? No es un número de Social Security', href: '/itin-ein/solicitar-itin', description: 'El ITIN lo emite el IRS y es otro trámite. Mira Solicitud de ITIN.' },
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
          { text: 'No somos el Social Security, no damos citas con esa oficina y no emitimos tarjetas.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada. Trae tu identificación y los documentos de tu trámite.' },
      { title: 'Llenamos el SS-5 con tus datos', body: 'Tú nos dices qué necesitas y nos das la información. Nosotros la escribimos en el formulario.' },
      { title: 'Revisas y firmas tú', body: 'Lees cada respuesta. Si algo está mal, lo corregimos. Tú firmas tu formulario.' },
      { title: 'Presentas tu solicitud', body: 'Tú llevas el formulario y tus documentos a una oficina del Social Security. Ahí se decide el trámite y se emite la tarjeta.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Solicitud de permiso de trabajo (I-765)', body: 'Te ayudamos a llenar el formulario de tu permiso de trabajo con tus datos.', href: '/inmigracion/permiso-trabajo', image: { src: imgTramites, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' } },
      { title: 'Solicitud de residencia permanente', body: 'Te ayudamos a llenar los formularios de tu solicitud de green card.', href: '/inmigracion/residencia-permanente', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Solicitud de ITIN', body: 'El ITIN no es un número de Social Security. Te ayudamos a preparar su solicitud.', href: '/itin-ein/solicitar-itin', image: { src: imgItin, alt: 'Persona llenando un formulario de solicitud junto a un pasaporte azul, unas llaves y una mochila vino' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuánto cuesta este trámite?', a: 'Este trámite es gratis en el Social Security. Nosotros cobramos por ayudarte a prepararlo: llenamos el formulario SS-5 con tus datos y revisamos que lleves los documentos de la lista. Tú también puedes hacerlo por tu cuenta en el Social Security, sin pagarnos.' },
      { q: '¿Qué documentos piden?', a: 'Depende de si es tu primera tarjeta, un duplicado o un cambio de nombre. Casi siempre piden una identificación con foto y un documento que pruebe tu estatus migratorio. La lista oficial está en ssa.gov y te la revisamos contigo antes de que vayas.' },
      { q: '¿Puedo pedir mi tarjeta en el mismo trámite de mi permiso de trabajo o mi green card?', a: 'Los formularios I-765 (permiso de trabajo) e I-485 (residencia permanente) traen una pregunta para pedir tu tarjeta de Social Security. Si quieres, te ayudamos a llenarla con esos formularios. Revisa las instrucciones vigentes en uscis.gov.' },
      { q: '¿Sirve un ITIN en lugar de un número de Social Security?', a: 'No. Son números distintos y los emiten oficinas distintas: el ITIN lo emite el IRS y el número de Social Security, el Social Security. Un ITIN no autoriza a trabajar. Si buscas el ITIN, mira la página de Solicitud de ITIN.' },
      { q: '¿Pueden decirme si tengo derecho a un número de Social Security? ¿Necesito un abogado?', a: 'No, no decidimos si calificas. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Social Security Card Form Help | Las Vegas",
  description:
    "This service is free at Social Security. We charge to help you fill out Form SS-5, in Las Vegas. We are not the Social Security Administration.",
  breadcrumbLabel: "Social Security Card Form Help in Las Vegas",
  service: { name: 'Social Security card form help', serviceType: 'Social Security card form preparation' },
  hero: {
    eyebrow: "Immigration documents and support",
    heading: "Social Security Card",
    headingAccent: "Form Help in Las Vegas",
    image: { src: heroImg, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
    paragraphs: [
      'This service is free at Social Security. We charge for helping you prepare it.',
      'We help you fill out Form SS-5 with your details and gather the documents Social Security asks for, whether it is your first card, a replacement or a name change. You decide what you need, review everything and sign. We are not Social Security or part of the government: they issue the card. Service in English and Spanish.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "Social Security card",
    intro: 'The form is short, but one wrong detail or one missing document sends you back. We help you arrive with everything ready.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain every field of the form in plain language, from the moment you walk in until we are done.' },
      { icon: 'support', title: 'You decide and sign', body: 'We fill out Form SS-5 with the information you give us. You review every answer and sign your own form.' },
      { icon: 'idcard', title: 'We check your documents', body: 'Before you go to Social Security, we check that you have the documents on their official list.' },
      { icon: 'clock', title: 'First come, first served', body: 'Walk-ins welcome, including evenings and Saturdays.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come to the office with your documents. If you have questions before coming, call us.' },
      { icon: 'pin', title: 'Easy to find', body: 'Use "Get directions" to see the route from where you are.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "in this service",
    groups: [
      {
        id: 'aviso', nav: 'Notice', title: 'Important notice',
        items: [
          { text: 'This service is free at Social Security. We charge for helping you prepare it.' },
        ],
      },
      {
        id: 'incluye', nav: "What's included", title: 'What this service includes',
        items: [
          { text: 'We help you fill out Form SS-5 with your details' },
          { text: 'First card, replacement or name change: you tell us which one you need' },
          { text: "We tell you which documents Social Security asks for, based on its official list at ssa.gov" },
          { text: 'We check that no field or document on the list is missing' },
          { text: 'We explain where to submit it: at a Social Security office' },
          { text: 'You decide every answer and sign your own form' },
          { text: 'Work permit', href: '/en/immigration/work-permit', description: 'If you apply for a work permit, Form I-765 has a question to request your Social Security card in the same process.' },
          { text: 'Permanent residency', href: '/en/immigration/permanent-residency', description: 'If you apply for a green card, Form I-485 also has that question. Check the current instructions at uscis.gov.' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'Social Security publishes the exact list at ssa.gov. If something is missing, call us before you come.',
        items: [
          { text: 'Your valid photo ID' },
          { text: 'The document that proves your immigration status, such as your green card or work permit, as Social Security requires' },
          { text: 'For a name change: the document that supports it, such as a marriage certificate or a court order' },
          { text: 'For a replacement: the details of your previous card, if you have them' },
          { text: 'The information the form asks for: full name, date and place of birth, and your parents\' details' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who received a work permit or a green card and need their first Social Security card' },
          { text: 'People who lost their card and need a replacement' },
          { text: 'People who changed their name and need to update their card' },
          { text: 'This service is for your own card. We do not prepare cards for minors' },
          { text: 'Looking for an ITIN? It is not a Social Security number', href: '/en/itin-ein/itin-application', description: 'The IRS issues the ITIN and it is a different process. See ITIN application.' },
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
          { text: 'We are not Social Security, we do not set up visits at its offices and we do not issue cards.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Bring your documents', body: 'Walk-ins welcome, first come, first served. Bring your ID and the documents for your process.' },
      { title: 'We fill out Form SS-5 with your details', body: 'You tell us what you need and give us the information. We write it on the form.' },
      { title: 'You review and sign', body: 'You read every answer. If something is wrong, we fix it. You sign your own form.' },
      { title: 'You submit your application', body: 'You take the form and your documents to a Social Security office. They decide the request and issue the card.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Work permit application (I-765)', body: 'We help you fill out your work permit form with your details.', href: '/en/immigration/work-permit', image: { src: imgTramites, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' } },
      { title: 'Permanent residency application', body: 'We help you fill out the forms for your green card application.', href: '/en/immigration/permanent-residency', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'ITIN application', body: 'An ITIN is not a Social Security number. We help you prepare its application.', href: '/en/itin-ein/itin-application', image: { src: imgItin, alt: 'Person filling out an application form next to a blue passport, a set of keys and a wine-colored backpack' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'How much does this cost?', a: 'This service is free at Social Security. We charge for helping you prepare it: we fill out Form SS-5 with your details and check that you bring the documents on the list. You can also do it on your own at Social Security, without paying us.' },
      { q: 'Which documents do they ask for?', a: 'It depends on whether it is your first card, a replacement or a name change. They almost always ask for a photo ID and a document that proves your immigration status. The official list is at ssa.gov and we go over it with you before you go.' },
      { q: 'Can I request my card in the same process as my work permit or green card?', a: 'Form I-765 (work permit) and Form I-485 (permanent residency) have a question to request your Social Security card. If you want, we help you fill it out with those forms. Check the current instructions at uscis.gov.' },
      { q: 'Can an ITIN be used instead of a Social Security number?', a: 'No. They are different numbers issued by different agencies: the IRS issues the ITIN and Social Security issues the Social Security number. An ITIN does not authorize you to work. If you are looking for an ITIN, see the ITIN application page.' },
      { q: 'Can you tell me if I am eligible for a Social Security number? Do I need an attorney?', a: 'No, we do not decide whether you qualify. If you do not know which process applies to you, or you have a criminal record, a deportation order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir).' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

### 4.2 `src/data/inmigracion/affidavit-of-support.ts`

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgTramites from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgNotaryDocs from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';

const es: ServicePageContent = {
  title: "Affidavit of Support I-864 en Español | Las Vegas",
  description:
    "Te ayudamos a llenar el I-864 y el I-864A con tus datos para la petición de tu familiar, en español, en Las Vegas. No somos abogados ni damos asesoría legal.",
  breadcrumbLabel: "Affidavit of Support (I-864) en Las Vegas",
  service: { name: 'Affidavit of Support (I-864)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Documentos y apoyo migratorio",
    heading: "Affidavit of Support (I-864)",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
    paragraphs: [
      'No es el affidavit común de Notary Public: el I-864 es un formulario de USCIS en el que el patrocinador se compromete a mantener económicamente a su familiar. Te ayudamos a llenar el I-864, y el I-864A si un familiar suma sus ingresos a los tuyos, con tus datos.',
      'Tú decides cada respuesta, revisas todo y firmas. Los límites de ingresos los publica USCIS en uscis.gov: no los calculamos ni decimos si calificas. Atención por orden de llegada, en español.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "I-864",
    intro: 'El I-864 pide muchos datos y documentos, y un campo vacío puede retrasarte. Te ayudamos a llegar con todo en orden.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Atención en español', body: 'Te explicamos qué pide cada parte del formulario con palabras claras, desde que llegas hasta que terminamos.' },
      { icon: 'support', title: 'Tú decides y firmas', body: 'Llenamos el formulario con la información que tú nos das. Tú revisas cada respuesta y lo firmas.' },
      { icon: 'idcard', title: 'I-864 e I-864A en un solo lugar', body: 'Si un familiar suma sus ingresos a los tuyos, llenamos también su I-864A en la misma visita.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'Te atendemos por orden de llegada, sin cita, también en la tarde y los sábados.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tus documentos. Si tienes dudas antes de venir, llámanos.' },
      { icon: 'pin', title: 'Fácil de ubicar', body: 'Usa "Cómo llegar" para ver la ruta desde donde estés.' },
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
          { text: 'Te ayudamos a llenar el I-864 con tus datos' },
          { text: 'I-864A: el contrato del familiar que suma sus ingresos a los del patrocinador, con los datos de esa persona' },
          { text: 'Te decimos qué documentos de ingresos y de impuestos pide el formulario, según sus instrucciones' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta, revisas todo y firmas' },
          { text: 'Petición familiar (I-130)', href: '/inmigracion/peticiones-familiares', description: 'El I-864 se usa junto con la petición de tu familiar. Si necesitas ese formulario, mira esta página.' },
          { text: 'Residencia permanente', href: '/inmigracion/residencia-permanente', description: 'También se pide con la solicitud de residencia de tu familiar.' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'La lista exacta está en las instrucciones del I-864 en uscis.gov. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación vigente con foto' },
          { text: 'Los documentos de ingresos que pide el formulario, como talones de pago, carta de tu empleador o W-2' },
          { text: 'Tu declaración de impuestos más reciente, o una copia de tu transcripción del IRS', href: '/irs/transcripciones', description: 'Si necesitas una copia de tus declaraciones, mira Transcripciones del IRS.' },
          { text: 'La prueba de tu ciudadanía o de tu residencia' },
          { text: 'Los datos de tu familiar a quien patrocinas' },
          { text: 'Si alguien suma ingresos con el I-864A: sus datos y sus documentos de ingresos' },
        ],
      },
      {
        id: 'quien', nav: 'Para quién es', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quien ya sabe que USCIS o el consulado le pide el I-864' },
          { text: 'Familiares que suman ingresos con el I-864A' },
          { text: 'Solo para llenar el formulario. No evaluamos si calificas como patrocinador ni calculamos si tus ingresos alcanzan' },
          { text: '¿Buscas una declaración jurada común? Es otro trámite', href: '/notary-public/affidavit', description: 'El affidavit o declaración jurada que se firma ante notary public tiene su propia página.' },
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
          { text: 'No decidimos si calificas como patrocinador, no te conseguimos un co-patrocinador y no calculamos si tus ingresos alcanzan.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada. Trae tu identificación, tus documentos de ingresos y tu declaración de impuestos.' },
      { title: 'Llenamos el I-864 con tus datos', body: 'Tú nos das la información y nosotros la escribimos en el I-864, y en el I-864A si lo necesitas.' },
      { title: 'Revisas y firmas tú', body: 'Lees cada respuesta. Si algo está mal, lo corregimos. Las instrucciones vigentes de USCIS dicen cómo se firma cada formulario y te las mostramos.' },
      { title: 'Presentas tú tu formulario', body: 'Tú lo presentas junto con el trámite de tu familiar, como indique USCIS o el consulado.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Petición familiar (I-130)', body: 'Te ayudamos a llenar el formulario de la petición por tu familiar con tus datos.', href: '/inmigracion/peticiones-familiares', image: { src: imgTramites, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' } },
      { title: 'Solicitud de residencia permanente', body: 'Te ayudamos a llenar los formularios de la solicitud de green card.', href: '/inmigracion/residencia-permanente', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Affidavit o declaración jurada', body: 'La declaración jurada común, que se firma ante notary public. No es el I-864.', href: '/notary-public/affidavit', image: { src: imgNotaryDocs, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Qué es el I-864 y qué es el I-864A?', a: 'El I-864 es un formulario de USCIS en el que el patrocinador se compromete a mantener económicamente a su familiar. El I-864A es el contrato de un familiar que suma sus ingresos a los del patrocinador. Te ayudamos a llenar los dos con tus datos.' },
      { q: '¿Qué documentos pide?', a: 'Pide datos de las personas que participan y pruebas de ingresos, como talones de pago o una carta de tu empleador, además de tu declaración de impuestos más reciente. La lista oficial está en las instrucciones del I-864 en uscis.gov y la revisamos contigo.' },
      { q: '¿Se firma ante notary public?', a: 'Las instrucciones vigentes de USCIS para el I-864 y el I-864A dicen cómo se firma cada formulario. Te las mostramos y firmas como ellas indican. Si lo que buscas es una declaración jurada común, esa tiene su propia página en Notary Public.' },
      { q: '¿Pueden decirme si califico como patrocinador o si necesito un abogado?', a: 'No decidimos si calificas ni calculamos si tus ingresos alcanzan: USCIS publica los límites cada año en uscis.gov. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).' },
      { q: '¿Es lo mismo que un affidavit de Notary Public?', a: 'No. El affidavit de Notary Public es una declaración jurada común, firmada ante notary public. El I-864 es un formulario de USCIS con sus propias reglas, y por eso tiene esta página.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Affidavit of Support I-864 Form Help | Las Vegas",
  description:
    "We help you fill out Form I-864 and I-864A with your details for your relative's petition, in Las Vegas. We are not attorneys.",
  breadcrumbLabel: "Affidavit of Support (I-864) Form Help in Las Vegas",
  service: { name: 'Affidavit of Support (I-864) form help', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Immigration documents and support",
    heading: "Affidavit of Support (I-864)",
    headingAccent: "Form Help in Las Vegas",
    image: { src: heroImg, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
    paragraphs: [
      'This is not the common affidavit signed before a notary public: Form I-864 is a USCIS form in which the sponsor agrees to financially support a relative. We help you fill out the I-864, and the I-864A if a relative adds their income to yours, with your details.',
      'You decide every answer, review everything and sign. USCIS publishes the income limits at uscis.gov: we do not calculate them or tell you whether you qualify. Service in English and Spanish. Walk-ins welcome.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "I-864",
    intro: 'The I-864 asks for a lot of details and documents, and one empty field can slow you down. We help you arrive with everything in order.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what each part of the form asks for in plain language, from the moment you walk in until we are done.' },
      { icon: 'support', title: 'You decide and sign', body: 'We fill out the form with the information you give us. You review every answer and sign it.' },
      { icon: 'idcard', title: 'I-864 and I-864A in one place', body: 'If a relative adds their income to yours, we fill out their I-864A in the same visit.' },
      { icon: 'clock', title: 'First come, first served', body: 'Walk-ins welcome, including evenings and Saturdays.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come to the office with your documents. If you have questions before coming, call us.' },
      { icon: 'pin', title: 'Easy to find', body: 'Use "Get directions" to see the route from where you are.' },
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
          { text: 'We help you fill out Form I-864 with your details' },
          { text: "I-864A: the contract for a relative who adds their income to the sponsor's, with that person's details" },
          { text: 'We tell you which income and tax documents the form asks for, based on its instructions' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer, review everything and sign' },
          { text: 'Family petition (I-130)', href: '/en/immigration/family-petitions', description: "The I-864 is used together with your relative's petition. If you need that form, see this page." },
          { text: 'Permanent residency', href: '/en/immigration/permanent-residency', description: "It is also requested with your relative's residency application." },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'The exact list is in the I-864 instructions at uscis.gov. If something is missing, call us before you come.',
        items: [
          { text: 'Your valid photo ID' },
          { text: 'The income documents the form asks for, such as pay stubs, a letter from your employer or a W-2' },
          { text: 'Your most recent tax return, or a copy of your IRS transcript', href: '/en/irs/irs-transcripts', description: 'If you need a copy of your returns, see IRS transcripts.' },
          { text: 'Proof of your citizenship or residency' },
          { text: 'The details of the relative you are sponsoring' },
          { text: 'If someone adds income with the I-864A: their details and income documents' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who already know that USCIS or the consulate asks them for the I-864' },
          { text: 'Relatives who add income with the I-864A' },
          { text: 'Only to fill out the form. We do not evaluate whether you qualify as a sponsor or calculate whether your income is enough' },
          { text: 'Looking for a common sworn statement? That is a different service', href: '/en/notary-public/affidavit', description: 'The affidavit or sworn statement signed before a notary public has its own page.' },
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
          { text: 'We do not decide whether you qualify as a sponsor, find you a joint sponsor or calculate whether your income is enough.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Bring your documents', body: 'Walk-ins welcome, first come, first served. Bring your ID, your income documents and your tax return.' },
      { title: 'We fill out the I-864 with your details', body: 'You give us the information and we write it on the I-864, and on the I-864A if you need it.' },
      { title: 'You review and sign', body: 'You read every answer. If something is wrong, we fix it. The current USCIS instructions say how each form is signed, and we show them to you.' },
      { title: 'You submit your form', body: "You submit it with your relative's process, as USCIS or the consulate indicates." },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Family petition (I-130)', body: 'We help you fill out the petition form for your relative with your details.', href: '/en/immigration/family-petitions', image: { src: imgTramites, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' } },
      { title: 'Permanent residency application', body: 'We help you fill out the forms for the green card application.', href: '/en/immigration/permanent-residency', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'Affidavit or sworn statement', body: 'The common sworn statement, signed before a notary public. It is not the I-864.', href: '/en/notary-public/affidavit', image: { src: imgNotaryDocs, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored binder' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'What are the I-864 and the I-864A?', a: 'The I-864 is a USCIS form in which the sponsor agrees to financially support a relative. The I-864A is the contract for a relative who adds their income to the sponsor\'s. We help you fill out both with your details.' },
      { q: 'Which documents does it ask for?', a: 'It asks for details of the people involved and proof of income, such as pay stubs or a letter from your employer, plus your most recent tax return. The official list is in the I-864 instructions at uscis.gov and we go over it with you.' },
      { q: 'Is it signed before a notary public?', a: 'The current USCIS instructions for the I-864 and the I-864A say how each form is signed. We show them to you and you sign as they indicate. If you are looking for a common sworn statement, that has its own page under Notary Public.' },
      { q: 'Can you tell me if I qualify as a sponsor, or if I need an attorney?', a: 'We do not decide whether you qualify or calculate whether your income is enough: USCIS publishes the limits every year at uscis.gov. If you do not know which process applies to you, or you have a criminal record, a deportation order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir).' },
      { q: 'Is it the same as a notary public affidavit?', a: 'No. The notary public affidavit is a common sworn statement signed before a notary public. The I-864 is a USCIS form with its own rules, which is why it has this page.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

### 4.3 `src/data/inmigracion/cartas-buena-moral.ts`

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgTramites from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';

const es: ServicePageContent = {
  title: "Cartas de Buena Moral en Español | Las Vegas",
  description:
    "Te damos un formato para la carta de buena moral y la revisamos contigo. Quien la firma escribe lo que sabe de ti. En español, en Las Vegas. No somos abogados.",
  breadcrumbLabel: "Cartas de Buena Moral en Las Vegas",
  service: { name: 'Cartas de buena moral', serviceType: 'Good moral character letter format and review' },
  hero: {
    eyebrow: "Documentos y apoyo migratorio",
    heading: "Cartas de Buena Moral",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
    paragraphs: [
      'Una carta de buena moral es un testimonio: la escribe alguien que te conoce y cuenta lo que sabe de ti. Si te pidieron una para un trámite migratorio y no sabes cómo ordenarla, te damos un formato y revisamos que quede completa.',
      'Quien firma escribe con sus propias palabras: nosotros no escribimos la carta ni sugerimos qué decir. Si esa persona lo quiere, puede firmarla ante notary public en nuestra oficina. Atención por orden de llegada, en español.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "carta de buena moral",
    intro: 'Una carta bien ordenada se lee mejor. Te ayudamos con el formato y con los detalles de forma, y el contenido lo pone quien te conoce.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Atención en español', body: 'Te explicamos cómo se ordena la carta con palabras claras, a ti y a quien la va a firmar.' },
      { icon: 'support', title: 'Un formato claro', body: 'Encabezado, fecha, datos de quien escribe, espacio para lo que quiera contar, firma y contacto.' },
      { icon: 'idcard', title: 'Revisamos la forma, no el contenido', body: 'Vemos que tenga fecha, firma, nombre completo y contacto, y que se lea bien. Lo que dice la carta lo decide quien la escribe.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'Te atendemos por orden de llegada, sin cita, también en la tarde y los sábados.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con quien va a firmar. Si tienes dudas antes de venir, llámanos.' },
      { icon: 'pin', title: 'Fácil de ubicar', body: 'Usa "Cómo llegar" para ver la ruta desde donde estés.' },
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
          { text: 'Un formato de carta: encabezado, fecha, datos de quien escribe y su relación contigo, espacio para lo que quiera contar, firma y datos de contacto' },
          { text: 'Revisión de la forma: que tenga fecha, firma, nombre completo y contacto, y que esté legible. No revisamos ni cambiamos lo que dice' },
          { text: 'Si quien firma lo quiere, o si se lo piden, puede firmar ante notary public en nuestra oficina', href: '/notary-public/', description: 'Quien firma viene en persona con su identificación vigente.' },
          { text: 'Traducción de la carta al inglés, si la escribieron en español', href: '/inmigracion/traducciones-certificadas', description: 'Traducción completa de documentos al inglés para trámites migratorios.' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'La identificación vigente con foto de quien firma la carta, si va a firmar ante notary public' },
          { text: 'Los datos de quien necesita la carta: nombre completo y para qué trámite la pidieron' },
          { text: 'La carta o el borrador, si la persona ya empezó a escribirla' },
          { text: 'La indicación de quien te pidió la carta, si te dio una por escrito' },
        ],
      },
      {
        id: 'quien', nav: 'Para quién es', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quien ya tiene quién le escriba la carta y no sabe cómo ordenarla' },
          { text: 'La persona que va a firmar: puede venir contigo o por su cuenta' },
          { text: 'No decimos si la carta es necesaria para tu trámite ni cuántas necesitas: pregúntale a quien te la pidió' },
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
          { text: 'No escribimos la carta ni elegimos quién la firma: la escribe quien te conoce.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con los datos', body: 'Te atendemos por orden de llegada. Ven con quien va a firmar, o con sus datos y los tuyos.' },
      { title: 'Te damos el formato', body: 'Le explicamos a quien escribe cómo se ordena la carta. Lo que cuenta de ti lo decide esa persona.' },
      { title: 'Quien te conoce escribe y firma', body: 'La persona escribe con sus palabras. Revisamos la forma: fecha, firma, nombre completo y contacto. Si quiere, firma ante notary public aquí.' },
      { title: 'Tú la usas en tu trámite', body: 'Tú presentas la carta donde te la pidieron. Si hace falta traducirla, te ayudamos con eso.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Solicitud de ciudadanía americana (N-400)', body: 'Te ayudamos a llenar el formulario de ciudadanía con tus datos.', href: '/inmigracion/ciudadania-americana', image: { src: imgTramites, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' } },
      { title: 'Traducción de documentos', body: 'Traducción completa al inglés de tus documentos para trámites migratorios.', href: '/inmigracion/traducciones-certificadas', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Notary Public', body: 'Firma tus documentos ante notary public en nuestra oficina.', href: '/notary-public/', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Quién escribe la carta?', a: 'La escribe una persona que te conoce, como un amigo, un empleador o un líder de tu comunidad, con sus propias palabras. Nosotros te damos un formato y revisamos la forma. No escribimos la carta ni sugerimos qué decir.' },
      { q: '¿Cuántas cartas necesito y son obligatorias? ¿Necesito un abogado?', a: 'No lo decidimos nosotros. Pregúntale a quien te pidió la carta o a tu abogado. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).' },
      { q: '¿Debe firmarse ante notary public?', a: 'Depende de quien pide la carta. Pregúntale a esa persona o institución si lo exige. Si quien firma lo quiere o se lo piden, puede hacerlo ante notary public en nuestra oficina, en persona y con su identificación vigente.' },
      { q: '¿Se puede escribir en español?', a: 'Sí se puede escribir en español. Si la vas a presentar ante USCIS, los documentos en otro idioma necesitan traducción al inglés: revisa lo que te pidieron. Te ayudamos con la traducción en otra página de este sitio.' },
      { q: '¿Pueden escribir la carta por mí?', a: 'No. La carta es un testimonio de quien te conoce y debe salir de esa persona. Nosotros no la escribimos ni le damos el texto. Sí te damos el formato y revisamos que esté completa.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Good Moral Character Letters | Las Vegas",
  description:
    "We give you a format for a good moral character letter and review it with you. The writer says what they know of you. Las Vegas. We are not attorneys.",
  breadcrumbLabel: "Good Moral Character Letters in Las Vegas",
  service: { name: 'Good moral character letters', serviceType: 'Good moral character letter format and review' },
  hero: {
    eyebrow: "Immigration documents and support",
    heading: "Good Moral Character Letters",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
    paragraphs: [
      'A good moral character letter is a personal statement: someone who knows you writes what they know about you. If you were asked for one for an immigration process and you do not know how to organize it, we give you a format and check that it is complete.',
      'The person who signs writes in their own words: we do not write the letter or suggest what to say. If they want to, they can sign it before a notary public at our office. Service in English and Spanish. Walk-ins welcome.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "character letter",
    intro: 'A well-organized letter reads better. We help with the format and the details of form, and the content comes from the person who knows you.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain how the letter is organized in plain language, to you and to the person who will sign it.' },
      { icon: 'support', title: 'A clear format', body: 'Heading, date, the writer\'s details, space for whatever they want to share, signature and contact information.' },
      { icon: 'idcard', title: 'We review the form, not the content', body: 'We check that it has a date, signature, full name and contact information, and that it is legible. What the letter says is up to the writer.' },
      { icon: 'clock', title: 'First come, first served', body: 'Walk-ins welcome, including evenings and Saturdays.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come to the office with the person who will sign. If you have questions before coming, call us.' },
      { icon: 'pin', title: 'Easy to find', body: 'Use "Get directions" to see the route from where you are.' },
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
          { text: "A letter format: heading, date, the writer's details and relationship to you, space for whatever they want to share, signature and contact information" },
          { text: 'A review of the form: that it has a date, signature, full name and contact information, and that it is legible. We do not review or change what it says' },
          { text: 'If the writer wants to, or is asked to, they can sign before a notary public at our office', href: '/en/notary-public/', description: 'The signer comes in person with a valid ID.' },
          { text: 'Translation of the letter into English, if it was written in Spanish', href: '/en/immigration/certified-translations', description: 'Complete English translation of documents for immigration processes.' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: "The signer's valid photo ID, if they will sign before a notary public" },
          { text: 'The details of the person who needs the letter: full name and the process it was requested for' },
          { text: 'The letter or a draft, if the writer has already started' },
          { text: 'The instructions from whoever asked you for the letter, if you have them in writing' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who already have someone to write the letter and do not know how to organize it' },
          { text: 'The person who will sign: they can come with you or on their own' },
          { text: 'We do not say whether the letter is needed for your process or how many you need: ask whoever requested it' },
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
          { text: 'We do not write the letter or choose who signs it: it is written by someone who knows you.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Bring the details', body: 'Walk-ins welcome, first come, first served. Come with the person who will sign, or with their details and yours.' },
      { title: 'We give you the format', body: 'We explain to the writer how the letter is organized. What they say about you is up to them.' },
      { title: 'Someone who knows you writes and signs', body: 'They write in their own words. We review the form: date, signature, full name and contact information. If they want, they sign before a notary public here.' },
      { title: 'You use it in your process', body: 'You submit the letter where it was requested. If it needs translating, we help with that.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'U.S. citizenship application (N-400)', body: 'We help you fill out the citizenship form with your details.', href: '/en/immigration/us-citizenship', image: { src: imgTramites, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' } },
      { title: 'Document translation', body: 'Complete English translation of your documents for immigration processes.', href: '/en/immigration/certified-translations', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'Notary public', body: 'Sign your documents before a notary public at our office.', href: '/en/notary-public/', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Who writes the letter?', a: 'Someone who knows you, such as a friend, an employer or a community leader, writes it in their own words. We give you a format and review the form. We do not write the letter or suggest what to say.' },
      { q: 'How many letters do I need, and are they required? Do I need an attorney?', a: 'We do not decide that. Ask whoever requested the letter or your attorney. If you do not know which process applies to you, or you have a criminal record, a deportation order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir).' },
      { q: 'Does it have to be signed before a notary public?', a: 'It depends on who is asking for the letter. Ask that person or institution whether they require it. If the signer wants to, or is asked to, they can sign before a notary public at our office, in person and with a valid ID.' },
      { q: 'Can it be written in Spanish?', a: 'Yes. If you will submit it to USCIS, documents in another language need an English translation: check what you were asked for. We can help with the translation on another page of this site.' },
      { q: 'Can you write the letter for me?', a: 'No. The letter is a statement from someone who knows you and has to come from that person. We do not write it or give them the text. We do give you the format and check that it is complete.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

### 4.4 `src/data/inmigracion/traducciones-certificadas.ts`

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgApostillas from '../../assets/images/megamenu/datamultiservices-notary-apostillas.webp';
import imgTramites from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: "Traducción Certificada para Inmigración | Las Vegas",
  description:
    "Traducción completa al inglés de tus documentos, con la certificación del traductor que USCIS pide, en español, en Las Vegas. USCIS decide si la acepta.",
  breadcrumbLabel: "Traducciones Certificadas para Inmigración en Las Vegas",
  service: { name: 'Traducciones certificadas para inmigración', serviceType: 'Document translation with translator certification' },
  hero: {
    eyebrow: "Documentos y apoyo migratorio",
    heading: "Traducciones Certificadas para Inmigración",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
    paragraphs: [
      'USCIS pide que todo documento en otro idioma se presente con una traducción completa al inglés y con la certificación de quien tradujo. Nosotros traducimos tus documentos al inglés, completos, y quien traduce firma esa certificación.',
      'La certificación es la firma del traductor, que dice que la traducción está completa y es exacta. No es un sello del gobierno ni de USCIS, y USCIS decide si la acepta. Actas de nacimiento y de matrimonio, antecedentes y otros documentos. Atención por orden de llegada, en español.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "traducción",
    intro: 'Una traducción incompleta o con un dato mal escrito puede devolverte el trámite. La hacemos completa y la revisamos contigo.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Atención en español', body: 'Nos traes tu documento en español y te explicamos cómo queda la traducción, sin tecnicismos.' },
      { icon: 'support', title: 'Traducción completa', body: 'Traducimos todo lo que dice el documento, incluidos sellos, notas al margen y datos al reverso.' },
      { icon: 'idcard', title: 'Certificación firmada', body: 'Quien traduce firma la certificación de que la traducción está completa y es exacta.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'Te atendemos por orden de llegada, sin cita, también en la tarde y los sábados.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con una copia de tu documento. Si tienes dudas antes de venir, llámanos.' },
      { icon: 'pin', title: 'Fácil de ubicar', body: 'Usa "Cómo llegar" para ver la ruta desde donde estés.' },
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
          { text: 'Traducción completa al inglés de actas, antecedentes, constancias y otros documentos' },
          { text: 'Certificación firmada por quien traduce, que dice que la traducción está completa y es exacta' },
          { text: 'Revisión de que no falte nada: sellos, notas al margen y datos al reverso' },
          { text: 'Trabajamos con una copia legible: tu documento original se queda contigo' },
          { text: 'Apostilla de otros documentos', href: '/notary-public/apostillas-documentos', description: 'Si necesitas que tu documento valga en otro país, o apostillarlo antes de traducirlo, mira esta página.' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Una copia legible del documento, por los dos lados si tiene datos atrás' },
          { text: 'El idioma en que está escrito el documento' },
          { text: 'Cómo se escriben tus nombres en tus otros documentos, para que coincidan' },
          { text: 'La carta o la indicación de USCIS que te pidió el documento, si la tienes' },
        ],
      },
      {
        id: 'quien', nav: 'Para quién es', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quien tiene documentos en español u otro idioma y debe presentarlos ante USCIS' },
          { text: 'Quien ya sabe cuáles documentos tiene que traducir' },
          { text: 'Para el DMV o la corte, cada oficina decide qué pide: pregúntales primero' },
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
          { text: 'No prometemos que USCIS acepte la traducción ni que el documento sirva para tu trámite.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tu documento', body: 'Te atendemos por orden de llegada. Trae una copia legible de cada documento que quieras traducir.' },
      { title: 'Traducimos tu documento', body: 'Lo traducimos completo al inglés, con sellos y notas. Quien traduce firma la certificación.' },
      { title: 'Revisas la traducción', body: 'Lees que tus nombres, fechas y números estén bien escritos. Si algo no coincide, lo corregimos.' },
      { title: 'Presentas tú tus documentos', body: 'Tú presentas el documento y su traducción donde te lo pidieron. USCIS decide si los acepta.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Apostilla de acta de nacimiento', body: 'Te ayudamos a tramitar la apostilla de actas de nacimiento de Nevada.', href: '/notary-public/apostillas-actas', image: { src: imgApostillas, alt: 'Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo' } },
      { title: 'Petición familiar (I-130)', body: 'Te ayudamos a llenar el formulario de la petición por tu familiar con tus datos.', href: '/inmigracion/peticiones-familiares', image: { src: imgTramites, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' } },
      { title: 'Solicitud de ciudadanía americana (N-400)', body: 'Te ayudamos a llenar el formulario de ciudadanía con tus datos.', href: '/inmigracion/ciudadania-americana', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Qué es una traducción certificada para USCIS?', a: 'Es una traducción completa al inglés de todo el documento, acompañada de la certificación de quien tradujo: una declaración firmada de que la traducción está completa y es exacta, y de que esa persona puede traducir del idioma original al inglés. No es un sello del gobierno ni de USCIS.' },
      { q: '¿Debo traducir todo?', a: 'USCIS pide traducir lo que no esté en inglés. Revisa la lista de documentos de tu trámite o la carta que te enviaron, y trae lo que tengas que presentar. Nosotros traducimos el documento completo, sin dejar partes fuera.' },
      { q: '¿Necesito una apostilla antes de traducir?', a: 'Depende del documento y de dónde lo vas a usar. Si lo necesitas, mira la página de Apostilla de otros documentos en Notary Public.' },
      { q: '¿Sirve también para el DMV o la corte?', a: 'Cada oficina decide qué traducción pide y cómo la quiere. Pregúntales antes de traducir. Esta página es para trámites migratorios ante USCIS.' },
      { q: '¿Pueden decirme si USCIS aceptará mi documento? ¿Necesito un abogado?', a: 'No lo decidimos nosotros: USCIS decide si acepta cada documento. Si no sabes qué debes presentar, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Certified Translations for Immigration | Las Vegas",
  description:
    "Complete English translations of your documents with the translator's certification USCIS asks for, in Las Vegas. USCIS decides whether to accept them.",
  breadcrumbLabel: "Certified Translations for Immigration in Las Vegas",
  service: { name: 'Certified translations for immigration', serviceType: 'Document translation with translator certification' },
  hero: {
    eyebrow: "Immigration documents and support",
    heading: "Certified Translations for Immigration",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
    paragraphs: [
      'USCIS asks that any document in another language be submitted with a complete English translation and the translator\'s certification. We translate your documents into English, in full, and the person who translates signs that certification.',
      'The certification is the translator\'s signature, stating that the translation is complete and accurate. It is not a seal from the government or from USCIS, and USCIS decides whether to accept it. Birth and marriage certificates, background records and other documents. Service in English and Spanish. Walk-ins welcome.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "translation",
    intro: 'An incomplete translation, or one with a misspelled detail, can send your process back. We make it complete and go over it with you.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'Bring us your document and we explain how the translation looks, in plain language.' },
      { icon: 'support', title: 'Complete translation', body: 'We translate everything the document says, including stamps, margin notes and details on the back.' },
      { icon: 'idcard', title: 'Signed certification', body: 'The translator signs the certification that the translation is complete and accurate.' },
      { icon: 'clock', title: 'First come, first served', body: 'Walk-ins welcome, including evenings and Saturdays.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come to the office with a copy of your document. If you have questions before coming, call us.' },
      { icon: 'pin', title: 'Easy to find', body: 'Use "Get directions" to see the route from where you are.' },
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
          { text: 'Complete English translation of birth and marriage certificates, background records and other documents' },
          { text: "Certification signed by the translator, stating that the translation is complete and accurate" },
          { text: 'A review that nothing is missing: stamps, margin notes and details on the back' },
          { text: 'We work from a legible copy: your original stays with you' },
          { text: 'Apostille for other documents', href: '/en/notary-public/apostille-documents', description: 'If you need your document to be valid in another country, or to be apostilled before translating it, see this page.' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'A legible copy of the document, both sides if there is information on the back' },
          { text: 'The language the document is written in' },
          { text: 'How your names are spelled on your other documents, so they match' },
          { text: 'The letter or notice from USCIS that asked for the document, if you have it' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People with documents in Spanish or another language who must submit them to USCIS' },
          { text: 'People who already know which documents they need to translate' },
          { text: 'For the DMV or a court, each office decides what it asks for: check with them first' },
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
          { text: 'We do not promise that USCIS will accept the translation or that the document will work for your process.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Bring your document', body: 'Walk-ins welcome, first come, first served. Bring a legible copy of each document you want translated.' },
      { title: 'We translate your document', body: 'We translate it in full into English, with stamps and notes. The translator signs the certification.' },
      { title: 'You review the translation', body: 'You check that your names, dates and numbers are spelled correctly. If something does not match, we fix it.' },
      { title: 'You submit your documents', body: 'You submit the document and its translation where they were requested. USCIS decides whether to accept them.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Apostille of a birth certificate', body: 'We help you process the apostille of Nevada birth certificates.', href: '/en/notary-public/apostille-birth-certificate', image: { src: imgApostillas, alt: 'Official document with a gold seal and wine-colored ribbons on a desk, with a globe in the background' } },
      { title: 'Family petition (I-130)', body: 'We help you fill out the petition form for your relative with your details.', href: '/en/immigration/family-petitions', image: { src: imgTramites, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' } },
      { title: 'U.S. citizenship application (N-400)', body: 'We help you fill out the citizenship form with your details.', href: '/en/immigration/us-citizenship', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'What is a certified translation for USCIS?', a: 'It is a complete English translation of the entire document, with the translator\'s certification: a signed statement that the translation is complete and accurate, and that the translator is competent to translate from the original language into English. It is not a seal from the government or from USCIS.' },
      { q: 'Do I have to translate everything?', a: 'USCIS asks for a translation of anything not in English. Check the document list for your process or the letter you received, and bring what you have to submit. We translate the whole document, without leaving parts out.' },
      { q: 'Do I need an apostille before translating?', a: 'It depends on the document and where you will use it. If you need one, see the Apostille for other documents page under Notary Public.' },
      { q: 'Does it also work for the DMV or a court?', a: 'Each office decides what translation it asks for and how. Check with them before translating. This page is for immigration processes with USCIS.' },
      { q: 'Can you tell me whether USCIS will accept my document? Do I need an attorney?', a: 'We do not decide that: USCIS decides whether to accept each document. If you do not know what you need to submit, or you have a criminal record, a deportation order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir).' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

### 4.5 `src/data/inmigracion/formularios-inmigracion.ts`

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgTramites from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgAsesor from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: "Formularios de Inmigración en Español | Las Vegas",
  description:
    "Te ayudamos a llenar formularios de inmigración que no tienen página propia, con tus datos, en español, en Las Vegas. No somos abogados ni damos asesoría legal.",
  breadcrumbLabel: "Formularios de Inmigración en Español en Las Vegas",
  service: { name: 'Formularios de inmigración', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Documentos y apoyo migratorio",
    heading: "Formularios de Inmigración en Español",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
    paragraphs: [
      'Si tienes un formulario de USCIS que no encaja en las otras páginas, te ayudamos a llenarlo con tus datos. Tú decides cada respuesta, revisas todo y firmas. Atención por orden de llegada, en español.',
      'Esta página no te dice qué formulario necesitas: eso lo define tu trámite, tu abogado o la carta que recibiste de USCIS. Si no estás seguro, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "formulario",
    intro: 'Un formulario con un campo vacío o un dato mal escrito puede regresarte el trámite. Te ayudamos a llenarlo completo y con tus datos.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Atención en español', body: 'Te explicamos qué pide cada campo con palabras claras, desde que llegas hasta que terminamos.' },
      { icon: 'support', title: 'Tú decides y firmas', body: 'Llenamos el formulario con la información que tú nos das. Tú revisas cada respuesta y lo firmas.' },
      { icon: 'idcard', title: 'Revisamos que esté completo', body: 'Vemos que no falte ningún campo ni documento de la lista oficial del formulario.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'Te atendemos por orden de llegada, sin cita, también en la tarde y los sábados.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu formulario o tu carta de USCIS. Si tienes dudas antes de venir, llámanos.' },
      { icon: 'pin', title: 'Fácil de ubicar', body: 'Usa "Cómo llegar" para ver la ruta desde donde estés.' },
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
          { text: 'Cambio de dirección ante USCIS (formulario AR-11)' },
          { text: 'Reemplazo de tu documento de naturalización o de ciudadanía (formulario N-565)' },
          { text: 'Documento de viaje (formulario I-131): llenamos el formulario con tus datos. No decidimos si te conviene viajar' },
          { text: 'Si tu formulario no está en esta lista, llámanos antes de venir y te decimos si lo llenamos' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta y firmas tu formulario' },
        ],
      },
      {
        id: 'paginas', nav: 'Con página propia', title: 'Trámites con su propia página',
        intro: 'Si tu formulario es uno de estos, tiene su página con más detalle.',
        items: [
          { text: 'Petición familiar (I-130)', href: '/inmigracion/peticiones-familiares' },
          { text: 'Ciudadanía americana (N-400)', href: '/inmigracion/ciudadania-americana' },
          { text: 'Renovación de DACA', href: '/inmigracion/renovacion-daca' },
          { text: 'Residencia permanente', href: '/inmigracion/residencia-permanente' },
          { text: 'Renovación de residencia (I-90)', href: '/inmigracion/renovacion-residencia' },
          { text: 'Permiso de trabajo (I-765)', href: '/inmigracion/permiso-trabajo' },
          { text: 'Renovación de permiso de trabajo', href: '/inmigracion/renovacion-permiso-trabajo' },
          { text: 'Pasaporte americano', href: '/inmigracion/pasaporte-americano' },
          { text: 'Tarjeta de Social Security', href: '/inmigracion/tarjeta-social-security' },
          { text: 'Affidavit of Support (I-864)', href: '/inmigracion/affidavit-of-support' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'Las instrucciones de cada formulario dicen la lista exacta. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación vigente con foto' },
          { text: 'El formulario o la carta de USCIS que recibiste, si la tienes' },
          { text: 'Tu recibo o tu aprobación de USCIS (formulario I-797), si tienes uno' },
          { text: 'Los documentos que pide el formulario, que están en sus instrucciones' },
          { text: 'Los datos que mencione el formulario: domicilios, empleos, viajes y datos de familiares' },
        ],
      },
      {
        id: 'quien', nav: 'Para quién es', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quien ya sabe qué formulario necesita y quiere ayuda para llenarlo' },
          { text: 'Si recibiste una solicitud de más pruebas (RFE) o una carta con fecha límite, habla de inmediato con un abogado o un representante acreditado: no las respondemos' },
          { text: 'Si no sabes qué formulario te toca, no empieces por aquí: habla antes con un abogado de inmigración o un representante acreditado' },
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
          { text: 'No te decimos qué formulario te toca: lo define tu trámite, tu abogado o la carta que recibiste de USCIS.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tu formulario o tu carta', body: 'Te atendemos por orden de llegada. Trae el formulario o la carta de USCIS, tu identificación y tus documentos.' },
      { title: 'Llenamos el formulario con tus datos', body: 'Tú nos das la información y nosotros la escribimos en el formulario, campo por campo.' },
      { title: 'Revisas y firmas tú', body: 'Lees cada respuesta. Si algo está mal, lo corregimos. Tú firmas tu formulario.' },
      { title: 'Presentas tú tu formulario', body: 'Tú lo envías o lo presentas como indiquen las instrucciones del formulario.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Solicitud de residencia permanente', body: 'Te ayudamos a llenar los formularios de tu solicitud de green card.', href: '/inmigracion/residencia-permanente', image: { src: imgTramites, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' } },
      { title: 'Solicitud de ciudadanía americana (N-400)', body: 'Te ayudamos a llenar el formulario de ciudadanía con tus datos.', href: '/inmigracion/ciudadania-americana', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Contacto', body: 'Llámanos o ven a la oficina si no encuentras tu formulario en esta lista.', href: '/contacto', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Qué formularios llenan?', a: 'Los que tienen su propia página, que están en esta lista, y los de esta hoja: cambio de dirección (AR-11), reemplazo de tu documento de naturalización (N-565) y documento de viaje (I-131). Si el tuyo no aparece, llámanos antes de venir y te decimos si lo llenamos.' },
      { q: '¿Pueden decirme qué formulario necesito? ¿Necesito un abogado?', a: 'No. No decidimos qué formulario te corresponde ni si calificas. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).' },
      { q: '¿Puedo traer el formulario de otro sitio?', a: 'Sí. Tráelo y lo revisamos contigo: que tenga todos los campos, que los datos coincidan con tus documentos y que no falte nada de la lista oficial.' },
      { q: '¿Y si USCIS me mandó una carta pidiendo más pruebas?', a: 'No respondemos esas cartas. Tienen una fecha límite y una respuesta equivocada puede afectar tu trámite. Habla cuanto antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia.' },
      { q: '¿Me ayudan con el formulario para viajar (I-131)?', a: 'Te ayudamos a llenar el formulario con tus datos. No decidimos si te conviene viajar ni qué efecto tiene un viaje en tu trámite: eso lo debes consultar con un abogado de inmigración o un representante acreditado antes de salir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Other Immigration Forms Help | Las Vegas",
  description:
    "We help you fill out immigration forms not covered elsewhere, with the details you give us, in Las Vegas. We are not attorneys and give no legal advice.",
  breadcrumbLabel: "Other Immigration Forms Help in Las Vegas",
  service: { name: 'Other immigration forms help', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Immigration documents and support",
    heading: "Other Immigration Forms",
    headingAccent: "Help in Las Vegas",
    image: { src: heroImg, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
    paragraphs: [
      'If you have a USCIS form that does not fit the other pages, we help you fill it out with your details. You decide every answer, review everything and sign. Service in English and Spanish. Walk-ins welcome.',
      'This page does not tell you which form you need: that is defined by your process, your attorney or the letter you received from USCIS. If you are not sure, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir).',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "form",
    intro: 'A form with an empty field or a misspelled detail can send your process back. We help you fill it out completely and with your details.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what each field asks for in plain language, from the moment you walk in until we are done.' },
      { icon: 'support', title: 'You decide and sign', body: 'We fill out the form with the information you give us. You review every answer and sign it.' },
      { icon: 'idcard', title: 'We check it is complete', body: "We check that no field or document on the form's official list is missing." },
      { icon: 'clock', title: 'First come, first served', body: 'Walk-ins welcome, including evenings and Saturdays.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come to the office with your form or your USCIS letter. If you have questions before coming, call us.' },
      { icon: 'pin', title: 'Easy to find', body: 'Use "Get directions" to see the route from where you are.' },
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
          { text: 'Change of address with USCIS (Form AR-11)' },
          { text: 'Replacement of your naturalization or citizenship document (Form N-565)' },
          { text: 'Travel document (Form I-131): we fill out the form with your details. We do not decide whether traveling is a good idea for you' },
          { text: 'If your form is not on this list, call us before you come and we will tell you whether we fill it out' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer and sign your own form' },
        ],
      },
      {
        id: 'paginas', nav: 'Own page', title: 'Processes with their own page',
        intro: 'If your form is one of these, it has its own page with more detail.',
        items: [
          { text: 'Family petition (I-130)', href: '/en/immigration/family-petitions' },
          { text: 'U.S. citizenship (N-400)', href: '/en/immigration/us-citizenship' },
          { text: 'DACA renewal', href: '/en/immigration/daca-renewal' },
          { text: 'Permanent residency', href: '/en/immigration/permanent-residency' },
          { text: 'Green card renewal (I-90)', href: '/en/immigration/residency-renewal' },
          { text: 'Work permit (I-765)', href: '/en/immigration/work-permit' },
          { text: 'Work permit renewal', href: '/en/immigration/work-permit-renewal' },
          { text: 'U.S. passport', href: '/en/immigration/us-passport' },
          { text: 'Social Security card', href: '/en/immigration/social-security-card' },
          { text: 'Affidavit of Support (I-864)', href: '/en/immigration/affidavit-of-support' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'The instructions for each form give the exact list. If something is missing, call us before you come.',
        items: [
          { text: 'Your valid photo ID' },
          { text: 'The form or the USCIS letter you received, if you have it' },
          { text: 'Your USCIS receipt or approval notice (Form I-797), if you have one' },
          { text: 'The documents the form asks for, which are listed in its instructions' },
          { text: 'The details the form mentions: addresses, jobs, trips and family details' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who already know which form they need and want help filling it out' },
          { text: 'If you received a request for evidence (RFE) or a letter with a deadline, speak right away with an attorney or an accredited representative: we do not respond to them' },
          { text: 'If you do not know which form applies to you, do not start here: speak first with an immigration attorney or an accredited representative' },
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
          { text: 'We do not tell you which form applies to you: that is defined by your process, your attorney or the letter you received from USCIS.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Bring your form or your letter', body: 'Walk-ins welcome, first come, first served. Bring the form or the USCIS letter, your ID and your documents.' },
      { title: 'We fill out the form with your details', body: 'You give us the information and we write it on the form, field by field.' },
      { title: 'You review and sign', body: 'You read every answer. If something is wrong, we fix it. You sign your own form.' },
      { title: 'You submit your form', body: 'You mail it or submit it as the form instructions indicate.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Permanent residency application', body: 'We help you fill out the forms for your green card application.', href: '/en/immigration/permanent-residency', image: { src: imgTramites, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' } },
      { title: 'U.S. citizenship application (N-400)', body: 'We help you fill out the citizenship form with your details.', href: '/en/immigration/us-citizenship', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'Contact', body: 'Call us or come to the office if you do not find your form on this list.', href: '/en/contact', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a gray suit seated at his desk in the office" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Which forms do you fill out?', a: 'The ones with their own page, which are on this list, and the ones on this sheet: change of address (AR-11), replacement of your naturalization document (N-565) and travel document (I-131). If yours is not listed, call us before you come and we will tell you whether we fill it out.' },
      { q: 'Can you tell me which form I need? Do I need an attorney?', a: 'No. We do not decide which form applies to you or whether you qualify. If you do not know which process applies to you, or you have a criminal record, a deportation order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir).' },
      { q: 'Can I bring a form I got somewhere else?', a: 'Yes. Bring it and we go over it with you: that every field is filled in, that the details match your documents and that nothing on the official list is missing.' },
      { q: 'What if USCIS sent me a letter asking for more evidence?', a: 'We do not respond to those letters. They have a deadline, and a wrong answer can affect your process. Speak as soon as possible with an immigration attorney or a representative accredited by the Department of Justice.' },
      { q: 'Do you help with the travel document form (I-131)?', a: 'We help you fill out the form with your details. We do not decide whether traveling is a good idea or how a trip affects your process: ask an immigration attorney or an accredited representative before you leave.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
```

## 5. Reporte de verificación (script en node sobre los bloques de arriba)

Largos de `title` (máx. 60) y `description` (máx. 160), contados con script. Todos dentro del límite.

| Página | Title ES | Meta ES | Title EN | Meta EN |
|---|---|---|---|---|
| tarjeta-social-security | 49 | 151 | 42 | 143 |
| affidavit-of-support | 49 | 157 | 48 | 126 |
| cartas-buena-moral | 44 | 159 | 40 | 150 |
| traducciones-certificadas | 51 | 152 | 50 | 151 |
| formularios-inmigracion | 49 | 160 | 40 | 152 |

También verificado por script en las 10 versiones: `breadcrumbLabel` = `heading + ' ' + headingAccent`; 4 pasos, 3 tarjetas, 5 FAQ, 6 features; íconos válidos; mismos ids y `tone` de grupos ES/EN; mismas imágenes de tarjeta ES/EN; las 4 filas fijas del mapa §4 literales y en orden + 1 propia en el grupo de exclusión; sin "—", "sin sorpresas", "agendar", "cita previa", "notario/notaría/notarial", "licenciado", "garantizamos/guarantee", "consultor/consultant/specialist", "acompañamos"; "gratis/free" solo en SSA y solo en el aviso, el hero, la meta y la FAQ de costo (el aviso repetido); "certificad/certifi" solo en `traducciones-certificadas` (y en slugs de enlaces, ver Notas técnicas); "Service in English and Spanish" en el hero y en el primer feature EN de cada página.

## 6. Desvíos del mapa

1. **Pasos:** 4, no 3 (indicación del encargo: mismas cantidades que las páginas existentes). Se agrega "Presentas tú" (supuesto C4) como paso 4.
2. **Id del grupo de exclusión:** `no-hacemos` (como el mapa §1) en vez de `no-cubre` (el que usan las páginas existentes). El test solo mira el título; si se prefiere uniformidad con `negocio/`, cambiar a `no-cubre`.
3. **SSA, FAQ 1:** el mapa propone "¿Es gratis en el Social Security?". Se usa "¿Cuánto cuesta este trámite?" y la respuesta empieza con el aviso literal, para que "gratis" solo aparezca dentro del aviso (regla del encargo). La FAQ "¿Entonces por qué cobran?" se fusiona en esa respuesta (5 FAQ en total).
4. **SSA, aviso en el grupo `aviso`:** primer grupo de `includes` como fila destacada (nota técnica §9.6 del mapa); además es el primer párrafo del hero y la meta. Hace falta decidir cómo se dibuja el recuadro (duda D1).
5. **SSA, enlaces cruzados a permiso de trabajo y residencia:** el mapa dice "puedes pedirla en el mismo trámite"; se escribe como "el formulario trae una pregunta para pedir tu tarjeta" con "revisa las instrucciones vigentes en uscis.gov", porque E8(b) no está verificado (duda D2).
6. **SSA, `quien`:** se agrega "no preparamos tarjetas de menores de edad" (supuesto C8).
7. **SSA, fila propia de exclusión:** el mapa dice "No somos el Social Security, no damos citas y no emitimos tarjetas". Se escribe "no damos citas con esa oficina" (ES) y "we do not set up visits at its offices" (EN) para que no se lea como que ofrecemos citas y para no pisar el test EN de "appointment".
8. **Affidavit, FAQ:** el mapa pide "¿Qué es el I-864?" y "¿Y el I-864A?" por separado. Se juntan en una sola FAQ para dejar lugar a "¿Qué documentos pide?" y a la de "¿Es lo mismo que un affidavit de Notary Public?". "¿Necesito abogado?" y "¿Puedo ser patrocinador si mis ingresos no alcanzan?" se fusionan con "¿Pueden decirme si califico?" en una sola pregunta (con la fórmula del abogado).
9. **Affidavit, hero:** el mapa pide una línea de desambiguación al inicio; está como primera frase del primer párrafo. El enlace a `/notary-public/affidavit` va en el grupo `quien` (los párrafos del hero son texto plano, sin enlaces), y de nuevo en la tarjeta 3.
10. **Affidavit, enlace a transcripciones:** el mapa pide una línea con enlace a `/irs/transcripciones` y sin tarjeta; va como ítem con `href` dentro de `documentos`.
11. **Cartas, 4ª FAQ (¿Se puede escribir en español?):** el mapa dice "USCIS pide traducción". Se redacta como "los documentos en otro idioma necesitan traducción al inglés: revisa lo que te pidieron" (E11 sin verificar).
12. **Cartas, tarjeta y texto de traducciones:** se llama "Traducción de documentos" y no "Traducciones certificadas", porque la palabra solo está permitida en la página de traducciones (test).
13. **Cartas, "cuántas cartas necesito" y "obligatoria":** se fusionan con "¿Necesito abogado?" (fórmula) en una FAQ. No se dice que USCIS las pida (E12).
14. **Traducciones, "¿Puedo traducirlo yo?":** el mapa la lista, pero la fuente es secundaria y la respuesta depende de E11. Se reemplaza por "¿Sirve también para el DMV o la corte?" y la respuesta del abogado queda en la FAQ 5. Si E11 se verifica, se puede agregar.
15. **Traducciones, "certificados":** en la lista de documentos se escribe "constancias" y no "certificados", para no sumar otra palabra con `certificad` (aunque la página tenga excepción).
16. **Formularios, hoja "otros":** el mapa dice que ningún formulario se publica hasta que el cliente confirme C2 y que mientras tanto solo van las tarjetas de enlaces. Se publican AR-11, N-565 e I-131 como "ejemplos provisionales" según el supuesto de C2 en el documento de dudas (y el encargo). Si C2 no se confirma, quitar las 3 primeras filas de `incluye` y la FAQ 5 (I-131), y la página queda como índice de enlaces (duda D4).
17. **Formularios, N-565:** en ES se escribe "documento de naturalización o de ciudadanía" y no "certificado de naturalización" (palabra prohibida fuera de traducciones). En EN se escribe igual "naturalization or citizenship document".
18. **Formularios, grupo `paginas`:** se agrega un grupo de enlaces con 10 trámites (mapa: "se listan solo como enlaces"). No incluye `asilo` (noindex) ni `pasaporte-otros-paises`,, ni cartas de buena moral ni traducciones (no son formularios); sí lista las 10 páginas de formularios restantes; ver duda D5.
19. **Tarjetas:** el mapa §5 da 3 tarjetas por página; se respetan todas. En `formularios-inmigracion` la tarjeta 3 es `/contacto` (EN: `/en/contact`), como en el mapa; en `cartas-buena-moral` la tarjeta 3 es `/notary-public/` (titulada "Notary Public"). El mapa §5 nombra `traducciones` como tarjeta 2 en `cartas-buena-moral`: se mantiene con título "Traducción de documentos".
20. **Imágenes:** hero igual en las 5 (única imagen del bloque "Documentos"); las tarjetas usan imágenes distintas del hero (`tramites`, `fachada`, `itin-ein`, `notary-*`, `cta/contacta`). La fachada y `tramites` se repiten entre las 5 páginas hermanas; se resuelve con los heroes propios de E15.

## 7. Notas técnicas para quien implemente

1. **Excepción de test para `traducciones-certificadas`:** `expectLegalCopy` (ES) rechaza `certificad` fuera de "copia certificada" y `expectLegalCopyEn` rechaza `certifi` fuera de "birth/marriage certificate" y "certified copy". Esta página usa "certificada/certificación" y "certified/certification" solo para la certificación del traductor (H1, title, meta, hero, features, FAQ y exclusión). Agregar una opción por página (p. ej. `allowCertified`) a `expectServicePageBasics` y a `describeEnServicePages` que quite esas palabras de la revisión **solo** para esa página.
2. **Slugs con palabras prohibidas en enlaces de otras páginas:** las otras páginas enlazan a `/inmigracion/traducciones-certificadas` (ES) y a `/en/immigration/certified-translations` (EN). El test mira el HTML de `<main>` con los `href`, así que `certificad` y `certifi` aparecen en esos enlaces (en `cartas-buena-moral` y en otras 3 a 5 páginas del tema). Hay que quitar los `href` antes de aplicar la regla, o tolerar ese slug (como ya se tolera `birth-certificate` en EN).
3. **Slugs `notary-public` en EN:** `expectLegalCopyEn` rechaza `\bnotary\b(?! public)`, que también coincide con el slug `/en/notary-public/...` en un `href` (guion en vez de espacio). Las páginas de este lote que enlazan a Notary Public en EN (`affidavit-of-support`, `cartas-buena-moral`, `traducciones-certificadas`) fallarían. Misma solución que en la nota 2: quitar los `href` del texto revisado, o correr los tests de Inmigración EN con `allowNotary: true`. En los textos visibles de EN se escribe siempre "notary public", nunca "notary" solo (E2).
4. **`noCubreTexts` y títulos:** las 5 páginas usan "Lo que no cubre" / "What's not covered" como título del grupo (`noCubreTitle` por defecto) y las 4 filas fijas del mapa §4 al inicio: caben en `NO_CUBRE_INMIGRACION(_EN)`.
5. **Breadcrumb EN:** ver mapa §9.1 (clave `immigration`).
6. **`routes.ts`:** las 5 gemelas con `enBuilt: true` (pilar con barra final, hijas sin).
7. **Aviso de SSA:** el grupo `aviso` hoy se dibuja como un grupo `include` normal. Debe quedar como recuadro destacado (ver duda D1).

## 8. Dudas nuevas

D1. **Aviso de SSA como recuadro:** el aviso está en el grupo `aviso` (primer grupo de `includes`), pero ese componente no tiene estilo de recuadro. DECISIONES §1.9 pide "recuadro visible y con letra que resalte". Decidir si se extiende `IncludesNav` (p. ej. `tone: 'notice'`) o `ServiceHero` (campo `notice`), y si el aviso del hero debe verse en el mismo recuadro. Hoy el aviso aparece 4 veces en la página (meta, hero, grupo `aviso`, FAQ 1). Supuesto: se deja así, con el texto aprobado en DECISIONES §1.9. Cambia: `tarjeta-social-security` ES y EN.

D2. **SSA en el I-765 y el I-485 (E8 b):** la página dice que esos formularios traen una pregunta para pedir la tarjeta de Social Security (en la descripción de dos enlaces y en la FAQ 3), con "revisa las instrucciones vigentes en uscis.gov". Si E8(b) no se confirma en las instrucciones vigentes, hay que quitar los dos ítems con `href` y la FAQ 3. Cambia: `tarjeta-social-security` ES y EN (y las menciones equivalentes en `permiso-trabajo` y `residencia-permanente`).

D3. **SSA, "tarjeta de un hijo":** el supuesto C8 deja fuera tarjetas de menores. La página lo dice ("No preparamos tarjetas de menores de edad"). Es una exclusión que el cliente puede querer revertir; confirmar con la pregunta 65.

D4. **Formularios "otros":** AR-11, N-565 e I-131 se publican como ejemplos provisionales según el supuesto de C2. El I-131 es el de mayor riesgo (viajar puede afectar el estatus): lleva la fila "no decidimos si te conviene viajar" en `incluye` y una FAQ propia. Confirmar con el cliente (pregunta 59) antes de publicar; si no se confirma, se quitan.

D5. **Formularios, índice de enlaces:** el grupo `paginas` lista 10 trámites y deja fuera `asilo` (por `noindex`, para no empujar tráfico a la de mayor riesgo) y `pasaporte-otros-paises`. Si se prefiere enlazarlas, sumar los dos ítems en ES y EN. El mapa no dice qué hacer; supuesto: omitirlas.

D6. **"Sin cita" y "orden de llegada":** los features dicen "sin cita, también en la tarde y los sábados" (copiado de las otras hijas). Confirmar que aplica a Inmigración fuera de temporada de taxes (misma duda 12 de Negocio).

D7. **Affidavit y notary public (E8 a):** la página no afirma nada sobre cómo se firma el I-864/I-864A. La FAQ 3 dice "las instrucciones vigentes de USCIS dicen cómo se firma cada formulario; te las mostramos". Si E8(a) se verifica, reemplazar por la respuesta concreta, y, si el I-864A sí requiere notary public, agregar enlace al servicio. El paso 3 repite la misma frase.

D8. **Traducciones, quién traduce (C10):** la página dice "nosotros traducimos" y "quien traduce firma la certificación". Si el cliente trabaja con un traductor externo, hay que decirlo ("trabajamos con un traductor") en `incluye`, la FAQ 1 y los pasos. Pendiente de pregunta 67.

D9. **Cartas y firma ante notary public en la oficina:** la página afirma que quien firma puede hacerlo en nuestra oficina ante notary public. Depende de que el notary public de la oficina tenga nombramiento vigente (E2 resuelta); confirmar.

D10. **"Te decimos si lo llenamos" (formularios):** "si tu formulario no está en esta lista, llámanos y te decimos si lo llenamos" no promete formularios no listados, pero deja la puerta abierta. Si se quiere cerrarla del todo, quitar esa fila y la última frase de la FAQ 1.

D11. **Hero compartido:** el hero de las 5 es el mismo archivo `inmigracion-documentos`, igual que en el resto del bloque "Documentos y Apoyo" (7 hermanas). Mismo problema que E15; se resuelve con los heroes propios #12 a #16 de mapa §6.

D12. **Tono de la meta de SSA:** la meta repite el aviso literal ("Este trámite es gratis en el Social Security. Cobramos por ayudarte a llenar el formulario SS-5..."). Si el equipo prefiere que la palabra "gratis" no salga en el snippet de Google, hay que decidirlo con E9 (¿el aviso debe estar fuera de la página?); el supuesto es dejarlo, porque ayuda a que el aviso se vea antes de entrar.
