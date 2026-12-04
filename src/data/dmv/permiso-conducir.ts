import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { NOTICE, NO_CUBRE_DMV, NO_CUBRE_DMV_EN } from './shared';

import imgAgenda from '../../assets/images/taxes/datamultiservices-taxes-extension-las-vegas.webp';
import imgLaptop from '../../assets/images/megamenu/datamultiservices-otros.webp';
import imgTraduccion from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgFormulario from '../../assets/images/inmigracion/datamultiservices-inmigracion-formularios-inmigracion-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';

const es: ServicePageContent = {
  title: 'Licencia y Permiso de Conducir en Nevada | Las Vegas',
  description: 'Te ayudamos a preparar tus documentos y tu cita para sacar o renovar tu licencia o permiso de conducir de Nevada, en español. No somos el DMV.',
  breadcrumbLabel: 'Licencia y Permiso de Conducir en Las Vegas',
  service: { name: 'Licencia y permiso de conducir', serviceType: 'Driver license and permit document preparation' },
  hero: {
    eyebrow: 'Servicios DMV',
    heading: 'Licencia y Permiso de Conducir',
    headingAccent: 'en Las Vegas',
    image: { src: imgAgenda, alt: 'Mano con una pluma sobre una agenda con calendario, junto a una pila de sobres, una taza de café y un reloj de pared' },
    notice: NOTICE.es,
    paragraphs: [
      'Aquí te ayudamos con los formularios, los documentos y la cita para sacar tu licencia de Nevada por primera vez, renovarla, sacar el permiso de aprendiz o la Driver Authorization Card, en español. El DMV habilita la renovación de la licencia 60 días antes de que venza.',
      'Nuestra recomendación: ven 3 meses antes de que venza para revisar tus documentos y tu cita, sin esperar a la fecha límite. No damos clases de manejo ni tomamos exámenes, y no somos el DMV. Te atendemos por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué prepararte con',
    headingAccent: 'nosotros',
    intro: 'Una licencia vencida o un documento que falta te deja sin manejar y sin cita. Lo revisamos contigo con tiempo.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué pide el DMV para tu caso y cómo llenar el formulario, sin tecnicismos.' },
      { icon: 'clock', title: 'Ven con tiempo', body: 'Recomendamos venir 3 meses antes del vencimiento. Es consejo de nuestra oficina: el DMV habilita la renovación 60 días antes.' },
      { icon: 'support', title: 'Documentos originales', body: 'Armamos contigo la lista: identidad, número de Social Security si aplica y dos pruebas de domicilio en Nevada.' },
      { icon: 'idcard', title: 'Tú sacas tu cita', body: 'La cita del DMV es gratis y va a tu nombre. Te acompañamos para que la saques tú.' },
      { icon: 'pin', title: 'Driver Authorization Card', body: 'Si no cumples los requisitos de identidad o de Social Security de una licencia estándar, te explicamos qué es la DAC.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus documentos originales. Te decimos cómo llegar.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que incluye',
    headingAccent: 'este servicio',
    groups: [
      {
        id: 'incluye',
        nav: 'Qué incluye',
        title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a preparar la solicitud de licencia, permiso o tarjeta (formulario DMV 002) con tus datos', href: '/dmv/formularios-dmv', description: 'Mira cómo te ayudamos con los formularios.' },
          { text: 'Armamos contigo la lista de documentos originales que pide tu caso' },
          { text: 'Te acompañamos a sacar tu cita en el sitio del DMV, a tu nombre', href: '/dmv/citas-dmv', description: 'La cita es gratis y la sacas tú.' },
          { text: 'Revisamos si algún documento necesita traducción', href: '/dmv/traducciones-dmv', description: 'El DMV pide traductores de su lista.' },
          { text: 'Tú decides cada respuesta y revisas todo antes de firmar' },
        ],
      },
      {
        id: 'tipos',
        nav: 'Tipos de trámite',
        title: 'Qué trámites te ayudamos a preparar',
        intro: 'Según el DMV de Nevada, en términos generales:',
        items: [
          { text: 'Licencia por primera vez: un adulto que nunca tuvo licencia en EE.UU. pasa una prueba de visión, una escrita y una de manejo. El permiso de aprendiz es opcional para adultos' },
          { text: 'Permiso de aprendiz: desde los 15 años y medio. Pide prueba de visión y de conocimientos; los menores de 18 llevan además el formulario de asistencia escolar (DMV 301) y a su padre o tutor. Vale 1 año' },
          { text: 'Renovación: el DMV la habilita 60 días antes del vencimiento. Algunas renovaciones se hacen en línea si cumples sus requisitos; en persona, con cita' },
          { text: 'Driver Authorization Card (DAC): para quien no cumple los requisitos de identidad o de número de Social Security de una licencia estándar. No pide Social Security, vale 4 años y se renueva solo en persona. Pide prueba de domicilio en Nevada y documentos originales' },
          { text: 'Si llegaste de otro estado, tienes 30 días desde que te haces residente para sacar tu licencia de Nevada' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tus documentos originales de identidad: el DMV no acepta copias ni escaneos' },
          { text: 'Tu número de Social Security, si tienes (la DAC no lo pide)' },
          { text: 'Dos documentos que muestren tu nombre y tu domicilio en Nevada, recientes' },
          { text: 'Tu licencia anterior o la de otro estado, si tienes' },
          { text: 'Si un documento está en otro idioma, su traducción' },
        ],
      },
      {
        id: 'no-cubre',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          ...NO_CUBRE_DMV.map((text) => ({ text })),
          { text: 'No damos clases de manejo ni tomamos las pruebas: las pruebas las hace el DMV.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven con tiempo', body: 'Te atendemos por orden de llegada. Trae tu licencia o permiso actual y tu identificación.' },
      { title: 'Revisamos tu caso y tus documentos', body: 'Confirmamos contigo si es primera vez, renovación, permiso de aprendiz o DAC, y qué originales necesitas.' },
      { title: 'Preparamos tu solicitud y tu cita', body: 'Llenamos la solicitud con tus datos y te acompañamos a sacar tu cita en el sitio del DMV, que es gratis.' },
      { title: 'Vas al DMV con todo listo', body: 'Llevas tus documentos y tu solicitud revisados. Las pruebas y la decisión son del DMV.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Servicios para tu cita del DMV', body: 'Te ayudamos a sacar tu cita, que es gratis, y a preparar tus documentos.', href: '/dmv/citas-dmv', image: { src: imgLaptop, alt: 'Hombre escribiendo en una laptop con un formulario en línea, junto a un currículum, una pluma, un café helado y un teléfono con un calendario' } },
      { title: 'Servicios de traducción para el DMV', body: 'Qué pide el DMV cuando un documento está en otro idioma.', href: '/dmv/traducciones-dmv', image: { src: imgTraduccion, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' } },
      { title: 'Servicios de formularios DMV', body: 'Preparamos tus formularios con tus datos, en español.', href: '/dmv/formularios-dmv', image: { src: imgFormulario, alt: 'Mujer resaltando con un marcador amarillo un renglón de un documento, junto a unas carpetas y una taza de té sobre una mesa de madera' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Con cuánta anticipación puedo renovar mi licencia?', a: 'El DMV habilita la renovación 60 días antes del vencimiento. Nuestra recomendación es venir 3 meses antes para revisar tus documentos y tu cita, sin esperar a la fecha límite. Ese consejo es de nuestra oficina, no una regla del DMV.' },
      { q: '¿Qué es la Driver Authorization Card?', a: 'Es una tarjeta del DMV de Nevada para quien no cumple los requisitos de identidad o de número de Social Security de una licencia estándar. Vale 4 años, no se acepta como identificación y se renueva solo en persona. El DMV explica que la información que das para obtenerla no se usa para determinar tu estatus migratorio.' },
      { q: '¿Me ayudan con el permiso de aprendiz?', a: 'Sí, con los formularios, los documentos y la cita. Desde los 15 años y medio, con padre o tutor si eres menor de 18. Las pruebas las toma el DMV.' },
      { q: '¿Dan clases de manejo o toman los exámenes?', a: 'No. Las pruebas de visión, escrita y de manejo las hace el DMV. Nosotros te ayudamos con los documentos y la cita.' },
      { q: '¿La cita del DMV tiene costo?', a: 'No. Es gratis y la sacas tú, a tu nombre. Nosotros cobramos por ayudarte a preparar tus documentos, no por la cita.' },
      { q: '¿Puedo renovar en línea?', a: 'Algunas renovaciones se pueden hacer en línea si cumples los requisitos del DMV. El permiso de aprendiz y la DAC se renuevan solo en persona. Te decimos cuál es tu caso.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Driver's License and Permit Help in Nevada | Las Vegas",
  description: "We help you prepare your documents and your appointment to get or renew your Nevada driver's license or permit, in English or Spanish. Not the DMV.",
  breadcrumbLabel: "Driver's License and Permit Help in Las Vegas",
  service: { name: "Driver's license and permit help", serviceType: 'Driver license and permit document preparation' },
  hero: {
    eyebrow: 'DMV Services',
    heading: "Driver's License and Permit Help",
    headingAccent: 'in Las Vegas',
    image: { src: imgAgenda, alt: 'Hand holding a pen over a planner with a calendar, next to a stack of envelopes, a coffee cup and a wall clock' },
    notice: NOTICE.en,
    paragraphs: [
      'We help with the forms, the documents and the appointment to get your Nevada license for the first time, renew it, get an instruction permit or a Driver Authorization Card, in English or Spanish. The DMV opens license renewal 60 days before it expires.',
      'Our recommendation: come in 3 months before it expires to go over your documents and your appointment, without waiting for the deadline. We do not give driving lessons or give the tests, and we are not the DMV. Walk-ins welcome, first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why get ready with',
    headingAccent: 'us',
    intro: 'An expired license or a missing document leaves you without driving and without an appointment. We go over it with you in good time.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what the DMV asks for in your case and how to fill out the form, in plain language.' },
      { icon: 'clock', title: 'Come in early', body: 'We recommend coming in 3 months before it expires. It is our office advice: the DMV opens renewal 60 days before.' },
      { icon: 'support', title: 'Original documents', body: 'We build the list with you: identity, Social Security number if it applies and two proofs of Nevada address.' },
      { icon: 'idcard', title: 'You get your appointment', body: 'The DMV appointment is free and in your name. We guide you so you get it yourself.' },
      { icon: 'pin', title: 'Driver Authorization Card', body: 'If you do not meet the identity or Social Security requirements of a standard license, we explain what the DAC is.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your original documents. We tell you how to get here.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything included',
    headingAccent: 'in this service',
    groups: [
      {
        id: 'incluye',
        nav: "What's included",
        title: 'What this service includes',
        items: [
          { text: 'We help you prepare the license, permit or card application (form DMV 002) with your information', href: '/en/dmv/dmv-forms', description: 'See how we help with forms.' },
          { text: 'We build with you the list of original documents your case asks for' },
          { text: 'We guide you while you get your appointment on the DMV site, in your name', href: '/en/dmv/dmv-appointments', description: 'The appointment is free and you get it yourself.' },
          { text: 'We check whether any document needs translation', href: '/en/dmv/dmv-translations', description: 'The DMV asks for translators on its list.' },
          { text: 'You decide every answer and review everything before signing' },
        ],
      },
      {
        id: 'tipos',
        nav: 'Types of transaction',
        title: 'Which transactions we help you prepare',
        intro: 'According to the Nevada DMV, in general terms:',
        items: [
          { text: 'First license: an adult who has never been licensed in the U.S. takes a vision test, a written test and a driving test. The instruction permit is optional for adults' },
          { text: 'Instruction permit: from age 15 and a half. It asks for a vision test and a knowledge test; those under 18 also bring the school attendance form (DMV 301) and a parent or guardian. It is valid for 1 year' },
          { text: 'Renewal: the DMV opens it 60 days before expiration. Some renewals are done online if you meet its requirements; in person, with an appointment' },
          { text: 'Driver Authorization Card (DAC): for those who do not meet the identity or Social Security number requirements of a standard license. It does not ask for a Social Security number, is valid for 4 years and is renewed only in person. It asks for proof of Nevada address and original documents' },
          { text: 'If you came from another state, you have 30 days from becoming a resident to get your Nevada license' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your original identity documents: the DMV does not accept copies or scans' },
          { text: 'Your Social Security number, if you have one (the DAC does not ask for it)' },
          { text: 'Two recent documents showing your name and your Nevada address' },
          { text: 'Your previous license or an out-of-state license, if you have one' },
          { text: 'If a document is in another language, its translation' },
        ],
      },
      {
        id: 'no-cubre',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          ...NO_CUBRE_DMV_EN.map((text) => ({ text })),
          { text: 'We do not give driving lessons or give the tests: the DMV gives the tests.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Come in early', body: 'Walk-ins welcome, first come, first served. Bring your current license or permit and your ID.' },
      { title: 'We review your case and your documents', body: 'We confirm with you whether it is a first license, a renewal, an instruction permit or a DAC, and which originals you need.' },
      { title: 'We prepare your application and your appointment', body: 'We fill out the application with your information and guide you while you get your appointment on the DMV site, which is free.' },
      { title: 'You go to the DMV ready', body: 'You bring your documents and your reviewed application. The tests and the decision are the DMV\'s.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Services for your DMV appointment', body: 'We help you get your appointment, which is free, and prepare your documents.', href: '/en/dmv/dmv-appointments', image: { src: imgLaptop, alt: 'Man typing on a laptop with an online form, next to a resume, a pen, an iced coffee and a phone showing a calendar' } },
      { title: 'Translation services for the DMV', body: 'What the DMV asks for when a document is in another language.', href: '/en/dmv/dmv-translations', image: { src: imgTraduccion, alt: 'Hands on some documents on a table next to two closed passports, a dictionary and an open burgundy suitcase' } },
      { title: 'DMV form preparation services', body: 'We prepare your forms with your information, in plain language.', href: '/en/dmv/dmv-forms', image: { src: imgFormulario, alt: 'Woman highlighting a line of a document with a yellow marker, next to some folders and a cup of tea on a wooden table' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'How early can I renew my license?', a: 'The DMV opens renewal 60 days before expiration. Our recommendation is to come in 3 months before to go over your documents and your appointment, without waiting for the deadline. That advice is from our office, not a DMV rule.' },
      { q: 'What is the Driver Authorization Card?', a: 'It is a Nevada DMV card for those who do not meet the identity or Social Security number requirements of a standard license. It is valid for 4 years, is not accepted as identification and is renewed only in person. The DMV explains that the information you give to get it is not used to determine your immigration status.' },
      { q: 'Do you help with the instruction permit?', a: 'Yes, with the forms, the documents and the appointment. From age 15 and a half, with a parent or guardian if you are under 18. The DMV gives the tests.' },
      { q: 'Do you give driving lessons or give the tests?', a: 'No. The vision, written and driving tests are given by the DMV. We help you with the documents and the appointment.' },
      { q: 'Does the DMV appointment cost anything?', a: 'No. It is free and you get it yourself, in your name. We charge for helping you prepare your documents, not for the appointment.' },
      { q: 'Can I renew online?', a: 'Some renewals can be done online if you meet the DMV requirements. The instruction permit and the DAC are renewed only in person. We tell you which one is your case.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
