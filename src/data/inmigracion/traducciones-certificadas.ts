import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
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
      'USCIS pide que todo documento en otro idioma se presente con una traducción completa al inglés y con la certificación de quien tradujo. Nosotros traducimos tus documentos al inglés, completos: la traducción la hace alguien de nuestra oficina, que firma esa certificación.',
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
      { icon: 'idcard', title: 'Traducción hecha en la oficina', body: 'Traduce alguien de nuestra oficina, que firma la certificación de que la traducción está completa y es exacta.' },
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
          { text: 'Apostilla de otros documentos', href: '/notary-public/apostillas-documentos', description: 'Si necesitas que un documento de Nevada valga en otro país, mira esta página.' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Una copia legible del documento, por los dos lados si tiene datos atrás' },
          { text: 'Cómo se escriben tus nombres en tus otros documentos, para que coincidan' },
          { text: 'La carta o la indicación de USCIS que te pidió el documento, si la tienes' },
        ],
      },
      {
        id: 'quien', nav: 'Para quién es', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quien tiene documentos en español y debe presentarlos ante USCIS' },
          { text: 'Quien ya sabe cuáles documentos tiene que traducir' },
          { text: 'Para el DMV o la corte, cada oficina decide qué pide: pregúntales primero' },
        ],
      },
      {
        id: 'no-cubre', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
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
      { title: 'Traducimos tu documento', body: 'Alguien de nuestra oficina lo traduce completo al inglés, con sellos y notas, y firma la certificación.' },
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
    items: [
      { q: '¿Qué es una traducción certificada para USCIS?', a: 'Es una traducción completa al inglés de todo el documento, acompañada de la certificación de quien tradujo: una declaración firmada de que la traducción está completa y es exacta, y de que esa persona puede traducir del idioma original al inglés. No es un sello del gobierno ni de USCIS.' },
      { q: '¿De qué idiomas traducen?', a: 'Del español al inglés y del inglés al español. Para USCIS, la traducción es al inglés. Si es para una oficina de otro país, pregunta antes si acepta nuestra traducción o si pide un traductor autorizado allá.' },
      { q: '¿Debo traducir todo?', a: 'USCIS pide traducir lo que no esté en inglés. Revisa la lista de documentos de tu trámite o la carta que te enviaron, y trae lo que tengas que presentar. Nosotros traducimos el documento completo, sin dejar partes fuera.' },
      { q: '¿Necesito una apostilla antes de traducir?', a: 'Para USCIS, las instrucciones de cada formulario dicen qué documentos piden y cómo. La apostilla sirve para que un documento de Nevada valga en otro país; si es tu caso, mira la página de Apostilla de otros documentos.' },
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
      'USCIS asks that any document in another language be submitted with a complete English translation and the translator\'s certification. We translate your documents into English, in full: someone from our office does the translation and signs that certification.',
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
      { icon: 'idcard', title: 'Translated in our office', body: 'Someone from our office translates it and signs the certification that the translation is complete and accurate.' },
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
          { text: 'Apostille for other documents', href: '/en/notary-public/apostille-documents', description: 'If you need a Nevada document to be valid in another country, see this page.' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'A legible copy of the document, both sides if there is information on the back' },
          { text: 'How your names are spelled on your other documents, so they match' },
          { text: 'The letter or notice from USCIS that asked for the document, if you have it' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People with documents in Spanish who must submit them to USCIS' },
          { text: 'People who already know which documents they need to translate' },
          { text: 'For the DMV or a court, each office decides what it asks for: check with them first' },
        ],
      },
      {
        id: 'no-cubre', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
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
      { title: 'We translate your document', body: 'Someone from our office translates it in full into English, with stamps and notes, and signs the certification.' },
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
    items: [
      { q: 'What is a certified translation for USCIS?', a: 'It is a complete English translation of the entire document, with the translator\'s certification: a signed statement that the translation is complete and accurate, and that the translator is competent to translate from the original language into English. It is not a seal from the government or from USCIS.' },
      { q: 'Which languages do you translate?', a: 'Spanish to English and English to Spanish. For USCIS, the translation is into English. If it is for an office in another country, ask first whether it accepts our translation or requires a translator authorized there.' },
      { q: 'Do I have to translate everything?', a: 'USCIS asks for a translation of anything not in English. Check the document list for your process or the letter you received, and bring what you have to submit. We translate the whole document, without leaving parts out.' },
      { q: 'Do I need an apostille before translating?', a: 'For USCIS, the instructions of each form say which documents they ask for and how. An apostille makes a Nevada document valid in another country; if that is your case, see the Apostille for other documents page.' },
      { q: 'Does it also work for the DMV or a court?', a: 'Each office decides what translation it asks for and how. Check with them before translating. This page is for immigration processes with USCIS.' },
      { q: 'Can you tell me whether USCIS will accept my document? Do I need an attorney?', a: 'We do not decide that: USCIS decides whether to accept each document. If you do not know what you need to submit, or you have a criminal record, a deportation order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir).' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
