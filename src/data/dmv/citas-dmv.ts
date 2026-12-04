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
  title: 'Servicios para tu Cita del DMV | Las Vegas',
  description: 'Te ayudamos a sacar tu cita del DMV, que es gratis, y a preparar tus documentos, en español. No somos el DMV. Cobramos por la ayuda, no por la cita.',
  breadcrumbLabel: 'Servicios para tu Cita del DMV en Las Vegas',
  service: { name: 'Servicios para tu cita del DMV', serviceType: 'DMV appointment preparation and document review' },
  hero: {
    eyebrow: 'Servicios DMV',
    heading: 'Servicios para tu Cita del DMV',
    headingAccent: 'en Las Vegas',
    image: { src: imgLaptop, alt: 'Hombre escribiendo en una laptop con un formulario en línea, junto a un currículum, una pluma, un café helado y un teléfono con un calendario' },
    notice: NOTICE.es,
    paragraphs: [
      'La cita del DMV de Nevada es gratis y la saca cada persona, a su nombre, en el sitio oficial del DMV. Aquí te ayudamos a sacar tu cita y a preparar tus documentos, en español, para que tu visita al DMV no se complique por un papel que falta.',
      'Cobramos por ayudarte a preparar tus documentos, no por la cita: la cita es del DMV y no cuesta. No damos citas ni tenemos relación con el DMV. A nuestra oficina vienes por orden de llegada, sin cita.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué prepararte para tu cita con',
    headingAccent: 'nosotros',
    intro: 'Llegar a la ventanilla sin un documento original puede costarte otra cita. Lo revisamos contigo antes.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'price', title: 'La cita del DMV es gratis', body: 'El DMV no cobra por las citas. Nosotros cobramos por la ayuda con tus documentos, no por la cita.' },
      { icon: 'idcard', title: 'La cita es tuya', body: 'Se saca a tu nombre y no se puede pasar a otra persona. Te acompañamos mientras la sacas.' },
      { icon: 'support', title: 'Documentos listos', body: 'Armamos contigo la lista de documentos originales que pide tu trámite antes de la cita.' },
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué pide el DMV y cómo funciona el sitio de citas, sin tecnicismos.' },
      { icon: 'clock', title: 'Algunos trámites no piden cita', body: 'El DMV permite hacer algunos en línea, como la renovación si cumples sus requisitos. Te decimos si el tuyo es uno de ellos.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación y los documentos de tu trámite. Te decimos cómo llegar.' },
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
          { text: 'Revisamos contigo qué trámite necesitas y si el DMV pide cita para ese trámite' },
          { text: 'Te acompañamos a sacar tu cita en el sitio oficial del DMV (dmv.nv.gov), a tu nombre' },
          { text: 'Armamos contigo la lista de documentos originales que pide tu trámite' },
          { text: 'Preparamos los formularios con tus datos', href: '/dmv/formularios-dmv', description: 'Mira cómo te ayudamos a llenarlos.' },
          { text: 'Revisamos si algún documento necesita traducción', href: '/dmv/traducciones-dmv', description: 'El DMV pide traducciones de un traductor de su lista.' },
        ],
      },
      {
        id: 'cita',
        nav: 'Cómo es la cita',
        title: 'Cómo funciona la cita del DMV',
        intro: 'Según el DMV de Nevada:',
        items: [
          { text: 'La cita es gratis: el DMV no cobra por sacarla' },
          { text: 'Se saca en dmv.nv.gov, en la oficina del DMV que tú elijas' },
          { text: 'Es personal: va a nombre de quien la saca y no se puede pasar a otra persona' },
          { text: 'Algunos trámites se pueden hacer en línea, sin cita, si cumples los requisitos del DMV' },
          { text: 'La disponibilidad y los horarios los decide el DMV, no nosotros' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación' },
          { text: 'Los documentos originales de tu trámite: el DMV no acepta copias ni escaneos en varios trámites' },
          { text: 'Si un documento está en otro idioma, avísanos: puede necesitar traducción' },
          { text: 'Un correo electrónico y un teléfono propios, para recibir los datos de tu cita' },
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
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada. Trae tu identificación y lo que tengas de tu trámite.' },
      { title: 'Revisamos tu trámite y tus documentos', body: 'Confirmamos contigo si tu trámite pide cita y qué documentos originales necesitas llevar.' },
      { title: 'Sacas tu cita en el sitio del DMV', body: 'Te acompañamos mientras eliges la oficina y el horario que el DMV tenga disponible. La cita queda a tu nombre y es gratis.' },
      { title: 'Llevas todo listo a tu cita', body: 'Con tus documentos y formularios revisados, vas al DMV el día de tu cita.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Servicios de formularios DMV', body: 'Preparamos tus formularios con tus datos, en español.', href: '/dmv/formularios-dmv', image: { src: imgFormulario, alt: 'Mujer resaltando con un marcador amarillo un renglón de un documento, junto a unas carpetas y una taza de té sobre una mesa de madera' } },
      { title: 'Licencia y permiso de conducir', body: 'El DMV habilita la renovación 60 días antes. Ven con tiempo.', href: '/dmv/permiso-conducir', image: { src: imgAgenda, alt: 'Mano con una pluma sobre una agenda con calendario, junto a una pila de sobres, una taza de café y un reloj de pared' } },
      { title: 'Servicios de registración de vehículo', body: 'Te ayudamos a preparar tu registración con tus datos.', href: '/dmv/registracion-vehiculo', image: { src: imgAuto, alt: 'Mano que apoya un sobre blanco con unas llaves de auto sobre el techo de un carro color arena, con montañas del desierto al fondo' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuánto cuesta la cita del DMV?', a: 'Nada. El DMV no cobra por las citas. Nosotros cobramos por ayudarte a preparar tus documentos, no por la cita. Las tarifas del trámite se pagan al DMV.' },
      { q: '¿Me consiguen una cita más rápido?', a: 'No. Las citas las da el DMV, son gratis y cada persona saca la suya, a su nombre. Venir con nosotros no te pasa antes que a otra persona.' },
      { q: '¿Pueden sacar mi cita sin que yo esté?', a: 'No. La cita es personal y va a tu nombre. Te acompañamos en la oficina para que la saques tú, con la información correcta.' },
      { q: '¿Puedo hacer mi trámite sin cita?', a: 'Algunos trámites se pueden hacer en línea, sin cita, si cumples los requisitos del DMV. Te decimos si el tuyo es uno de ellos.' },
      { q: '¿Qué pasa si no hay citas disponibles?', a: 'Las citas disponibles las decide el DMV. No prometemos una fecha ni un horario. Te explicamos qué opciones da el DMV para tu trámite.' },
      { q: '¿Necesito cita para venir con ustedes?', a: 'No. Te atendemos por orden de llegada. La cita del DMV es aparte. Si es urgente, llámanos antes de venir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Services for Your DMV Appointment | Las Vegas',
  description: 'We help you get your free DMV appointment and prepare your documents, in English or Spanish. We are not the DMV. We charge for our help, not the appointment.',
  breadcrumbLabel: 'Services for Your DMV Appointment in Las Vegas',
  service: { name: 'Services for your DMV appointment', serviceType: 'DMV appointment preparation and document review' },
  hero: {
    eyebrow: 'DMV Services',
    heading: 'Services for Your DMV Appointment',
    headingAccent: 'in Las Vegas',
    image: { src: imgLaptop, alt: 'Man typing on a laptop with an online form, next to a resume, a pen, an iced coffee and a phone showing a calendar' },
    notice: NOTICE.en,
    paragraphs: [
      'The Nevada DMV appointment is free, and each person gets their own, in their name, on the official DMV website. We help you get your appointment and prepare your documents, in English or Spanish, so your DMV visit does not get complicated by a missing paper.',
      'We charge for helping you prepare your documents, not for the appointment: the appointment belongs to the DMV and costs nothing. We do not give out appointments and have no relationship with the DMV. Our office is first come, first served, no appointment needed.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why get ready for your appointment with',
    headingAccent: 'us',
    intro: 'Showing up at the counter without an original document can cost you another appointment. We check it with you first.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'price', title: 'The DMV appointment is free', body: 'The DMV does not charge for appointments. We charge for the help with your documents, not for the appointment.' },
      { icon: 'idcard', title: 'The appointment is yours', body: 'It is made in your name and cannot be passed to someone else. We guide you while you get it.' },
      { icon: 'support', title: 'Documents ready', body: 'We build the list of original documents your transaction asks for before the appointment.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what the DMV asks for and how the appointment site works, in plain language.' },
      { icon: 'clock', title: 'Some transactions need no appointment', body: 'The DMV lets you do some online, such as renewal if you meet its requirements. We tell you if yours is one of them.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your ID and the documents for your transaction. We tell you how to get here.' },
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
          { text: 'We go over which transaction you need and whether the DMV asks for an appointment for it' },
          { text: 'We guide you while you get your appointment on the official DMV website (dmv.nv.gov), in your name' },
          { text: 'We build with you the list of original documents your transaction asks for' },
          { text: 'We prepare the forms with your information', href: '/en/dmv/dmv-forms', description: 'See how we help you fill them out.' },
          { text: 'We check whether any document needs translation', href: '/en/dmv/dmv-translations', description: 'The DMV asks for translations by a translator on its list.' },
        ],
      },
      {
        id: 'cita',
        nav: 'How the appointment works',
        title: 'How the DMV appointment works',
        intro: 'According to the Nevada DMV:',
        items: [
          { text: 'The appointment is free: the DMV does not charge to get one' },
          { text: 'It is made at dmv.nv.gov, at the DMV office you choose' },
          { text: 'It is personal: it goes in the name of the person who gets it and cannot be passed to someone else' },
          { text: 'Some transactions can be done online, with no appointment, if you meet the DMV requirements' },
          { text: 'Availability and times are decided by the DMV, not by us' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your ID' },
          { text: 'The original documents for your transaction: the DMV does not accept copies or scans for several transactions' },
          { text: 'If a document is in another language, tell us: it may need translation' },
          { text: 'Your own email and phone number, to receive your appointment details' },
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
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served. Bring your ID and whatever you have for your transaction.' },
      { title: 'We review your transaction and your documents', body: 'We confirm with you whether your transaction asks for an appointment and which original documents to bring.' },
      { title: 'You get your appointment on the DMV site', body: 'We guide you while you choose the office and the time the DMV has available. The appointment is in your name and free.' },
      { title: 'You go to your appointment ready', body: 'With your documents and forms reviewed, you go to the DMV on the day of your appointment.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'DMV form preparation services', body: 'We prepare your forms with your information, in plain language.', href: '/en/dmv/dmv-forms', image: { src: imgFormulario, alt: 'Woman highlighting a line of a document with a yellow marker, next to some folders and a cup of tea on a wooden table' } },
      { title: "Driver's license and permit help", body: 'The DMV opens renewal 60 days before. Come in early.', href: '/en/dmv/drivers-permit', image: { src: imgAgenda, alt: 'Hand holding a pen over a planner with a calendar, next to a stack of envelopes, a coffee cup and a wall clock' } },
      { title: 'Vehicle registration services', body: 'We help you prepare your registration with your information.', href: '/en/dmv/vehicle-registration', image: { src: imgAuto, alt: 'Hand resting a white envelope with car keys on the roof of a sand-colored car, with desert mountains in the background' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'How much does the DMV appointment cost?', a: 'Nothing. The DMV does not charge for appointments. We charge for helping you prepare your documents, not for the appointment. Transaction fees are paid to the DMV.' },
      { q: 'Can you get me an appointment sooner?', a: 'No. The DMV gives out the appointments, they are free and each person gets their own, in their name. Coming to us does not move you ahead of anyone else.' },
      { q: 'Can you get my appointment without me there?', a: 'No. The appointment is personal and goes in your name. We guide you in the office so you get it yourself, with the right information.' },
      { q: 'Can I do my transaction without an appointment?', a: 'Some transactions can be done online, with no appointment, if you meet the DMV requirements. We tell you if yours is one of them.' },
      { q: 'What if there are no appointments available?', a: 'The DMV decides which appointments are available. We do not promise a date or a time. We explain which options the DMV gives for your transaction.' },
      { q: 'Do I need an appointment to see you?', a: 'No. We see you first come, first served. The DMV appointment is separate. If it is urgent, call us before you come.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
