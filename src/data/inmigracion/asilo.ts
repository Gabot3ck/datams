// noindex,follow (ES y EN): lo marca ROUTES en src/config/routes.ts (decisión del usuario 2026-12-03, duda C3).
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgAsesor from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import imgContacta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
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
      { icon: 'language', title: 'En español', body: 'Te leemos cada pregunta del formulario en español. Las respuestas son tuyas.' },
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
        id: 'no-cubre', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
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
      { icon: 'language', title: 'In English and Spanish', body: 'We go through each question on the form with you. The answers are yours.' },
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
        id: 'no-cubre', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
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
