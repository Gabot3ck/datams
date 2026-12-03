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
    notice: 'Este trámite es gratis en el Social Security. Nosotros cobramos por ayudarte a prepararlo.',
    paragraphs: [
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
      { icon: 'language', title: 'Atención en español', body: 'Te leemos cada pregunta del formulario en español y revisamos que estén los documentos de la lista oficial.' },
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
          { text: 'Este servicio es para tu propia tarjeta. No llenamos solicitudes para menores de edad' },
          { text: '¿Buscas un ITIN? No es un número de Social Security', href: '/itin-ein/solicitar-itin', description: 'El ITIN lo emite el IRS y es otro trámite. Mira Solicitud de ITIN.' },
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
    notice: 'This service is free at Social Security. We charge for helping you prepare it.',
    paragraphs: [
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
      { icon: 'language', title: 'Service in English and Spanish', body: 'We go through each question on the form with you and check that the documents on the official list are there.' },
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
          { text: 'This service is for your own card. We do not fill out applications for minors' },
          { text: 'Looking for an ITIN? It is not a Social Security number', href: '/en/itin-ein/itin-application', description: 'The IRS issues the ITIN and it is a different process. See ITIN application.' },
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
          { text: 'We are not Social Security, we do not book appointments at its offices and we do not issue cards.' },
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
