import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { NOTICE, NO_CUBRE_DMV, NO_CUBRE_DMV_EN } from './shared';

import imgAgenda from '../../assets/images/taxes/datamultiservices-taxes-extension-las-vegas.webp';
import imgAuto from '../../assets/images/megamenu/datamultiservices-dmv.webp';
import imgLaptop from '../../assets/images/megamenu/datamultiservices-otros.webp';
import imgTraduccion from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';

// Aviso NRS 482.160 en hero.notice. Sin precios propios.
const es: ServicePageContent = {
  title: 'Servicios de Traducción para el DMV | Las Vegas',
  description: 'El DMV de Nevada pide traducciones completas de un traductor de su lista. Te explicamos qué exige y te ayudamos a tener tu documento listo, en español.',
  breadcrumbLabel: 'Servicios de Traducción para el DMV en Las Vegas',
  service: { name: 'Servicios de traducción para el DMV', serviceType: 'Document translation for DMV transactions' },
  hero: {
    eyebrow: 'Servicios DMV',
    heading: 'Servicios de Traducción para el DMV',
    headingAccent: 'en Las Vegas',
    image: { src: imgTraduccion, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
    notice: NOTICE.es,
    paragraphs: [
      'El DMV de Nevada solo recibe un documento en otro idioma si viene con una traducción completa al inglés, hecha por un traductor de la lista del DMV. La traducción lleva la fecha, el número de traductor del DMV, el nombre y la firma de quien traduce. Te explicamos ese requisito en español y te ayudamos a tener tu traducción lista.',
      'Una traducción hecha por quien no está en la lista del DMV puede ser rechazada en la ventanilla. Por eso, antes de empezar te decimos con claridad quién traduce y si tiene número de traductor del DMV. El DMV decide si recibe tu documento. No somos el DMV ni damos asesoría legal.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué preparar tu traducción con',
    headingAccent: 'nosotros',
    intro: 'Una traducción incompleta o sin el número de traductor te puede costar otra cita. Te explicamos qué pide el DMV antes de que gastes tu tiempo.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Nos traes tu documento y te explicamos cómo queda la traducción, sin tecnicismos.' },
      { icon: 'support', title: 'Traducción completa', body: 'El DMV no recibe resúmenes. La traducción debe cubrir todo el documento, incluidos sellos y notas.' },
      { icon: 'idcard', title: 'Te decimos quién traduce', body: 'Antes de empezar, te decimos quién traduce y si tiene número de traductor del DMV.' },
      { icon: 'pin', title: 'La lista del DMV', body: 'El DMV publica su lista de traductores. Si hace falta, te ayudamos a ubicarla.' },
      { icon: 'clock', title: 'Tu original, contigo', body: 'El DMV indica no entregar el original al traductor: se usa una fotocopia. Te lo recordamos.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con una copia de tu documento. Te decimos cómo llegar.' },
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
          { text: 'Te explicamos qué documentos en otro idioma necesitan traducción para tu trámite del DMV' },
          { text: 'Te decimos quién traduce y si tiene número de traductor del DMV, antes de empezar' },
          { text: 'Revisamos contigo que la traducción esté completa y lleve lo que pide el DMV: fecha, número de traductor, nombre y firma' },
          { text: 'Te ayudamos a preparar el resto de tu trámite', href: '/dmv/formularios-dmv', description: 'Formularios y documentos que van con la traducción.' },
          { text: 'Si tu trámite pide cita en el DMV, te acompañamos a sacarla', href: '/dmv/citas-dmv', description: 'La cita es gratis y la sacas tú.' },
        ],
      },
      {
        id: 'requisitos',
        nav: 'Qué pide el DMV',
        title: 'Qué pide el DMV para una traducción',
        intro: 'Según el DMV de Nevada:',
        items: [
          { text: 'Todo documento en otro idioma debe traducirse al inglés por un traductor de la lista del DMV' },
          { text: 'La traducción debe ser completa, de todo el documento. No se aceptan resúmenes' },
          { text: 'Debe llevar la fecha, el número de traductor del DMV, el nombre impreso y la firma de quien traduce, y una declaración del traductor' },
          { text: 'Sin número de traductor válido, el DMV rechaza la traducción en la ventanilla' },
          { text: 'Al traductor no se le entrega el original: se le da una fotocopia' },
          { text: 'Un acta de nacimiento extranjera no sirve sola como prueba de nombre y edad: el DMV tiene reglas aparte' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Una copia legible de tu documento en el otro idioma, completa, por los dos lados' },
          { text: 'El original, que llevarás tú al DMV junto con la traducción' },
          { text: 'Tu identificación' },
          { text: 'El nombre del trámite del DMV para el que lo necesitas' },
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
          { text: 'No prometemos que una traducción sirva para otro trámite, como los de inmigración: cada oficina pide cosas distintas.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven con una copia de tu documento', body: 'Te atendemos por orden de llegada. Trae la copia y tu identificación. Guarda el original.' },
      { title: 'Confirmamos qué pide el DMV', body: 'Revisamos contigo para qué trámite lo necesitas y qué debe llevar la traducción.' },
      { title: 'Te decimos quién traduce', body: 'Antes de empezar, te decimos quién traduce y si tiene número de traductor del DMV.' },
      { title: 'Revisas la traducción y vas al DMV', body: 'Revisamos que esté completa y lleve fecha, número, nombre y firma. El DMV decide si recibe tu documento.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Licencia y permiso de conducir', body: 'Documentos, formularios y cita para sacar o renovar tu licencia.', href: '/dmv/permiso-conducir', image: { src: imgAgenda, alt: 'Mano con una pluma sobre una agenda con calendario, junto a una pila de sobres, una taza de café y un reloj de pared' } },
      { title: 'Servicios de registración de vehículo', body: 'Te ayudamos a preparar tu registración con tus datos.', href: '/dmv/registracion-vehiculo', image: { src: imgAuto, alt: 'Mano que apoya un sobre blanco con unas llaves de auto sobre el techo de un carro color arena, con montañas del desierto al fondo' } },
      { title: 'Servicios para tu cita del DMV', body: 'Te ayudamos a sacar tu cita, que es gratis, y a preparar tus documentos.', href: '/dmv/citas-dmv', image: { src: imgLaptop, alt: 'Hombre escribiendo en una laptop con un formulario en línea, junto a un currículum, una pluma, un café helado y un teléfono con un calendario' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿El DMV recibe cualquier traducción?', a: 'No. El DMV pide una traducción completa al inglés hecha por un traductor de su lista, con su número de traductor, la fecha, su nombre y su firma. Sin ese número, la rechaza en la ventanilla.' },
      { q: '¿Ustedes traducen mi documento?', a: 'Antes de empezar te decimos con claridad quién traduce y si tiene número de traductor del DMV. Así sabes si la traducción te sirve para el DMV antes de pagar.' },
      { q: '¿Qué idiomas traducen?', a: 'Depende de quien traduce. Pregúntanos por tu idioma antes de venir.' },
      { q: '¿Sirve para mi trámite de inmigración?', a: 'No lo prometemos. El DMV y las oficinas de inmigración piden cosas distintas. Esta página trata solo del DMV.' },
      { q: '¿Puedo dejar mi documento original?', a: 'No hace falta. El DMV indica no entregar el original al traductor: se usa una fotocopia. Tú llevas el original al DMV.' },
      { q: '¿El DMV va a recibir mi documento?', a: 'Eso lo decide el DMV. Revisamos que la traducción esté completa y lleve lo que el DMV pide, pero no prometemos que lo reciba.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Translation Services for the DMV | Las Vegas',
  description: 'The Nevada DMV asks for complete translations by a translator on its list. We explain what it requires and help you get your document ready.',
  breadcrumbLabel: 'Translation Services for the DMV in Las Vegas',
  service: { name: 'Translation services for the DMV', serviceType: 'Document translation for DMV transactions' },
  hero: {
    eyebrow: 'DMV Services',
    heading: 'Translation Services for the DMV',
    headingAccent: 'in Las Vegas',
    image: { src: imgTraduccion, alt: 'Hands on some documents on a table next to two closed passports, a dictionary and an open burgundy suitcase' },
    notice: NOTICE.en,
    paragraphs: [
      'The Nevada DMV only takes a document in another language if it comes with a complete English translation made by a translator on the DMV list. The translation carries the date, the DMV translator number, and the translator\'s name and signature. We explain that requirement in plain language and help you get your translation ready.',
      'A translation made by someone who is not on the DMV list can be rejected at the counter. That is why, before we start, we tell you clearly who translates and whether they have a DMV translator number. The DMV decides whether it takes your document. We are not the DMV and do not give legal advice.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why prepare your translation with',
    headingAccent: 'us',
    intro: 'An incomplete translation, or one without the translator number, can cost you another appointment. We explain what the DMV asks for before you spend your time.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'You bring us your document and we explain how the translation turns out, in plain language.' },
      { icon: 'support', title: 'Complete translation', body: 'The DMV does not take summaries. The translation must cover the whole document, including stamps and notes.' },
      { icon: 'idcard', title: 'We tell you who translates', body: 'Before we start, we tell you who translates and whether they have a DMV translator number.' },
      { icon: 'pin', title: 'The DMV list', body: 'The DMV publishes its list of translators. If needed, we help you find it.' },
      { icon: 'clock', title: 'Your original stays with you', body: 'The DMV says not to hand the original to the translator: a photocopy is used. We remind you.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with a copy of your document. We tell you how to get here.' },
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
          { text: 'We explain which documents in another language need translation for your DMV transaction' },
          { text: 'We tell you who translates and whether they have a DMV translator number, before we start' },
          { text: 'We check with you that the translation is complete and carries what the DMV asks for: date, translator number, name and signature' },
          { text: 'We help you prepare the rest of your transaction', href: '/en/dmv/dmv-forms', description: 'Forms and documents that go with the translation.' },
          { text: 'If your transaction asks for a DMV appointment, we guide you through getting it', href: '/en/dmv/dmv-appointments', description: 'The appointment is free and you get it yourself.' },
        ],
      },
      {
        id: 'requisitos',
        nav: 'What the DMV asks for',
        title: 'What the DMV asks for in a translation',
        intro: 'According to the Nevada DMV:',
        items: [
          { text: 'Every document in another language must be translated into English by a translator on the DMV list' },
          { text: 'The translation must be complete, covering the whole document. Summaries are not accepted' },
          { text: "It must carry the date, the DMV translator number, the translator's printed name and signature, and a statement from the translator" },
          { text: 'Without a valid translator number, the DMV rejects the translation at the counter' },
          { text: 'The original is not handed to the translator: a photocopy is given instead' },
          { text: 'A foreign birth certificate is not enough on its own as proof of name and age: the DMV has separate rules' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'A readable copy of your document in the other language, complete, both sides' },
          { text: 'The original, which you take to the DMV together with the translation' },
          { text: 'Your ID' },
          { text: 'The name of the DMV transaction you need it for' },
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
          { text: 'We do not promise that a translation works for another transaction, such as immigration ones: each office asks for different things.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Come in with a copy of your document', body: 'Walk-ins welcome, first come, first served. Bring the copy and your ID. Keep the original.' },
      { title: 'We confirm what the DMV asks for', body: 'We go over with you which transaction you need it for and what the translation must carry.' },
      { title: 'We tell you who translates', body: 'Before we start, we tell you who translates and whether they have a DMV translator number.' },
      { title: 'You review the translation and go to the DMV', body: 'We check that it is complete and carries the date, number, name and signature. The DMV decides whether it takes your document.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: "Driver's license and permit help", body: 'Documents, forms and appointment to get or renew your license.', href: '/en/dmv/drivers-permit', image: { src: imgAgenda, alt: 'Hand holding a pen over a planner with a calendar, next to a stack of envelopes, a coffee cup and a wall clock' } },
      { title: 'Vehicle registration services', body: 'We help you prepare your registration with your information.', href: '/en/dmv/vehicle-registration', image: { src: imgAuto, alt: 'Hand resting a white envelope with car keys on the roof of a sand-colored car, with desert mountains in the background' } },
      { title: 'Services for your DMV appointment', body: 'We help you get your appointment, which is free, and prepare your documents.', href: '/en/dmv/dmv-appointments', image: { src: imgLaptop, alt: 'Man typing on a laptop with an online form, next to a resume, a pen, an iced coffee and a phone showing a calendar' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Does the DMV take any translation?', a: 'No. The DMV asks for a complete English translation made by a translator on its list, with their translator number, the date, their name and their signature. Without that number, it rejects it at the counter.' },
      { q: 'Do you translate my document?', a: 'Before we start we tell you clearly who translates and whether they have a DMV translator number. That way you know whether the translation works for the DMV before you pay.' },
      { q: 'Which languages do you translate?', a: 'It depends on who translates. Ask us about your language before you come.' },
      { q: 'Does it work for my immigration transaction?', a: 'We do not promise that. The DMV and immigration offices ask for different things. This page is only about the DMV.' },
      { q: 'Can I leave my original document?', a: 'You do not need to. The DMV says not to hand the original to the translator: a photocopy is used. You take the original to the DMV.' },
      { q: 'Will the DMV take my document?', a: 'The DMV decides that. We check that the translation is complete and carries what the DMV asks for, but we do not promise it will take it.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
