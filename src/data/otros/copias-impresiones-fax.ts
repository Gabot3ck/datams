import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { IMGS, ALT, NO_CUBRE_OTROS, NO_CUBRE_OTROS_EN } from './shared';

const es: ServicePageContent = {
  title: 'Copias, Impresiones y Fax en Las Vegas',
  description: 'Saca copias, imprime tus documentos o envía un fax directo en nuestra oficina de Las Vegas. Por orden de llegada y en español.',
  breadcrumbLabel: 'Copias, Impresiones y Fax en Las Vegas',
  service: { name: 'Copias, impresiones y fax', serviceType: 'Copy, print and fax service' },
  hero: {
    eyebrow: 'Otros Servicios',
    heading: 'Copias, Impresiones y Fax',
    headingAccent: 'en Las Vegas',
    image: { src: IMGS.copias, alt: ALT.copias.es },
    paragraphs: [
      'Necesitas copiar un documento, imprimir un formulario o enviar un fax y no tienes dónde. Lo haces directo en nuestra oficina de Las Vegas, con ayuda en español.',
      'Es un servicio simple: sin cita, por orden de llegada. El horario cambia por temporada y los precios te los decimos en la oficina.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué hacerlo en',
    headingAccent: 'nuestra oficina',
    intro: 'Muchos trámites terminan en una hoja que hay que copiar, imprimir o enviar. Aquí lo haces en el momento.',
    image: { src: IMGS.asesora, alt: ALT.asesora.es },
    items: [
      { icon: 'office', title: 'Directo en nuestra oficina', body: 'Copias, impresiones y fax en un solo lugar, sin ir de una tienda a otra.' },
      { icon: 'pin', title: 'Por orden de llegada', body: 'Te atendemos sin cita. Si es urgente, llámanos antes de venir.' },
      { icon: 'language', title: 'Ayuda en español', body: 'Te explicamos cómo hacerlo y qué necesitas, sin tecnicismos.' },
      { icon: 'clock', title: 'Horario por temporada', body: 'El horario cambia entre la temporada de taxes y el resto del año. Míralo en la página de contacto.' },
      { icon: 'support', title: 'Te ayudamos con tus formularios', body: 'Si lo que imprimes es un formulario y no sabes cómo llenarlo, pregúntanos.' },
      { icon: 'idcard', title: 'Tus documentos son tuyos', body: 'Solo copiamos, imprimimos o enviamos lo que tú nos pides.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que incluye',
    headingAccent: 'este servicio',
    groups: [
      {
        id: 'servicios',
        nav: 'Qué hacemos',
        title: 'Qué puedes hacer aquí',
        items: [
          { text: 'Sacar copias de tus documentos, en blanco y negro o a color' },
          { text: 'Escanear tus documentos' },
          { text: 'Imprimir desde tu teléfono, tu correo o una memoria USB: formularios, confirmaciones de citas, comprobantes y otros documentos' },
          { text: 'Enviar y recibir fax, también internacional' },
        ],
      },
      {
        id: 'cuando',
        nav: 'Cuándo te sirve',
        title: 'Cuándo te sirve',
        items: [
          { text: 'Para imprimir confirmaciones de citas, comprobantes y formularios' },
          { text: 'Para imprimir tu comprobante de pago de un ticket', href: '/otros/tickets-transito', description: 'Revisamos y te ayudamos a pagar.' },
          { text: 'Para imprimir tu aplicación de empleo o tu currículum', href: '/otros/aplicacion-empleo', description: 'Te ayudamos a completarla.' },
          { text: 'Para ver el horario de la temporada', href: '/contacto', description: 'Dirección, teléfono y horario.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'Dinos qué necesitas copiar, imprimir o enviar.',
        items: [
          { text: 'El documento que quieres copiar o escanear, o el archivo que quieres imprimir, en tu teléfono, tu correo o una memoria USB' },
          { text: 'Para un fax, la hoja y el número al que lo envías' },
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
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada, sin cita. Trae tu documento.' },
      { title: 'Dinos qué necesitas', body: 'Copias, impresiones o fax: te decimos cómo lo hacemos y el precio antes de empezar.' },
      { title: 'Listo en la oficina', body: 'Lo haces en el momento y te llevas tus hojas.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Duplicado de actas americanas', body: 'La copia certificada de un acta de Nevada la emite el gobierno. Te ayudamos con la solicitud.', href: '/otros/duplicado-actas', image: { src: IMGS.actas, alt: ALT.actas.es } },
      { title: 'Rompetiket: tickets de tránsito', body: 'Revisamos si tienes tickets pendientes y te ayudamos a pagarlos.', href: '/otros/tickets-transito', image: { src: IMGS.tickets, alt: ALT.tickets.es } },
      { title: 'Aplicaciones de empleo', body: 'Te ayudamos a completar solicitudes de trabajo, en español.', href: '/otros/aplicacion-empleo', image: { src: IMGS.empleo, alt: ALT.empleo.es } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    items: [
      { q: '¿Necesito cita para sacar copias o enviar un fax?', a: 'No. Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
      { q: '¿Cuánto cuesta?', a: 'Depende de lo que necesites. Te decimos el precio en la oficina antes de empezar.' },
      { q: '¿Cuál es el horario?', a: 'Cambia entre la temporada de taxes y el resto del año. Míralo en la página de contacto o llámanos.' },
      { q: '¿Qué debo traer?', a: 'El documento que quieres copiar o el archivo que quieres imprimir. Para un fax, trae la hoja y el número al que lo envías.' },
      { q: '¿Me ayudan a llenar un formulario que imprimo?', a: 'Sí, si es parte de uno de nuestros servicios. Pregúntanos en la oficina y te decimos cómo te ayudamos.' },
      { q: '¿Me atienden en inglés?', a: 'Sí. Te atendemos en español y en inglés.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Copies, Printing and Fax in Las Vegas',
  description: 'Make copies, print your documents or send a fax right at our Las Vegas office. First come, first served, in English and Spanish.',
  breadcrumbLabel: 'Copies, Printing and Fax in Las Vegas',
  service: { name: 'Copies, printing and fax', serviceType: 'Copy, print and fax service' },
  hero: {
    eyebrow: 'Other Services',
    heading: 'Copies, Printing and Fax',
    headingAccent: 'in Las Vegas',
    image: { src: IMGS.copias, alt: ALT.copias.en },
    paragraphs: [
      'You need to copy a document, print a form or send a fax and you have nowhere to do it. You do it right at our Las Vegas office, with help in English and Spanish.',
      'It is a simple service: no appointment, first come, first served. The hours change by season and we tell you the prices at the office.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why do it at',
    headingAccent: 'our office',
    intro: 'Many errands end with a sheet you must copy, print or send. Here you do it on the spot.',
    image: { src: IMGS.asesora, alt: ALT.asesora.en },
    items: [
      { icon: 'office', title: 'Right at our office', body: 'Copies, printing and fax in one place, without going from store to store.' },
      { icon: 'pin', title: 'First come, first served', body: 'Walk-ins welcome. If it is urgent, call us before you come.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain how to do it and what you need, in plain language.' },
      { icon: 'clock', title: 'Hours by season', body: 'The hours change between tax season and the rest of the year. See them on the contact page.' },
      { icon: 'support', title: 'We help with your forms', body: 'If what you print is a form and you do not know how to fill it out, ask us.' },
      { icon: 'idcard', title: 'Your documents are yours', body: 'We only copy, print or send what you ask us to.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything included',
    headingAccent: 'in this service',
    groups: [
      {
        id: 'servicios',
        nav: 'What we do',
        title: 'What you can do here',
        items: [
          { text: 'Make copies of your documents, in black and white or in color' },
          { text: 'Scan your documents' },
          { text: 'Print from your phone, your email or a USB drive: forms, appointment confirmations, receipts and other documents' },
          { text: 'Send and receive faxes, including international' },
        ],
      },
      {
        id: 'cuando',
        nav: 'When it helps',
        title: 'When it helps',
        items: [
          { text: 'To print appointment confirmations, receipts and forms' },
          { text: 'To print your ticket payment receipt', href: '/en/other/traffic-tickets', description: 'We check and help you pay.' },
          { text: 'To print your job application or your resume', href: '/en/other/job-applications', description: 'We help you complete it.' },
          { text: 'To see the hours for the season', href: '/en/contact', description: 'Address, phone and hours.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'Tell us what you need to copy, print or send.',
        items: [
          { text: 'The document you want to copy or scan, or the file you want to print, on your phone, your email or a USB drive' },
          { text: 'For a fax, the sheet and the number you are sending it to' },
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
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served. Bring your document.' },
      { title: 'Tell us what you need', body: 'Copies, printing or fax: we tell you how we do it and the price before we start.' },
      { title: 'Done at the office', body: 'You do it on the spot and leave with your sheets.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Birth, marriage and death certificates', body: 'Certified copies of Nevada certificates are issued by the government. We help with the request.', href: '/en/other/birth-certificate-copy', image: { src: IMGS.actas, alt: ALT.actas.en } },
      { title: 'Rompetiket: traffic tickets', body: 'We check whether you have open tickets and help you pay them.', href: '/en/other/traffic-tickets', image: { src: IMGS.tickets, alt: ALT.tickets.en } },
      { title: 'Job applications', body: 'We help you complete employment applications, in plain language.', href: '/en/other/job-applications', image: { src: IMGS.empleo, alt: ALT.empleo.en } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    items: [
      { q: 'Do I need an appointment to make copies or send a fax?', a: 'No. We see you first come, first served. If it is urgent, call us before you come.' },
      { q: 'How much does it cost?', a: 'It depends on what you need. We tell you the price at the office before we start.' },
      { q: 'What are the hours?', a: 'They change between tax season and the rest of the year. See them on the contact page or call us.' },
      { q: 'What should I bring?', a: 'The document you want to copy or the file you want to print. For a fax, bring the sheet and the number you are sending it to.' },
      { q: 'Do you help me fill out a form I print?', a: 'Yes, if it is part of one of our services. Ask us at the office and we tell you how we help.' },
      { q: 'Do you help in English?', a: 'Yes. We serve you in English and Spanish.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
