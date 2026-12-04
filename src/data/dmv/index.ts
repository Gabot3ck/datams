import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { NOTICE, NO_CUBRE_DMV, NO_CUBRE_DMV_EN } from './shared';

import imgAuto from '../../assets/images/megamenu/datamultiservices-dmv.webp';
import imgFormulario from '../../assets/images/inmigracion/datamultiservices-inmigracion-formularios-inmigracion-las-vegas.webp';
import imgAgenda from '../../assets/images/taxes/datamultiservices-taxes-extension-las-vegas.webp';
import imgLaptop from '../../assets/images/megamenu/datamultiservices-otros.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';

const es: ServicePageContent = {
  title: 'Servicios DMV en Español | Las Vegas',
  description: 'Te ayudamos a preparar tus trámites del DMV en español: cita, formularios, registración, título, licencia y traducciones. No somos el DMV.',
  breadcrumbLabel: 'Servicios DMV en Español en Las Vegas',
  service: { name: 'Servicios DMV', serviceType: 'Motor vehicle document preparation' },
  hero: {
    eyebrow: 'Servicios DMV',
    heading: 'Servicios DMV en Español',
    headingAccent: 'en Las Vegas',
    image: { src: imgAuto, alt: 'Mano que apoya un sobre blanco con unas llaves de auto sobre el techo de un carro color arena, con montañas del desierto al fondo' },
    notice: NOTICE.es,
    paragraphs: [
      'Los trámites del DMV de Nevada piden formularios, documentos originales y, muchas veces, una cita. Aquí te explicamos en español qué pide cada trámite y te ayudamos a preparar tus documentos con tus datos, para que vayas al DMV con todo listo.',
      'No somos abogados ni damos asesoría legal. Nuestra oficina te atiende por orden de llegada, sin cita. La cita del DMV es otra cosa: es gratis y la sacas tú.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué preparar tus trámites del DMV con',
    headingAccent: 'nosotros',
    intro: 'Un documento que falta o un formulario mal llenado puede costarte otra ida al DMV. Revisamos todo contigo antes de que vayas.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué pide el DMV y cómo llenar cada campo, sin tecnicismos.' },
      { icon: 'support', title: 'Revisamos tus documentos', body: 'Repasamos contigo la lista de documentos de tu trámite, para que no te falte ninguno.' },
      { icon: 'idcard', title: 'Tú decides y tú firmas', body: 'Preparamos con la información que tú nos das. Tú revisas y firmas tus formularios.' },
      { icon: 'clock', title: 'La cita es gratis y es tuya', body: 'El DMV no cobra por las citas. La sacas tú, a tu nombre, y te acompañamos para que lo hagas bien.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus documentos originales. Te decimos cómo llegar.' },
      { icon: 'pin', title: 'Por orden de llegada', body: 'Te atendemos sin cita. Si es urgente, llámanos antes de venir.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que necesitas',
    headingAccent: 'saber antes de venir',
    groups: [
      {
        id: 'servicios',
        nav: 'Nuestros servicios',
        title: 'Nuestros servicios DMV',
        items: [
          { text: 'Servicios para tu cita del DMV', href: '/dmv/citas-dmv', description: 'Te ayudamos a sacar tu cita y a preparar tus documentos.' },
          { text: 'Servicios de formularios DMV', href: '/dmv/formularios-dmv', description: 'Preparamos tus formularios con tus datos, en español.' },
          { text: 'Servicios de registración de vehículo', href: '/dmv/registracion-vehiculo', description: 'Te ayudamos a preparar y presentar tu registración.' },
          { text: 'Duplicado de título de vehículo o remolque', href: '/dmv/duplicado-titulo', description: 'Para vehículos particulares y remolques titulados en Nevada.' },
          { text: 'Licencia y permiso de conducir', href: '/dmv/permiso-conducir', description: 'Primera vez, renovación, permiso de aprendiz y Driver Authorization Card.' },
          { text: 'Servicios de traducción para el DMV', href: '/dmv/traducciones-dmv', description: 'Documentos en otro idioma para tus trámites del DMV.' },
        ],
      },
      {
        id: 'caso',
        nav: '¿Cuál es tu caso?',
        title: '¿Cuál es tu caso?',
        items: [
          { text: 'Necesito una cita del DMV', href: '/dmv/citas-dmv', description: 'Cómo sacarla gratis, a tu nombre, y qué llevar.' },
          { text: 'Me mudé a Nevada con mi carro', href: '/dmv/registracion-vehiculo', description: 'Registración, seguro de Nevada y emisiones en Clark County.' },
          { text: 'Perdí el título de mi carro o de mi remolque', href: '/dmv/duplicado-titulo', description: 'Formulario VP 012 y quién puede pedirlo.' },
          { text: 'Mi licencia se vence', href: '/dmv/permiso-conducir', description: 'El DMV habilita la renovación 60 días antes.' },
          { text: 'Mi documento está en otro idioma', href: '/dmv/traducciones-dmv', description: 'Qué pide el DMV para una traducción.' },
          { text: 'No sé qué formulario necesito', href: '/dmv/formularios-dmv', description: 'Te ayudamos a ubicarlo y a llenarlo.' },
        ],
      },
      {
        id: 'no-cubre',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: NO_CUBRE_DMV.map((text) => ({ text })),
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada. Trae tu identificación y los documentos de tu trámite.' },
      { title: 'Confirmamos tu trámite y tus documentos', body: 'Repasamos contigo qué trámite necesitas, qué documentos originales pide el DMV y si te hace falta cita.' },
      { title: 'Preparamos contigo y vas al DMV con todo listo', body: 'Llenamos los formularios con tus datos. Tú revisas cada respuesta y firmas.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Lo que más nos piden',
    heading: 'Los servicios que',
    headingAccent: 'más nos piden',
    cards: [
      { title: 'Servicios para tu cita del DMV', body: 'Te ayudamos a sacar tu cita, que es gratis, y a preparar tus documentos.', href: '/dmv/citas-dmv', image: { src: imgLaptop, alt: 'Hombre escribiendo en una laptop con un formulario en línea, junto a un currículum, una pluma, un café helado y un teléfono con un calendario' } },
      { title: 'Servicios de formularios DMV', body: 'Preparamos tus formularios con tus datos, en español.', href: '/dmv/formularios-dmv', image: { src: imgFormulario, alt: 'Mujer resaltando con un marcador amarillo un renglón de un documento, junto a unas carpetas y una taza de té sobre una mesa de madera' } },
      { title: 'Licencia y permiso de conducir', body: 'El DMV habilita la renovación 60 días antes. Ven con tiempo.', href: '/dmv/permiso-conducir', image: { src: imgAgenda, alt: 'Mano con una pluma sobre una agenda con calendario, junto a una pila de sobres, una taza de café y un reloj de pared' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Ustedes son el DMV?', a: 'No. Somos un negocio independiente que te ayuda a preparar tus documentos. No estamos afiliados al DMV de Nevada ni a ninguna otra agencia del gobierno. El DMV decide si aprueba tu trámite.' },
      { q: '¿Cuesta algo la cita del DMV?', a: 'No. El DMV no cobra por las citas. Nosotros cobramos por ayudarte a preparar tus documentos, no por la cita. Las tarifas del DMV se pagan al DMV.' },
      { q: '¿Me consiguen una cita más rápido?', a: 'No. Las citas las da el DMV, son gratis y cada persona saca la suya, a su nombre. Venir con nosotros no te pasa antes que a otra persona.' },
      { q: '¿Necesito cita para venir con ustedes?', a: 'No. Te atendemos por orden de llegada. Trae tu identificación y los documentos de tu trámite. Si es urgente, llámanos antes de venir.' },
      { q: '¿Me atienden en inglés?', a: 'Sí. Te atendemos en español y en inglés.' },
      { q: '¿Pueden asesorarme legalmente sobre mi trámite?', a: 'No. No somos abogados ni damos asesoría legal. Te ayudamos a preparar documentos con la información que tú nos das.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'DMV Services in English and Spanish | Las Vegas',
  description: 'We help you prepare your Nevada DMV paperwork in English or Spanish: appointment, forms, registration, title, license and translations. Not the DMV.',
  breadcrumbLabel: 'DMV Services in Las Vegas',
  service: { name: 'DMV services', serviceType: 'Motor vehicle document preparation' },
  hero: {
    eyebrow: 'DMV Services',
    heading: 'DMV Services',
    headingAccent: 'in Las Vegas',
    image: { src: imgAuto, alt: 'Hand resting a white envelope with car keys on the roof of a sand-colored car, with desert mountains in the background' },
    notice: NOTICE.en,
    paragraphs: [
      'Nevada DMV transactions ask for forms, original documents and, often, an appointment. We explain in plain language what each one needs and help you prepare your documents with your information, so you go to the DMV with everything ready.',
      'We are not attorneys and do not give legal advice. Our office is first come, first served, no appointment needed. The DMV appointment is a different thing: it is free and you get it yourself.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why prepare your DMV paperwork with',
    headingAccent: 'us',
    intro: 'A missing document or a form filled out wrong can cost you another trip to the DMV. We go over everything with you before you go.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what the DMV asks for and how to fill out each field, in plain language.' },
      { icon: 'support', title: 'We review your documents', body: 'We go over the document list for your transaction with you, so nothing is missing.' },
      { icon: 'idcard', title: 'You decide and you sign', body: 'We prepare with the information you give us. You review and sign your forms.' },
      { icon: 'clock', title: 'The appointment is free and it is yours', body: 'The DMV does not charge for appointments. You get it yourself, in your name, and we guide you through it.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your original documents. We tell you how to get here.' },
      { icon: 'pin', title: 'First come, first served', body: 'Walk-ins welcome. If it is urgent, call us before you come.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything you need',
    headingAccent: 'to know before you come',
    groups: [
      {
        id: 'servicios',
        nav: 'Our services',
        title: 'Our DMV services',
        items: [
          { text: 'Services for your DMV appointment', href: '/en/dmv/dmv-appointments', description: 'We help you get your appointment and prepare your documents.' },
          { text: 'DMV form preparation services', href: '/en/dmv/dmv-forms', description: 'We prepare your forms with your information, in plain language.' },
          { text: 'Vehicle registration services', href: '/en/dmv/vehicle-registration', description: 'We help you prepare and file your registration.' },
          { text: 'Duplicate title for a vehicle or trailer', href: '/en/dmv/title-duplicate', description: 'For personal vehicles and trailers titled in Nevada.' },
          { text: "Driver's license and permit help", href: '/en/dmv/drivers-permit', description: 'First license, renewal, instruction permit and Driver Authorization Card.' },
          { text: 'Translation services for the DMV', href: '/en/dmv/dmv-translations', description: 'Documents in another language for your DMV transactions.' },
        ],
      },
      {
        id: 'caso',
        nav: "What's your case?",
        title: "What's your case?",
        items: [
          { text: 'I need a DMV appointment', href: '/en/dmv/dmv-appointments', description: 'How to get one for free, in your name, and what to bring.' },
          { text: 'I moved to Nevada with my car', href: '/en/dmv/vehicle-registration', description: 'Registration, Nevada insurance and emissions in Clark County.' },
          { text: 'I lost the title to my car or trailer', href: '/en/dmv/title-duplicate', description: 'Form VP 012 and who can request it.' },
          { text: 'My license is about to expire', href: '/en/dmv/drivers-permit', description: 'The DMV opens renewal 60 days before.' },
          { text: 'My document is in another language', href: '/en/dmv/dmv-translations', description: 'What the DMV asks for in a translation.' },
          { text: 'I do not know which form I need', href: '/en/dmv/dmv-forms', description: 'We help you find it and fill it out.' },
        ],
      },
      {
        id: 'no-cubre',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: NO_CUBRE_DMV_EN.map((text) => ({ text })),
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served. Bring your ID and the documents for your transaction.' },
      { title: 'We confirm your transaction and your documents', body: 'We go over which transaction you need, which original documents the DMV asks for and whether you need an appointment.' },
      { title: 'We prepare with you and you go to the DMV ready', body: 'We fill out the forms with your information. You review every answer and sign.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Most requested',
    heading: 'The services',
    headingAccent: 'people ask for most',
    cards: [
      { title: 'Services for your DMV appointment', body: 'We help you get your appointment, which is free, and prepare your documents.', href: '/en/dmv/dmv-appointments', image: { src: imgLaptop, alt: 'Man typing on a laptop with an online form, next to a resume, a pen, an iced coffee and a phone showing a calendar' } },
      { title: 'DMV form preparation services', body: 'We prepare your forms with your information, in plain language.', href: '/en/dmv/dmv-forms', image: { src: imgFormulario, alt: 'Woman highlighting a line of a document with a yellow marker, next to some folders and a cup of tea on a wooden table' } },
      { title: "Driver's license and permit help", body: 'The DMV opens renewal 60 days before. Come in early.', href: '/en/dmv/drivers-permit', image: { src: imgAgenda, alt: 'Hand holding a pen over a planner with a calendar, next to a stack of envelopes, a coffee cup and a wall clock' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Are you the DMV?', a: 'No. We are an independent business that helps you prepare your documents. We are not affiliated with the Nevada DMV or any other government agency. The DMV decides whether to approve your transaction.' },
      { q: 'Does the DMV appointment cost anything?', a: 'No. The DMV does not charge for appointments. We charge for helping you prepare your documents, not for the appointment. DMV fees are paid to the DMV.' },
      { q: 'Can you get me an appointment sooner?', a: 'No. The DMV gives out the appointments, they are free and each person gets their own, in their name. Coming to us does not move you ahead of anyone else.' },
      { q: 'Do I need an appointment to see you?', a: 'No. We see you first come, first served. Bring your ID and the documents for your transaction. If it is urgent, call us before you come.' },
      { q: 'Do you help in English?', a: 'Yes. We serve you in English and Spanish.' },
      { q: 'Can you give me legal advice about my transaction?', a: 'No. We are not attorneys and do not give legal advice. We help you prepare documents with the information you give us.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
