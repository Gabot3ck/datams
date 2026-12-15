import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { IMGS, ALT, NO_CUBRE_OTROS, NO_CUBRE_OTROS_EN } from './shared';

const es: ServicePageContent = {
  title: 'Rompetiket: Tickets de Tránsito en Las Vegas',
  description: '¿Tienes multas de tránsito? Revisamos si tienes tickets pendientes y cuánto debes, y te ayudamos a pagarlos. En español, en Las Vegas.',
  breadcrumbLabel: 'Rompetiket: Revisa y Paga tus Tickets de Tránsito en Las Vegas',
  service: { name: 'Rompetiket: revisión y pago de tickets de tránsito', serviceType: 'Traffic ticket review and payment help' },
  hero: {
    eyebrow: 'Otros Servicios',
    heading: 'Rompetiket: Revisa y Paga tus Tickets de Tránsito',
    headingAccent: 'en Las Vegas',
    image: { src: IMGS.tickets, alt: ALT.tickets.es },
    paragraphs: [
      'Un ticket de tránsito que no se atiende puede crecer. Según las cortes de Las Vegas, para las infracciones civiles tienes 90 días para pagar o pedir una audiencia, y si no lo haces la cuenta puede pasar a cobranza y tu licencia puede suspenderse. En Rompetiket revisamos si tienes tickets pendientes, cuánto debes y a qué corte pertenece cada uno, y te ayudamos a pagarlos.',
      'Rompetiket es nuestro servicio de revisión y pago de tickets: no somos una corte ni una agencia del gobierno. No discutimos tu ticket ante el juez ni prometemos un resultado distinto al que decida la corte.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué revisar tus tickets con',
    headingAccent: 'nosotros',
    intro: 'Muchos tickets se descubren tarde, cuando ya hay recargos o una licencia en riesgo. Revisarlos a tiempo te deja decidir con calma.',
    image: { src: IMGS.asesora, alt: ALT.asesora.es },
    items: [
      { icon: 'support', title: 'Revisamos tus tickets', body: 'Con tu licencia o identificación revisamos si tienes tickets pendientes y a qué corte pertenece cada uno.' },
      { icon: 'price', title: 'Sabes cuánto debes antes de pagar', body: 'Te explicamos el monto que muestra la corte. El pago se hace a la corte; nosotros cobramos por la ayuda.' },
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué dice el ticket, las fechas límite y las opciones de pago de la corte, sin tecnicismos.' },
      { icon: 'clock', title: 'Con tiempo para decidir', body: 'La corte da 90 días para las infracciones civiles. Ven pronto para no llegar al límite.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu ticket o tu licencia. Te decimos cómo llegar.' },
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
          { text: 'Revisamos si tienes tickets pendientes con tu licencia o identificación' },
          { text: 'Revisamos tickets de las cortes de Las Vegas, Henderson, North Las Vegas y de otros estados' },
          { text: 'Te decimos cuánto debes y a qué corte pertenece cada ticket' },
          { text: 'Te explicamos las opciones de pago que da la corte' },
          { text: 'Te ayudamos a hacer el pago a la corte' },
          { text: 'Te ayudamos a imprimir tu comprobante de pago', href: '/otros/copias-impresiones-fax', description: 'Directo en nuestra oficina.' },
        ],
      },
      {
        id: 'cortes',
        nav: 'Cómo funcionan las cortes',
        title: 'Qué debes saber de las cortes',
        intro: 'Según las cortes de Las Vegas:',
        items: [
          { text: 'Según dónde te dieron el ticket, lo atiende una corte distinta: Las Vegas Justice Court, Las Vegas Municipal Court (dentro de la ciudad de Las Vegas), North Las Vegas Justice Court u otra. El ticket indica cuál' },
          { text: 'Un ticket nuevo puede tardar en aparecer en el sistema: la Municipal Court indica unos 14 días hábiles, y más si lo dio la Nevada Highway Patrol' },
          { text: 'Para las infracciones civiles tienes 90 días para pagar o pedir una audiencia. Sin pago o audiencia puede haber cobranza y suspensión de licencia' },
          { text: 'Pagar es aceptar el ticket: en la Municipal Court el pago en línea va con una declaración de culpable o nolo contendere, y en la North Las Vegas Justice Court, al pagar en línea renuncias a disputarlo' },
          { text: 'Los tickets que piden presentarte en la corte no se resuelven en línea' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu licencia o identificación' },
          { text: 'El ticket, si lo tienes: trae la hoja que te dio el oficial' },
          { text: 'Una tarjeta de crédito o débito a tu nombre, si vas a pagar' },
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
          { text: 'No discutimos tu ticket ante el juez ni te representamos en la corte. Si quieres impugnarlo, habla primero con un abogado.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada. Trae tu licencia o identificación y el ticket, si lo tienes.' },
      { title: 'Revisamos tus tickets', body: 'Buscamos si tienes tickets pendientes y a qué corte pertenece cada uno.' },
      { title: 'Ves cuánto debes y a qué corte', body: 'Te explicamos el monto, las fechas límite y las opciones de pago que da la corte.' },
      { title: 'Pagas a la corte con nuestra ayuda', body: 'El pago es a la corte. Nosotros cobramos por la ayuda, no por el ticket.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Copias, impresiones y fax', body: 'Imprime tu ticket o tu comprobante de pago directo en la oficina.', href: '/otros/copias-impresiones-fax', image: { src: IMGS.copias, alt: ALT.copias.es } },
      { title: 'Aplicación de desempleo', body: 'Presentar la solicitud en el DETR es gratis. Te ayudamos a prepararla.', href: '/otros/desempleo', image: { src: IMGS.desempleo, alt: ALT.desempleo.es } },
      { title: 'Aplicaciones de empleo', body: 'Te ayudamos a completar solicitudes de trabajo, en español.', href: '/otros/aplicacion-empleo', image: { src: IMGS.empleo, alt: ALT.empleo.es } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    items: [
      { q: '¿Qué es Rompetiket?', a: 'Es el nombre de nuestro servicio de tickets de tránsito: revisamos si tienes tickets pendientes y cuánto debes, y te ayudamos a pagarlos. No somos una corte ni una agencia del gobierno.' },
      { q: '¿Cuánto cuesta?', a: 'La multa se paga a la corte, y es la que muestra la corte. Nosotros cobramos por la ayuda. Te decimos el precio en la oficina antes de empezar.' },
      { q: '¿Pueden reducir lo que debo o cancelar el ticket?', a: 'No. Revisamos lo que debes y te ayudamos a pagarlo. Si quieres discutir el ticket, es un trámite ante la corte y conviene hablar con un abogado.' },
      { q: '¿Qué pasa si no pago mi ticket?', a: 'Según las cortes, para las infracciones civiles tienes 90 días para pagar o pedir una audiencia. Después la cuenta puede pasar a cobranza y tu licencia puede suspenderse. Para saber el plazo de tu ticket, revísalo con nosotros.' },
      { q: '¿Cómo sé si tengo tickets pendientes?', a: 'Trae tu licencia o identificación y los revisamos contigo. Un ticket nuevo puede tardar unos días en aparecer en el sistema de la corte.' },
      { q: '¿Atienden tickets de otras ciudades o de otros estados?', a: 'Sí. Revisamos tickets de Las Vegas, Henderson, North Las Vegas y de otros estados. El pago siempre lo haces tú, a la corte que dio el ticket.' },
      { q: '¿Necesito cita para venir con ustedes?', a: 'No. Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Rompetiket: Traffic Tickets in Las Vegas',
  description: 'Got a traffic ticket? We check whether you have open tickets and how much you owe, and help you pay them. In English and Spanish, in Las Vegas.',
  breadcrumbLabel: 'Rompetiket: Check and Pay Your Traffic Tickets in Las Vegas',
  service: { name: 'Rompetiket: traffic ticket review and payment', serviceType: 'Traffic ticket review and payment help' },
  hero: {
    eyebrow: 'Other Services',
    heading: 'Rompetiket: Check and Pay Your Traffic Tickets',
    headingAccent: 'in Las Vegas',
    image: { src: IMGS.tickets, alt: ALT.tickets.en },
    paragraphs: [
      'A traffic ticket left alone can grow. According to the Las Vegas courts, for civil infractions you have 90 days to pay or ask for a hearing, and if you do not, the account can go to collections and your license can be suspended. At Rompetiket we check whether you have open tickets, how much you owe and which court each one belongs to, and we help you pay them.',
      'Rompetiket is our ticket review and payment service: we are not a court or a government agency. We do not argue your ticket before the judge, and we do not promise any result other than what the court decides.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why check your tickets with',
    headingAccent: 'us',
    intro: 'Many tickets turn up late, when there are already added charges or a license at risk. Checking early lets you decide calmly.',
    image: { src: IMGS.asesora, alt: ALT.asesora.en },
    items: [
      { icon: 'support', title: 'We check your tickets', body: 'With your license or ID we check whether you have open tickets and which court each one belongs to.' },
      { icon: 'price', title: 'You know what you owe before you pay', body: 'We explain the amount the court shows. The payment goes to the court; we charge for the help.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what the ticket says, the deadlines and the court payment options, in plain language.' },
      { icon: 'clock', title: 'Time to decide', body: 'The court gives 90 days for civil infractions. Come in early so you do not reach the limit.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your ticket or your license. We tell you how to get here.' },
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
          { text: 'We check whether you have open tickets with your license or ID' },
          { text: 'We check tickets from the courts of Las Vegas, Henderson, North Las Vegas and other states' },
          { text: 'We tell you how much you owe and which court each ticket belongs to' },
          { text: 'We explain the payment options the court gives' },
          { text: 'We help you make the payment to the court' },
          { text: 'We help you print your payment receipt', href: '/en/other/copies-printing-fax', description: 'Right at our office.' },
        ],
      },
      {
        id: 'cortes',
        nav: 'How the courts work',
        title: 'What to know about the courts',
        intro: 'According to the Las Vegas courts:',
        items: [
          { text: 'A different court handles your ticket depending on where you got it: Las Vegas Justice Court, Las Vegas Municipal Court (inside the city of Las Vegas), North Las Vegas Justice Court or another. The ticket says which' },
          { text: 'A new ticket can take a while to show up in the system: Municipal Court says about 14 business days, and longer if the Nevada Highway Patrol issued it' },
          { text: 'For civil infractions you have 90 days to pay or ask for a hearing. With no payment or hearing there can be collections and a license suspension' },
          { text: 'Paying means accepting the ticket: at Municipal Court the online payment comes with a plea of guilty or nolo contendere, and at North Las Vegas Justice Court, paying online means giving up the right to contest it' },
          { text: 'Tickets that require you to appear in court cannot be resolved online' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your license or ID' },
          { text: 'The ticket, if you have it: bring the sheet the officer gave you' },
          { text: 'A credit or debit card in your name, if you are going to pay' },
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
          { text: 'We do not argue your ticket before the judge or represent you in court. If you want to contest it, talk to an attorney first.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served. Bring your license or ID and the ticket, if you have it.' },
      { title: 'We check your tickets', body: 'We look for open tickets and which court each one belongs to.' },
      { title: 'You see what you owe and where', body: 'We explain the amount, the deadlines and the payment options the court gives.' },
      { title: 'You pay the court with our help', body: 'The payment goes to the court. We charge for the help, not for the ticket.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Copies, printing and fax', body: 'Print your ticket or your payment receipt right at the office.', href: '/en/other/copies-printing-fax', image: { src: IMGS.copias, alt: ALT.copias.en } },
      { title: 'Unemployment application', body: 'Applying at the DETR is free. We help you prepare it.', href: '/en/other/unemployment', image: { src: IMGS.desempleo, alt: ALT.desempleo.en } },
      { title: 'Job applications', body: 'We help you complete employment applications, in plain language.', href: '/en/other/job-applications', image: { src: IMGS.empleo, alt: ALT.empleo.en } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    items: [
      { q: 'What is Rompetiket?', a: 'It is the name of our traffic ticket service: we check whether you have open tickets and how much you owe, and we help you pay them. We are not a court or a government agency.' },
      { q: 'How much does it cost?', a: 'The fine is paid to the court, and it is the amount the court shows. We charge for the help. We tell you the price at the office before we start.' },
      { q: 'Can you lower what I owe or cancel the ticket?', a: 'No. We check what you owe and help you pay it. If you want to contest the ticket, that is a process before the court and it is wise to talk to an attorney.' },
      { q: 'What happens if I do not pay my ticket?', a: 'According to the courts, for civil infractions you have 90 days to pay or ask for a hearing. After that the account can go to collections and your license can be suspended. To know the deadline for your ticket, check it with us.' },
      { q: 'How do I know if I have open tickets?', a: 'Bring your license or ID and we check with you. A new ticket can take a few days to show up in the court system.' },
      { q: 'Do you handle tickets from other cities or other states?', a: 'Yes. We check tickets from Las Vegas, Henderson, North Las Vegas and other states. You always make the payment yourself, to the court that issued the ticket.' },
      { q: 'Do I need an appointment to see you?', a: 'No. We see you first come, first served. If it is urgent, call us before you come.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
