import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { NOTICE, NO_CUBRE_DMV, NO_CUBRE_DMV_EN } from './shared';

import imgAuto from '../../assets/images/megamenu/datamultiservices-dmv.webp';
import imgCorralon from '../../assets/images/notary-public/datamultiservices-notary-public-autorizacion-vehiculo-corralon-las-vegas.webp';
import imgFormulario from '../../assets/images/inmigracion/datamultiservices-inmigracion-formularios-inmigracion-las-vegas.webp';
import imgLaptop from '../../assets/images/megamenu/datamultiservices-otros.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';

const es: ServicePageContent = {
  title: 'Servicios de Formularios DMV en Español | Las Vegas',
  description: 'Te ayudamos a llenar tus formularios del DMV de Nevada en español, con tus datos, para que tu trámite no se retrase por un error. No somos el DMV.',
  breadcrumbLabel: 'Servicios de Formularios DMV en Las Vegas',
  service: { name: 'Servicios de formularios DMV', serviceType: 'DMV form preparation' },
  hero: {
    eyebrow: 'Servicios DMV',
    heading: 'Servicios de Formularios DMV',
    headingAccent: 'en Las Vegas',
    image: { src: imgFormulario, alt: 'Mujer resaltando con un marcador amarillo un renglón de un documento, junto a unas carpetas y una taza de té sobre una mesa de madera' },
    notice: NOTICE.es,
    paragraphs: [
      'Los formularios del DMV de Nevada, muchos solo en inglés, piden datos exactos. Aquí te ayudamos a ubicar el formulario que necesita tu trámite y a llenarlo en español, con tus datos y tus decisiones. Tú revisas cada respuesta y firmas.',
      'Los formularios más usados son la solicitud de licencia o tarjeta de identificación (DMV 002), la de registración de vehículo (VP 222) y la de duplicado de título (VP 012). No somos el DMV ni damos asesoría legal. Te atendemos por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué llenar tus formularios con',
    headingAccent: 'nosotros',
    intro: 'Un campo mal llenado puede devolverte el trámite. Los revisamos contigo, en español, antes de que los presentes.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Te explicamos cada campo', body: 'Muchos formularios están en inglés. Te decimos qué pide cada campo, en español.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Llenamos con la información que tú nos das. No inventamos ni completamos datos por ti.' },
      { icon: 'idcard', title: 'Tú revisas y firmas', body: 'Lees todo con calma. La firma es tuya y la hace quien corresponda en el formulario.' },
      { icon: 'clock', title: 'La versión vigente', body: 'Revisamos en el sitio del DMV que uses la versión actual del formulario antes de llenarlo.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus documentos originales. Te decimos cómo llegar.' },
      { icon: 'pin', title: 'Por orden de llegada', body: 'Te atendemos sin cita. Si es urgente, llámanos antes de venir.' },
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
          { text: 'Te ayudamos a ubicar qué formulario necesita tu trámite' },
          { text: 'Llenamos el formulario con tus datos y los documentos que traes' },
          { text: 'Revisamos que los nombres, fechas y números coincidan con tus documentos originales' },
          { text: 'Tú revisas todas las respuestas y firmas' },
          { text: 'Si tu trámite pide cita en el DMV, te acompañamos a sacarla', href: '/dmv/citas-dmv', description: 'La cita es gratis y la sacas tú.' },
        ],
      },
      {
        id: 'formularios',
        nav: 'Los más usados',
        title: 'Formularios del DMV que más se piden',
        intro: 'Según el DMV de Nevada:',
        items: [
          { text: 'DMV 002: solicitud de licencia, permiso o tarjeta de identificación. No se envía por correo; para enviarla por correo el DMV usa el formulario DMV 204' },
          { text: 'VP 222: solicitud de registración de vehículo, para la registración original', href: '/dmv/registracion-vehiculo' },
          { text: 'VP 012: solicitud de duplicado de título de vehículo titulado en Nevada', href: '/dmv/duplicado-titulo' },
          { text: 'VP 104: bill of sale, la constancia de venta entre particulares. Sola no basta: hace falta también el título u otro documento de propiedad' },
          { text: 'Otros formularios: si el tuyo no está aquí, llámanos o ven y lo buscamos contigo en el sitio del DMV' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación' },
          { text: 'El nombre del formulario, si lo tienes, o una descripción de lo que quieres hacer' },
          { text: 'Los documentos originales con los datos que van en el formulario (título, registración, identificación)' },
          { text: 'Una forma de pago para las tarifas del DMV, que se pagan al DMV y aparte de nuestro servicio' },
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
          { text: 'No elegimos por ti qué trámite te conviene ni firmamos tus formularios por ti.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven con tus documentos', body: 'Te atendemos por orden de llegada. Trae tu identificación y los originales que tengas.' },
      { title: 'Ubicamos tu formulario', body: 'Confirmamos contigo qué trámite haces y qué formulario pide el DMV, en su versión vigente.' },
      { title: 'Lo llenamos con tus datos', body: 'Llenamos cada campo con la información que tú nos das y la comparamos con tus documentos.' },
      { title: 'Revisas, firmas y vas al DMV', body: 'Lees todo con calma y firmas. Te decimos si tu trámite pide cita y qué más llevar.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Servicios para tu cita del DMV', body: 'Te ayudamos a sacar tu cita, que es gratis, y a preparar tus documentos.', href: '/dmv/citas-dmv', image: { src: imgLaptop, alt: 'Hombre escribiendo en una laptop con un formulario en línea, junto a un currículum, una pluma, un café helado y un teléfono con un calendario' } },
      { title: 'Servicios de registración de vehículo', body: 'Te ayudamos a preparar tu registración con tus datos.', href: '/dmv/registracion-vehiculo', image: { src: imgAuto, alt: 'Mano que apoya un sobre blanco con unas llaves de auto sobre el techo de un carro color arena, con montañas del desierto al fondo' } },
      { title: 'Duplicado de título de vehículo o remolque', body: 'Si perdiste el título, te ayudamos a preparar el formulario VP 012.', href: '/dmv/duplicado-titulo', image: { src: imgCorralon, alt: 'Manos sostienen una hoja firmada y unas llaves frente a una reja de malla, con carros y una grúa de plataforma estacionados al fondo' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Qué formularios del DMV pueden llenar?', a: 'Los más usados son la solicitud de licencia o identificación (DMV 002), la de registración (VP 222) y la de duplicado de título (VP 012). Si necesitas otro, ven y lo buscamos contigo en el sitio del DMV.' },
      { q: '¿Firman el formulario por mí?', a: 'No. Tú revisas cada respuesta y firmas. Algunos formularios, como el de duplicado de título, se firman ante un notary public o ante un representante autorizado del DMV.' },
      { q: '¿Los formularios están en español?', a: 'Algunos sí, pero muchos solo están en inglés. Te explicamos en español qué pide cada campo y llenamos con tus datos.' },
      { q: '¿Cuánto cobran por llenar un formulario?', a: 'Te decimos el costo de nuestro servicio antes de empezar. Las tarifas del DMV se pagan al DMV y aparte de nuestro servicio.' },
      { q: '¿El DMV va a aprobar mi trámite?', a: 'Eso lo decide el DMV. Revisamos que tu formulario esté completo y coincida con tus documentos, pero no prometemos que lo apruebe ni en cuánto tiempo.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'DMV Form Preparation Services | Las Vegas',
  description: 'We help you fill out your Nevada DMV forms with your information, in English or Spanish, so your transaction is not delayed by a mistake. Not the DMV.',
  breadcrumbLabel: 'DMV Form Preparation Services in Las Vegas',
  service: { name: 'DMV form preparation services', serviceType: 'DMV form preparation' },
  hero: {
    eyebrow: 'DMV Services',
    heading: 'DMV Form Preparation Services',
    headingAccent: 'in Las Vegas',
    image: { src: imgFormulario, alt: 'Woman highlighting a line of a document with a yellow marker, next to some folders and a cup of tea on a wooden table' },
    notice: NOTICE.en,
    paragraphs: [
      'Nevada DMV forms ask for exact information and are not always easy to follow. We help you find the form your transaction needs and fill it out, in English or Spanish, with your information and your decisions. You review every answer and sign.',
      'The most used forms are the application for a license or identification card (DMV 002), the vehicle registration application (VP 222) and the duplicate title application (VP 012). We are not the DMV and do not give legal advice. Walk-ins welcome, first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why fill out your forms with',
    headingAccent: 'us',
    intro: 'One wrong field can send your transaction back. We review them with you, in plain language, before you file them.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'We explain every field', body: 'We tell you what each field asks for, in English or Spanish, in plain language.' },
      { icon: 'support', title: 'You decide every answer', body: 'We fill in what you tell us. We do not invent or complete information for you.' },
      { icon: 'idcard', title: 'You review and sign', body: 'You read everything calmly. The signature is yours, or that of whoever the form asks for.' },
      { icon: 'clock', title: 'The current version', body: 'We check on the DMV site that you use the current version of the form before filling it out.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your original documents. We tell you how to get here.' },
      { icon: 'pin', title: 'First come, first served', body: 'Walk-ins welcome. If it is urgent, call us before you come.' },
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
          { text: 'We help you find which form your transaction needs' },
          { text: 'We fill out the form with your information and the documents you bring' },
          { text: 'We check that names, dates and numbers match your original documents' },
          { text: 'You review every answer and sign' },
          { text: 'If your transaction asks for a DMV appointment, we guide you through getting it', href: '/en/dmv/dmv-appointments', description: 'The appointment is free and you get it yourself.' },
        ],
      },
      {
        id: 'formularios',
        nav: 'Most used',
        title: 'The DMV forms people ask for most',
        intro: 'According to the Nevada DMV:',
        items: [
          { text: 'DMV 002: application for a license, permit or identification card. It is not mailed in; for mail-in applications the DMV uses form DMV 204' },
          { text: 'VP 222: vehicle registration application, for original registration', href: '/en/dmv/vehicle-registration' },
          { text: 'VP 012: duplicate title application for a vehicle titled in Nevada', href: '/en/dmv/title-duplicate' },
          { text: 'VP 104: bill of sale, the record of a sale between private parties. It is not enough on its own: the title or another ownership document is also needed' },
          { text: 'Other forms: if yours is not here, call us or come in and we find it with you on the DMV site' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your ID' },
          { text: 'The name of the form, if you have it, or a description of what you want to do' },
          { text: 'The original documents with the information that goes on the form (title, registration, ID)' },
          { text: 'A way to pay the DMV fees, which are paid to the DMV and separately from our service' },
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
          { text: 'We do not choose for you which transaction suits you, and we do not sign your forms for you.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Come in with your documents', body: 'Walk-ins welcome, first come, first served. Bring your ID and the originals you have.' },
      { title: 'We find your form', body: 'We confirm with you which transaction you are doing and which form the DMV asks for, in its current version.' },
      { title: 'We fill it out with your information', body: 'We fill in each field with the information you give us and compare it with your documents.' },
      { title: 'You review, sign and go to the DMV', body: 'You read everything calmly and sign. We tell you whether your transaction asks for an appointment and what else to bring.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Services for your DMV appointment', body: 'We help you get your appointment, which is free, and prepare your documents.', href: '/en/dmv/dmv-appointments', image: { src: imgLaptop, alt: 'Man typing on a laptop with an online form, next to a resume, a pen, an iced coffee and a phone showing a calendar' } },
      { title: 'Vehicle registration services', body: 'We help you prepare your registration with your information.', href: '/en/dmv/vehicle-registration', image: { src: imgAuto, alt: 'Hand resting a white envelope with car keys on the roof of a sand-colored car, with desert mountains in the background' } },
      { title: 'Duplicate title for a vehicle or trailer', body: 'If you lost the title, we help you prepare form VP 012.', href: '/en/dmv/title-duplicate', image: { src: imgCorralon, alt: 'Hands holding a signed sheet of paper and car keys in front of a chain-link fence, with parked cars and a flatbed tow truck in the background' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Which DMV forms can you fill out?', a: 'The most used are the application for a license or ID (DMV 002), the registration application (VP 222) and the duplicate title application (VP 012). If you need another one, come in and we find it with you on the DMV site.' },
      { q: 'Do you sign the form for me?', a: 'No. You review every answer and sign. Some forms, such as the duplicate title application, are signed before a notary public or an authorized DMV representative.' },
      { q: 'Are the forms available in Spanish?', a: 'Some are, but many are only in English. We explain what each field asks for and fill it out with your information.' },
      { q: 'How much do you charge to fill out a form?', a: 'We tell you the cost of our service before we start. DMV fees are paid to the DMV and separately from our service.' },
      { q: 'Will the DMV approve my transaction?', a: 'The DMV decides that. We check that your form is complete and matches your documents, but we do not promise it will approve it, or how long it will take.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
