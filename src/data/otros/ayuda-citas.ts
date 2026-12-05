import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { IMGS, ALT, NO_CUBRE_OTROS, NO_CUBRE_OTROS_EN } from './shared';

const es: ServicePageContent = {
  title: 'Ayuda para Sacar Citas de Consulado | Las Vegas',
  description: 'Te acompañamos a sacar tu cita en el consulado, el banco u otra oficina, con los documentos correctos. La cita en el consulado es gratis.',
  breadcrumbLabel: 'Ayuda para Sacar Citas de Consulado en Las Vegas',
  service: { name: 'Ayuda para sacar citas', serviceType: 'Appointment guidance and document review' },
  hero: {
    eyebrow: 'Otros Servicios',
    heading: 'Ayuda para Sacar Citas de Consulado',
    headingAccent: 'en Las Vegas',
    image: { src: IMGS.citas, alt: ALT.citas.es },
    imagePosition: 'object-[50%_35%]',
    notice: 'La cita en MiConsulado, la plataforma oficial de los consulados de México, es gratis. Nosotros cobramos por ayudarte con el proceso y tus documentos, no por la cita.',
    paragraphs: [
      'Sacar una cita en un consulado, un banco o una oficina de gobierno puede ser confuso: sitios en inglés, horarios que cambian, documentos que no sabes si llevar. Te acompañamos para que saques tu cita tú mismo, a tu nombre, y llegues con los documentos correctos.',
      'Para el Consulado de México, la cita se saca en MiConsulado (citas.sre.gob.mx), sin costo por la cita. No damos citas ni tenemos relación con ningún consulado u oficina, y no prometemos fechas ni horarios: los fija cada oficina.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué prepararte para tu cita con',
    headingAccent: 'nosotros',
    intro: 'Llegar sin un documento puede costarte otra cita. Lo revisamos contigo antes de que vayas.',
    image: { src: IMGS.asesora, alt: ALT.asesora.es },
    items: [
      { icon: 'price', title: 'La cita del consulado es gratis', body: 'La cita en MiConsulado no tiene costo. Nosotros cobramos por la ayuda con el proceso y tus documentos, no por la cita.' },
      { icon: 'idcard', title: 'La cita es tuya', body: 'Se saca a tu nombre. Te acompañamos mientras la sacas, para que lo hagas bien.' },
      { icon: 'support', title: 'Documentos listos', body: 'Armamos contigo la lista de documentos que pide tu trámite antes de la cita.' },
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cómo funciona el sitio de citas y qué pide cada oficina, sin tecnicismos.' },
      { icon: 'clock', title: 'Sin prometer fechas', body: 'Los horarios los fija cada oficina. Te explicamos qué opciones da para tu trámite.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación y tus documentos. Te decimos cómo llegar.' },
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
          { text: 'Revisamos contigo qué oficina atiende tu trámite y si pide cita' },
          { text: 'Te acompañamos mientras sacas tu cita en el sitio oficial, a tu nombre' },
          { text: 'Armamos contigo la lista de documentos que pide tu trámite' },
          { text: 'Te ayudamos a guardar tu confirmación e imprimirla', href: '/otros/copias-impresiones-fax', description: 'Directo en nuestra oficina.' },
        ],
      },
      {
        id: 'consulado',
        nav: 'Consulado de México',
        title: 'Cómo funciona el Consulado de México',
        intro: 'Según el Consulado de México:',
        items: [
          { text: 'Las citas se sacan en MiConsulado, la plataforma oficial: citas.sre.gob.mx' },
          { text: 'La cita no tiene costo y se puede sacar sin intermediarios ni gestores. Puedes sacarla tú solo; si prefieres compañía, aquí te ayudamos' },
          { text: 'Sirve para la matrícula consular, el pasaporte y la credencial para votar desde el extranjero' },
          { text: 'El consulado de Las Vegas está en 823 South 6th Street' },
        ],
      },
      {
        id: 'otras',
        nav: 'Otras oficinas',
        title: 'Bancos y oficinas de gobierno',
        intro: 'Cada oficina tiene su propio sistema de citas.',
        items: [
          { text: 'Te explicamos cómo funciona la de tu oficina y qué documentos pide' },
          { text: 'Algunas citas son gratis y otras no: te lo decimos antes de empezar' },
          { text: 'Si buscas cita para tu tarjeta de Social Security, ese trámite es gratis en el Social Security', href: '/inmigracion/tarjeta-social-security', description: 'Mira cómo te ayudamos a prepararlo.' },
        ],
      },
      {
        id: 'no-cubre',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          ...NO_CUBRE_OTROS.map((text) => ({ text })),
          { text: 'No damos citas ni sacamos tu cita sin que estés presente. Venir con nosotros no te pasa antes que a otra persona.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada. Trae tu identificación y lo que tengas de tu trámite.' },
      { title: 'Revisamos tu oficina y tus documentos', body: 'Confirmamos contigo qué oficina atiende tu trámite y qué documentos pide.' },
      { title: 'Sacas tu cita en el sitio oficial', body: 'Te acompañamos mientras eliges el horario que la oficina tenga disponible. La cita queda a tu nombre.' },
      { title: 'Llevas todo listo a tu cita', body: 'Con tus documentos revisados, vas a la oficina el día de tu cita.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Duplicado de actas de nacimiento', body: 'La copia certificada la emite el gobierno. Te ayudamos con la solicitud.', href: '/otros/duplicado-actas', image: { src: IMGS.actas, alt: ALT.actas.es } },
      { title: 'Copias, impresiones y fax', body: 'Copia o imprime tus documentos directo en la oficina.', href: '/otros/copias-impresiones-fax', image: { src: IMGS.copias, alt: ALT.copias.es } },
      { title: 'Aplicación de desempleo', body: 'Presentar la solicitud en el DETR es gratis. Te ayudamos a prepararla.', href: '/otros/desempleo', image: { src: IMGS.desempleo, alt: ALT.desempleo.es } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: IMGS.faq, alt: ALT.faq.es },
    items: [
      { q: '¿Cuánto cuesta la cita del consulado?', a: 'Nada. La cita en MiConsulado no tiene costo. Nosotros cobramos por ayudarte con el proceso y tus documentos, no por la cita. Los trámites del consulado sí pueden tener tarifas, que se pagan al consulado.' },
      { q: '¿Me consiguen una cita más rápido?', a: 'No. Las citas las da cada oficina. Venir con nosotros no te pasa antes que a otra persona.' },
      { q: '¿Pueden sacar mi cita sin que yo esté?', a: 'No. La cita es tuya y va a tu nombre. Te acompañamos en la oficina para que la saques tú, con la información correcta.' },
      { q: '¿Qué pasa si no hay citas disponibles?', a: 'Los horarios los decide cada oficina. No prometemos una fecha. Te explicamos qué opciones da la oficina para tu trámite.' },
      { q: '¿Me ayudan con otros consulados u oficinas?', a: 'Te explicamos cómo funciona el sitio de citas de la oficina que necesites y qué documentos pide. Cada oficina decide sus horarios.' },
      { q: '¿Necesito cita para venir con ustedes?', a: 'No. Te atendemos por orden de llegada. La cita del consulado es aparte. Si es urgente, llámanos antes de venir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Consulate Appointment Help | Las Vegas',
  description: 'We guide you through getting your appointment at the consulate, a bank or another office, with the right documents. Consulate appointments are free.',
  breadcrumbLabel: 'Consulate Appointment Help in Las Vegas',
  service: { name: 'Appointment help', serviceType: 'Appointment guidance and document review' },
  hero: {
    eyebrow: 'Other Services',
    heading: 'Consulate Appointment Help',
    headingAccent: 'in Las Vegas',
    image: { src: IMGS.citas, alt: ALT.citas.en },
    imagePosition: 'object-[50%_35%]',
    notice: 'An appointment on MiConsulado, the official platform of the Mexican consulates, is free. We charge for helping with the process and your documents, not for the appointment.',
    paragraphs: [
      'Getting an appointment at a consulate, a bank or a government office can be confusing: sites in another language, hours that change, documents you are not sure to bring. We guide you so you get your appointment yourself, in your name, and arrive with the right documents.',
      'For the Consulate of Mexico, the appointment is made on MiConsulado (citas.sre.gob.mx), at no cost for the appointment. We do not give out appointments and have no relationship with any consulate or office, and we do not promise dates or times: each office sets them.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why get ready for your appointment with',
    headingAccent: 'us',
    intro: 'Arriving without a document can cost you another appointment. We check it with you before you go.',
    image: { src: IMGS.asesora, alt: ALT.asesora.en },
    items: [
      { icon: 'price', title: 'The consulate appointment is free', body: 'An appointment on MiConsulado costs nothing. We charge for the help with the process and your documents, not for the appointment.' },
      { icon: 'idcard', title: 'The appointment is yours', body: 'It is made in your name. We guide you while you get it, so you do it right.' },
      { icon: 'support', title: 'Documents ready', body: 'We build with you the list of documents your errand asks for before the appointment.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain how the appointment site works and what each office asks for, in plain language.' },
      { icon: 'clock', title: 'No promised dates', body: 'Each office sets its own times. We explain what options it gives for your errand.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your ID and your documents. We tell you how to get here.' },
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
          { text: 'We go over which office handles your errand and whether it asks for an appointment' },
          { text: 'We guide you while you get your appointment on the official site, in your name' },
          { text: 'We build with you the list of documents your errand asks for' },
          { text: 'We help you save and print your confirmation', href: '/en/other/copies-printing-fax', description: 'Right at our office.' },
        ],
      },
      {
        id: 'consulado',
        nav: 'Consulate of Mexico',
        title: 'How the Consulate of Mexico works',
        intro: 'According to the Consulate of Mexico:',
        items: [
          { text: 'Appointments are made on MiConsulado, the official platform: citas.sre.gob.mx' },
          { text: 'The appointment costs nothing and can be made without intermediaries or agents. You can get it on your own; if you prefer company, we help you here' },
          { text: 'It is used for the consular ID, the passport and the voter credential from abroad' },
          { text: 'The Las Vegas consulate is at 823 South 6th Street' },
        ],
      },
      {
        id: 'otras',
        nav: 'Other offices',
        title: 'Banks and government offices',
        intro: 'Each office has its own appointment system.',
        items: [
          { text: 'We explain how the one for your office works and which documents it asks for' },
          { text: 'Some appointments are free and some are not: we tell you before we start' },
          { text: 'If you are looking for an appointment for your Social Security card, that errand is free at Social Security', href: '/en/immigration/social-security-card', description: 'See how we help you prepare it.' },
        ],
      },
      {
        id: 'no-cubre',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          ...NO_CUBRE_OTROS_EN.map((text) => ({ text })),
          { text: 'We do not give out appointments or get your appointment without you being present. Coming to us does not move you ahead of anyone else.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served. Bring your ID and whatever you have for your errand.' },
      { title: 'We review your office and your documents', body: 'We confirm with you which office handles your errand and which documents it asks for.' },
      { title: 'You get your appointment on the official site', body: 'We guide you while you choose the time the office has available. The appointment is in your name.' },
      { title: 'You go to your appointment ready', body: 'With your documents reviewed, you go to the office on the day of your appointment.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Birth certificate copy', body: 'The certified copy is issued by the government. We help with the request.', href: '/en/other/birth-certificate-copy', image: { src: IMGS.actas, alt: ALT.actas.en } },
      { title: 'Copies, printing and fax', body: 'Copy or print your documents right at the office.', href: '/en/other/copies-printing-fax', image: { src: IMGS.copias, alt: ALT.copias.en } },
      { title: 'Unemployment application', body: 'Applying at the DETR is free. We help you prepare it.', href: '/en/other/unemployment', image: { src: IMGS.desempleo, alt: ALT.desempleo.en } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: IMGS.faq, alt: ALT.faq.en },
    items: [
      { q: 'How much does the consulate appointment cost?', a: 'Nothing. An appointment on MiConsulado costs nothing. We charge for helping with the process and your documents, not for the appointment. Consulate errands can have fees, which are paid to the consulate.' },
      { q: 'Can you get me an appointment sooner?', a: 'No. Each office gives out its own appointments. Coming to us does not move you ahead of anyone else.' },
      { q: 'Can you get my appointment without me there?', a: 'No. The appointment is yours and goes in your name. We guide you in the office so you get it yourself, with the right information.' },
      { q: 'What if there are no appointments available?', a: 'Each office decides its times. We do not promise a date. We explain what options the office gives for your errand.' },
      { q: 'Do you help with other consulates or offices?', a: 'We explain how the appointment site of the office you need works and which documents it asks for. Each office decides its own times.' },
      { q: 'Do I need an appointment to see you?', a: 'No. We see you first come, first served. The consulate appointment is separate. If it is urgent, call us before you come.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
