import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { IMGS, ALT, NO_CUBRE_OTROS, NO_CUBRE_OTROS_EN } from './shared';

const es: ServicePageContent = {
  title: 'Otros Servicios y Trámites en Las Vegas',
  description: 'Tickets de tránsito, desempleo, actas de nacimiento, ayuda con citas, copias y fax, todo en un solo lugar y en español.',
  breadcrumbLabel: 'Otros Servicios y Trámites en Las Vegas',
  service: { name: 'Otros servicios y trámites', serviceType: 'Document preparation and administrative help' },
  hero: {
    eyebrow: 'Otros Servicios',
    heading: 'Otros Servicios y Trámites',
    headingAccent: 'en Las Vegas',
    image: { src: IMGS.pilar, alt: ALT.pilar.es },
    imagePosition: 'object-[50%_30%]',
    paragraphs: [
      'Un ticket de tránsito, la solicitud de desempleo, una copia del acta de nacimiento, una cita que no sabes cómo sacar o un fax urgente: son trámites sueltos que se enredan cuando no hablas el idioma. Aquí te los explicamos en español y te ayudamos a prepararlos con tus datos.',
      'No somos abogados ni una agencia del gobierno. Tú decides, tú revisas y tú presentas. Te atendemos por orden de llegada, sin cita.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué resolver tus trámites con',
    headingAccent: 'nosotros',
    intro: 'Un papel que falta o un formulario mal llenado te cuesta tiempo. Revisamos todo contigo antes de que presentes tu trámite.',
    image: { src: IMGS.asesora, alt: ALT.asesora.es },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué pide cada oficina y cómo llenar cada campo, sin tecnicismos.' },
      { icon: 'support', title: 'Revisamos tus documentos', body: 'Repasamos contigo qué necesitas llevar o subir, para que no te falte nada.' },
      { icon: 'idcard', title: 'Tú decides y tú firmas', body: 'Preparamos con la información que tú nos das. Tú revisas y presentas tu trámite.' },
      { icon: 'price', title: 'Lo gratis sigue siendo gratis', body: 'Hay trámites que la oficina oficial hace sin costo. Te lo decimos antes de empezar y cobramos por la ayuda, no por el trámite.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus documentos. Te decimos cómo llegar.' },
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
        title: 'Nuestros servicios',
        items: [
          { text: 'Rompetiket: tickets de tránsito', href: '/otros/tickets-transito', description: 'Revisamos tus multas de tránsito y te ayudamos a pagarlas.' },
          { text: 'Aplicaciones de empleo', href: '/otros/aplicacion-empleo', description: 'Te ayudamos a completar solicitudes de trabajo.' },
          { text: 'Aplicación de desempleo', href: '/otros/desempleo', description: 'Solicitud de beneficios de desempleo: en el DETR es gratis.' },
          { text: 'Duplicado de actas americanas', href: '/otros/duplicado-actas', description: 'Te ayudamos a pedir la copia certificada de un acta de nacimiento.' },
          { text: 'Ayuda para sacar citas', href: '/otros/ayuda-citas', description: 'Consulados, bancos, oficinas de gobierno y más.' },
          { text: 'Copias, impresiones y fax', href: '/otros/copias-impresiones-fax', description: 'Directo en nuestra oficina.' },
        ],
      },
      {
        id: 'caso',
        nav: '¿Cuál es tu caso?',
        title: '¿Cuál es tu caso?',
        items: [
          { text: 'Me dieron un ticket de tránsito', href: '/otros/tickets-transito', description: 'Revisamos cuánto debes y a qué corte pertenece.' },
          { text: 'Perdí mi trabajo', href: '/otros/desempleo', description: 'La solicitud en el DETR es gratis.' },
          { text: 'Estoy buscando trabajo', href: '/otros/aplicacion-empleo', description: 'Te ayudamos a llenar la aplicación.' },
          { text: 'Necesito una copia de mi acta de nacimiento', href: '/otros/duplicado-actas', description: 'La emite el gobierno; te ayudamos con la solicitud.' },
          { text: 'Tengo que sacar una cita', href: '/otros/ayuda-citas', description: 'La cita es gratis y la sacas tú.' },
          { text: 'Necesito copiar, imprimir o enviar un fax', href: '/otros/copias-impresiones-fax', description: 'Sin cita, por orden de llegada.' },
        ],
      },
      {
        id: 'no-cubre',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: NO_CUBRE_OTROS.map((text) => ({ text })),
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada. Trae tu identificación y lo que tengas de tu trámite.' },
      { title: 'Cuéntanos qué trámite necesitas', body: 'Repasamos contigo qué pide la oficina o la corte, qué documentos llevar y qué es gratis.' },
      { title: 'Preparamos tu trámite contigo', body: 'Llenamos lo que haga falta con tus datos. Tú revisas cada respuesta y presentas.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Lo que más nos piden',
    heading: 'Los servicios que',
    headingAccent: 'más nos piden',
    cards: [
      { title: 'Rompetiket: tickets de tránsito', body: 'Revisamos si tienes tickets pendientes y te ayudamos a pagarlos.', href: '/otros/tickets-transito', image: { src: IMGS.tickets, alt: ALT.tickets.es } },
      { title: 'Aplicación de desempleo', body: 'Presentar la solicitud en el DETR es gratis. Te ayudamos a prepararla.', href: '/otros/desempleo', image: { src: IMGS.desempleo, alt: ALT.desempleo.es } },
      { title: 'Ayuda para sacar citas', body: 'Consulados, bancos y oficinas de gobierno. La cita es tuya y te acompañamos.', href: '/otros/ayuda-citas', image: { src: IMGS.citas, alt: ALT.citas.es } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: IMGS.faq, alt: ALT.faq.es },
    items: [
      { q: '¿Ustedes son una agencia del gobierno?', a: 'No. Somos un negocio independiente que te ayuda a preparar tu trámite. No estamos afiliados a ninguna corte, consulado ni agencia del gobierno. Ellos deciden el resultado.' },
      { q: '¿Cuáles de estos trámites son gratis en la oficina oficial?', a: 'Presentar la solicitud de desempleo en el DETR no cuesta. Nosotros cobramos por ayudarte a prepararla, no por el trámite. Las tarifas del gobierno se pagan al gobierno.' },
      { q: '¿Necesito cita para venir con ustedes?', a: 'No. Te atendemos por orden de llegada. Trae tu identificación y los documentos de tu trámite. Si es urgente, llámanos antes de venir.' },
      { q: '¿Me atienden en inglés?', a: 'Sí. Te atendemos en español y en inglés.' },
      { q: '¿Pueden asesorarme legalmente?', a: 'No. No somos abogados ni damos asesoría legal. Te ayudamos a preparar documentos con la información que tú nos das.' },
      { q: '¿Cuánto cuestan sus servicios?', a: 'Depende del trámite. Te decimos el precio en la oficina antes de empezar.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Other Services and Paperwork in Las Vegas',
  description: 'Traffic tickets, unemployment, birth certificate copies, appointment help, copies and fax: paperwork help in English and Spanish, all in one place.',
  breadcrumbLabel: 'Other Services and Paperwork in Las Vegas',
  service: { name: 'Other services and paperwork', serviceType: 'Document preparation and administrative help' },
  hero: {
    eyebrow: 'Other Services',
    heading: 'Other Services and Paperwork',
    headingAccent: 'in Las Vegas',
    image: { src: IMGS.pilar, alt: ALT.pilar.en },
    imagePosition: 'object-[50%_30%]',
    paragraphs: [
      'A traffic ticket, an unemployment application, a copy of a birth certificate, an appointment you do not know how to get or an urgent fax: these loose errands get tangled when you do not speak the language. We explain them in plain language and help you prepare them with your information.',
      'We are not attorneys or a government agency. You decide, you review and you file. Our office is first come, first served, no appointment needed.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why handle your paperwork with',
    headingAccent: 'us',
    intro: 'A missing paper or a form filled out wrong costs you time. We go over everything with you before you file.',
    image: { src: IMGS.asesora, alt: ALT.asesora.en },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what each office asks for and how to fill out each field, in plain language.' },
      { icon: 'support', title: 'We review your documents', body: 'We go over what you need to bring or upload, so nothing is missing.' },
      { icon: 'idcard', title: 'You decide and you sign', body: 'We prepare with the information you give us. You review and file your own paperwork.' },
      { icon: 'price', title: 'Free stays free', body: 'Some things are free at the official office. We tell you before we start, and we charge for the help, not for the filing.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your documents. We tell you how to get here.' },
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
        title: 'Our services',
        items: [
          { text: 'Rompetiket: traffic tickets', href: '/en/other/traffic-tickets', description: 'We check your traffic tickets and help you pay them.' },
          { text: 'Job applications', href: '/en/other/job-applications', description: 'We help you complete employment applications.' },
          { text: 'Unemployment application', href: '/en/other/unemployment', description: 'Applying for unemployment benefits is free at the DETR.' },
          { text: 'Birth certificate copy', href: '/en/other/birth-certificate-copy', description: 'We help you request a certified copy of a birth certificate.' },
          { text: 'Appointment help', href: '/en/other/appointment-help', description: 'Consulates, banks, government offices and more.' },
          { text: 'Copies, printing and fax', href: '/en/other/copies-printing-fax', description: 'Right at our office.' },
        ],
      },
      {
        id: 'caso',
        nav: "What's your case?",
        title: "What's your case?",
        items: [
          { text: 'I got a traffic ticket', href: '/en/other/traffic-tickets', description: 'We check what you owe and which court it belongs to.' },
          { text: 'I lost my job', href: '/en/other/unemployment', description: 'Applying at the DETR is free.' },
          { text: 'I am looking for work', href: '/en/other/job-applications', description: 'We help you fill out the application.' },
          { text: 'I need a copy of my birth certificate', href: '/en/other/birth-certificate-copy', description: 'The government issues it; we help with the request.' },
          { text: 'I need to get an appointment', href: '/en/other/appointment-help', description: 'The appointment is free and you get it yourself.' },
          { text: 'I need to copy, print or send a fax', href: '/en/other/copies-printing-fax', description: 'No appointment, first come, first served.' },
        ],
      },
      {
        id: 'no-cubre',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: NO_CUBRE_OTROS_EN.map((text) => ({ text })),
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served. Bring your ID and whatever you have for your errand.' },
      { title: 'Tell us what you need', body: 'We go over what the office or the court asks for, which documents to bring and what is free.' },
      { title: 'We prepare it with you', body: 'We fill out what is needed with your information. You review every answer and file it.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Most requested',
    heading: 'The services',
    headingAccent: 'people ask for most',
    cards: [
      { title: 'Rompetiket: traffic tickets', body: 'We check whether you have open tickets and help you pay them.', href: '/en/other/traffic-tickets', image: { src: IMGS.tickets, alt: ALT.tickets.en } },
      { title: 'Unemployment application', body: 'Applying at the DETR is free. We help you prepare it.', href: '/en/other/unemployment', image: { src: IMGS.desempleo, alt: ALT.desempleo.en } },
      { title: 'Appointment help', body: 'Consulates, banks and government offices. The appointment is yours and we guide you.', href: '/en/other/appointment-help', image: { src: IMGS.citas, alt: ALT.citas.en } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: IMGS.faq, alt: ALT.faq.en },
    items: [
      { q: 'Are you a government agency?', a: 'No. We are an independent business that helps you prepare your paperwork. We are not affiliated with any court, consulate or government agency. They decide the outcome.' },
      { q: 'Which of these are free at the official office?', a: 'Applying for unemployment at the DETR costs nothing. We charge for helping you prepare it, not for the filing. Government fees are paid to the government.' },
      { q: 'Do I need an appointment to see you?', a: 'No. We see you first come, first served. Bring your ID and the documents for your errand. If it is urgent, call us before you come.' },
      { q: 'Do you help in English?', a: 'Yes. We serve you in English and Spanish.' },
      { q: 'Can you give me legal advice?', a: 'No. We are not attorneys and do not give legal advice. We help you prepare documents with the information you give us.' },
      { q: 'How much do your services cost?', a: 'It depends on the errand. We tell you the price at the office before we start.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
