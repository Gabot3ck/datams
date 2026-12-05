import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { IMGS, ALT, NO_CUBRE_OTROS, NO_CUBRE_OTROS_EN } from './shared';

const es: ServicePageContent = {
  title: 'Duplicado de Actas de Nacimiento en Las Vegas',
  description: 'Te ayudamos a pedir la copia certificada de un acta de nacimiento de Nevada u otro estado, en español. La emite el gobierno, no nosotros.',
  breadcrumbLabel: 'Duplicado de Actas de Nacimiento Americanas en Las Vegas',
  service: { name: 'Duplicado de actas de nacimiento americanas', serviceType: 'Birth certificate copy request help' },
  hero: {
    eyebrow: 'Otros Servicios',
    heading: 'Duplicado de Actas de Nacimiento Americanas',
    headingAccent: 'en Las Vegas',
    image: { src: IMGS.acta, alt: ALT.acta.es },
    notice: 'La copia certificada la emite el gobierno, no nosotros. Te ayudamos a preparar tu solicitud; tú la firmas y la envías, y las tarifas del gobierno se pagan al gobierno.',
    paragraphs: [
      'La copia de tu acta de nacimiento americana, o la de tus hijos, la emite el registro civil del estado donde ocurrió el nacimiento. En Nevada, la emite el Office of Vital Records del estado y, para nacimientos en el condado de Clark desde 1973, el Southern Nevada Health District. Te ayudamos a reunir lo que piden y a llenar la solicitud, en español.',
      'Aquí ayudamos con actas de Estados Unidos. No somos el registro civil: la oficina del gobierno decide si emite la copia y en cuánto tiempo. Te atendemos por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué pedir tu copia con',
    headingAccent: 'nosotros',
    intro: 'Pedirla a la oficina equivocada o sin la identificación correcta te hace perder semanas. Lo revisamos contigo antes de enviar.',
    image: { src: IMGS.asesora, alt: ALT.asesora.es },
    items: [
      { icon: 'support', title: 'Te decimos a qué oficina pedirla', body: 'Cada estado tiene su registro civil. Te ayudamos a ubicar el del lugar de nacimiento.' },
      { icon: 'language', title: 'Todo en español', body: 'Las solicitudes están en inglés. Te explicamos cada campo.' },
      { icon: 'idcard', title: 'Revisamos tu identificación', body: 'La oficina pide identificación con foto y, a veces, prueba de parentesco. Lo revisamos contigo.' },
      { icon: 'price', title: 'Tarifas del gobierno aparte', body: 'Las tarifas del registro civil se pagan al gobierno. Nosotros cobramos por la ayuda.' },
      { icon: 'clock', title: 'Sin prometer tiempos', body: 'El tiempo lo decide la oficina del gobierno. Te explicamos cuánto suele indicar.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación. Te decimos cómo llegar.' },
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
          { text: 'Te ayudamos a ubicar la oficina del estado donde ocurrió el nacimiento' },
          { text: 'Llenamos la solicitud con tus datos' },
          { text: 'Revisamos que tu identificación y los datos de la solicitud coincidan' },
          { text: 'Te explicamos cómo pedirla según la oficina: en línea, por correo o en persona' },
          { text: 'Si la necesitas apostillada para otro país, mira el servicio de apostilla', href: '/notary-public/apostillas-actas', description: 'Apostilla de acta de nacimiento de Nevada.' },
          { text: 'Si el acta tiene un error en un nombre, mira el servicio de corrección', href: '/notary-public/correccion-nombre', description: 'Corrección de nombre en un acta de nacimiento.' },
        ],
      },
      {
        id: 'nevada',
        nav: 'Cómo es en Nevada',
        title: 'Cómo funciona en Nevada',
        intro: 'Según las oficinas de Nevada:',
        items: [
          { text: 'El Office of Vital Records de Nevada solo guarda nacimientos ocurridos en Nevada' },
          { text: 'Para nacimientos en el condado de Clark de 1973 a hoy, también los emite el Southern Nevada Health District, en Las Vegas' },
          { text: 'Piden identificación con foto y, si hace falta, prueba de que tienes relación directa con la persona del acta: por sangre, matrimonio, relación legal o necesidad de un trámite legal' },
          { text: 'El Southern Nevada Health District no entrega actas el mismo día; indica de 2 a 4 semanas' },
          { text: 'El distrito advierte que hay empresas que cobran de más por pedir actas: compara y pregúntanos cómo cobramos antes de empezar' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación con foto' },
          { text: 'Los datos de la persona del acta: nombre completo, fecha y lugar de nacimiento y nombres de los padres' },
          { text: 'Si pides el acta de otra persona, lo que pruebe tu relación con ella, como tu propia acta o un acta de matrimonio' },
          { text: 'Un medio de pago para las tarifas del gobierno' },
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
          { text: 'No emitimos actas: la copia certificada la emite el gobierno.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven con tu identificación', body: 'Te atendemos por orden de llegada. Trae tu identificación y los datos de la persona del acta.' },
      { title: 'Confirmamos dónde se pide', body: 'Revisamos en qué estado y oficina se emitió el acta y qué requisitos tiene.' },
      { title: 'Llenamos la solicitud contigo', body: 'Completamos la solicitud con tus datos. Tú revisas cada respuesta.' },
      { title: 'Envías la solicitud y la oficina te manda la copia', body: 'Tú presentas la solicitud y pagas las tarifas del gobierno. La copia certificada llega de la oficina del gobierno.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Ayuda para sacar citas', body: 'Consulados, bancos y oficinas de gobierno. La cita es tuya y te acompañamos.', href: '/otros/ayuda-citas', image: { src: IMGS.calendario, alt: ALT.calendario.es } },
      { title: 'Copias, impresiones y fax', body: 'Copia o imprime tus documentos directo en la oficina.', href: '/otros/copias-impresiones-fax', image: { src: IMGS.impresora, alt: ALT.impresora.es } },
      { title: 'Aplicación de desempleo', body: 'Presentar la solicitud en el DETR es gratis. Te ayudamos a prepararla.', href: '/otros/desempleo', image: { src: IMGS.celular, alt: ALT.celular.es } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: IMGS.faq, alt: ALT.faq.es },
    items: [
      { q: '¿Ustedes emiten el acta?', a: 'No. La copia certificada la emite el gobierno, el registro civil del estado donde ocurrió el nacimiento. Nosotros te ayudamos a preparar la solicitud; tú la firmas y la envías.' },
      { q: '¿Cuánto cuesta?', a: 'Las tarifas del registro civil se pagan al gobierno. Nosotros cobramos por la ayuda con la solicitud. Te decimos el precio en la oficina antes de empezar.' },
      { q: '¿Cuánto tarda en llegar?', a: 'Lo decide la oficina del gobierno. El Southern Nevada Health District, por ejemplo, no entrega el mismo día e indica de 2 a 4 semanas. No prometemos un plazo.' },
      { q: '¿Quién puede pedir un acta?', a: 'La oficina pide identificación con foto y, si hace falta, prueba de relación directa con la persona del acta. Si no la tienes, te decimos qué papeles pide esa oficina.' },
      { q: '¿Me ayudan con actas de otro estado?', a: 'Sí. Cada estado tiene su registro civil y sus requisitos. Te ayudamos a ubicar el del lugar de nacimiento y a llenar su solicitud.' },
      { q: '¿Y las actas de México?', a: 'Esta página es para actas de Estados Unidos. Para actas de México, pregunta en el Consulado de México en Las Vegas, que tiene un servicio de registro civil.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Birth Certificate Copy in Las Vegas',
  description: 'We help you request a certified copy of a Nevada or other U.S. state birth certificate, in English and Spanish. The government issues it, not us.',
  breadcrumbLabel: 'Birth Certificate Copy in Las Vegas',
  service: { name: 'Birth certificate copy', serviceType: 'Birth certificate copy request help' },
  hero: {
    eyebrow: 'Other Services',
    heading: 'Birth Certificate Copy',
    headingAccent: 'in Las Vegas',
    image: { src: IMGS.acta, alt: ALT.acta.en },
    notice: 'The certified copy is issued by the government, not by us. We help you prepare your request; you sign and send it, and government fees are paid to the government.',
    paragraphs: [
      'A copy of your U.S. birth certificate, or your children\'s, is issued by the vital records office of the state where the birth took place. In Nevada, it is issued by the state Office of Vital Records and, for births in Clark County since 1973, by the Southern Nevada Health District. We help you gather what they ask for and fill out the request, in plain language.',
      'Here we help with U.S. birth certificates. We are not the vital records office: the government office decides whether to issue the copy and how long it takes. Our office is first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why request your copy with',
    headingAccent: 'us',
    intro: 'Asking the wrong office, or without the right ID, costs you weeks. We go over it with you before you send it.',
    image: { src: IMGS.asesora, alt: ALT.asesora.en },
    items: [
      { icon: 'support', title: 'We tell you which office to ask', body: 'Each state has its own vital records office. We help you find the one for the place of birth.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain each field of the request, in plain language.' },
      { icon: 'idcard', title: 'We check your ID', body: 'The office asks for a photo ID and, at times, proof of your relationship. We go over it with you.' },
      { icon: 'price', title: 'Government fees are separate', body: 'The vital records fees are paid to the government. We charge for the help.' },
      { icon: 'clock', title: 'No promised timelines', body: 'The government office decides the time. We explain what it usually says.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your ID. We tell you how to get here.' },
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
          { text: 'We help you find the office of the state where the birth took place' },
          { text: 'We fill out the request with your information' },
          { text: 'We check that your ID and the details on the request match' },
          { text: 'We explain how to request it depending on the office: online, by mail or in person' },
          { text: 'If you need it apostilled for another country, see the apostille service', href: '/en/notary-public/apostille-birth-certificate', description: 'Apostille for a Nevada birth certificate.' },
          { text: 'If the birth certificate has a name error, see the correction service', href: '/en/notary-public/name-correction', description: 'Name correction on a birth certificate.' },
        ],
      },
      {
        id: 'nevada',
        nav: 'How it works in Nevada',
        title: 'How it works in Nevada',
        intro: 'According to the Nevada offices:',
        items: [
          { text: 'The Nevada Office of Vital Records only holds births that took place in Nevada' },
          { text: 'For births in Clark County from 1973 to today, the Southern Nevada Health District in Las Vegas also issues them' },
          { text: 'They ask for a photo ID and, if needed, proof that you have a direct relationship with the person on the record: by blood, marriage, a legal relationship or the need for a legal process' },
          { text: 'The Southern Nevada Health District does not give same-day service; it says 2 to 4 weeks' },
          { text: 'The district warns that some companies charge too much for ordering birth certificates: compare, and ask us how we charge before we start' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your photo ID' },
          { text: 'The details of the person on the record: full name, date and place of birth and the parents\' names' },
          { text: 'If you request someone else\'s record, whatever proves your relationship, such as your own birth certificate or a marriage certificate' },
          { text: 'A way to pay the government fees' },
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
          { text: 'We do not issue birth certificates: the certified copy is issued by the government.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Visit with your ID', body: 'Walk-ins welcome, first come, first served. Bring your ID and the details of the person on the record.' },
      { title: 'We confirm where to ask', body: 'We check which state and office issued the record and what its requirements are.' },
      { title: 'We fill out the request with you', body: 'We complete the request with your information. You review every answer.' },
      { title: 'You send the request and the office mails the copy', body: 'You submit the request and pay the government fees. The certified copy comes from the government office.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Appointment help', body: 'Consulates, banks and government offices. The appointment is yours and we guide you.', href: '/en/other/appointment-help', image: { src: IMGS.calendario, alt: ALT.calendario.en } },
      { title: 'Copies, printing and fax', body: 'Copy or print your documents right at the office.', href: '/en/other/copies-printing-fax', image: { src: IMGS.impresora, alt: ALT.impresora.en } },
      { title: 'Unemployment application', body: 'Applying at the DETR is free. We help you prepare it.', href: '/en/other/unemployment', image: { src: IMGS.celular, alt: ALT.celular.en } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: IMGS.faq, alt: ALT.faq.en },
    items: [
      { q: 'Do you issue the birth certificate?', a: 'No. The certified copy is issued by the government, the vital records office of the state where the birth took place. We help you prepare the request; you sign and send it.' },
      { q: 'How much does it cost?', a: 'The vital records fees are paid to the government. We charge for the help with the request. We tell you the price at the office before we start.' },
      { q: 'How long does it take to arrive?', a: 'The government office decides. The Southern Nevada Health District, for example, does not give same-day service and says 2 to 4 weeks. We do not promise a timeline.' },
      { q: 'Who can request a birth certificate?', a: 'The office asks for a photo ID and, if needed, proof of a direct relationship with the person on the record. If you do not have it, we tell you which papers that office asks for.' },
      { q: 'Do you help with birth certificates from another state?', a: 'Yes. Each state has its own vital records office and requirements. We help you find the one for the place of birth and fill out its request.' },
      { q: 'What about Mexican birth certificates?', a: 'This page is for U.S. birth certificates. For Mexican records, ask the Consulate of Mexico in Las Vegas, which has a civil registry service.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
