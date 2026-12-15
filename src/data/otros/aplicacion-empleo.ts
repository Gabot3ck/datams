import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { IMGS, ALT, NO_CUBRE_OTROS, NO_CUBRE_OTROS_EN } from './shared';

const es: ServicePageContent = {
  title: 'Ayuda para Aplicar a Empleos en Las Vegas',
  description: 'Te ayudamos a llenar aplicaciones de empleo en inglés, en línea o en papel, con tus datos y en español. No prometemos que te contraten.',
  breadcrumbLabel: 'Ayuda para Aplicar a Empleos en Las Vegas',
  service: { name: 'Ayuda para aplicar a empleos', serviceType: 'Job application form help' },
  hero: {
    eyebrow: 'Otros Servicios',
    heading: 'Ayuda para Aplicar a Empleos',
    headingAccent: 'en Las Vegas',
    image: { src: IMGS.empleo, alt: ALT.empleo.es },
    paragraphs: [
      'Muchas aplicaciones de empleo son en línea y en inglés, con campos que no siempre se entienden. Te ayudamos a completarlas con tus datos, en español, para que la solicitud llegue bien presentada.',
      'No somos una agencia de empleo ni te conseguimos el trabajo. Tú decides a qué puestos aplicar y qué información compartir. Te atendemos por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué llenar tu aplicación con',
    headingAccent: 'nosotros',
    intro: 'Un campo mal llenado o una fecha que no coincide puede dejar tu solicitud fuera. Lo revisamos contigo antes de enviarla.',
    image: { src: IMGS.asesora, alt: ALT.asesora.es },
    items: [
      { icon: 'language', title: 'Te explicamos cada campo', body: 'Las aplicaciones están en inglés. Te decimos qué pide cada campo, en español.' },
      { icon: 'support', title: 'Revisamos tu historial', body: 'Repasamos contigo fechas y datos de tus empleos anteriores, para que todo coincida.' },
      { icon: 'idcard', title: 'Tú decides qué compartes', body: 'Llenamos con la información que tú nos das. Tú decides qué datos personales dar y tú envías.' },
      { icon: 'clock', title: 'En línea o en papel', body: 'Te ayudamos con la aplicación en el portal del empleador o con la hoja que te dieron.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus datos a la mano. Te decimos cómo llegar.' },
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
          { text: 'Te explicamos qué pide la aplicación del puesto que te interesa' },
          { text: 'Llenamos la aplicación con tus datos, en línea o en papel' },
          { text: 'Te ayudamos a crear tu cuenta en portales de empleo y en el del empleador' },
          { text: 'Armamos contigo tu currículum, con tus datos y tu experiencia' },
          { text: 'Te ayudamos a prepararte para la entrevista: qué suelen preguntar y qué llevar' },
          { text: 'Revisamos que las fechas, nombres y datos de contacto de tus empleos coincidan' },
          { text: 'Tú revisas todo y envías tu aplicación' },
          { text: 'Si necesitas imprimir o copiar algo, lo haces aquí', href: '/otros/copias-impresiones-fax', description: 'Directo en nuestra oficina.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación' },
          { text: 'Una lista de tus empleos anteriores, con nombres, direcciones y fechas' },
          { text: 'Nombres y teléfonos de tus referencias, si la aplicación los pide' },
          { text: 'Un correo electrónico y un teléfono propios' },
          { text: 'Tu currículum, si ya tienes uno' },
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
          { text: 'No prometemos que te contraten ni que te llamen a una entrevista.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada. Trae tu identificación y los datos de tus empleos anteriores.' },
      { title: 'Dinos a qué puesto aplicas', body: 'Revisamos qué pide la aplicación y qué datos necesitas tener a la mano.' },
      { title: 'Completamos la aplicación contigo', body: 'Llenamos los campos con tus datos. Tú revisas cada respuesta.' },
      { title: 'Revisas y envías tu aplicación', body: 'Tú envías o entregas la solicitud. Te explicamos qué sigue según el empleador.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Aplicación de desempleo', body: 'Presentar la solicitud en el DETR es gratis. Te ayudamos a prepararla.', href: '/otros/desempleo', image: { src: IMGS.desempleo, alt: ALT.desempleo.es } },
      { title: 'Copias, impresiones y fax', body: 'Imprime tu currículum o tus documentos directo en la oficina.', href: '/otros/copias-impresiones-fax', image: { src: IMGS.copias, alt: ALT.copias.es } },
      { title: 'Rompetiket: tickets de tránsito', body: 'Revisamos si tienes tickets pendientes y te ayudamos a pagarlos.', href: '/otros/tickets-transito', image: { src: IMGS.tickets, alt: ALT.tickets.es } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    items: [
      { q: '¿Me consiguen trabajo?', a: 'No. No somos una agencia de empleo. Te ayudamos a llenar las aplicaciones con tus datos. Tú decides a qué puestos aplicar y el empleador decide a quién contrata.' },
      { q: '¿Cuánto cuesta?', a: 'Depende de la aplicación. Te decimos el precio en la oficina antes de empezar.' },
      { q: '¿Pueden aplicar por mí sin que yo esté?', a: 'No. Llenamos la aplicación contigo en la oficina, para que tú revises cada respuesta y decidas qué información compartes.' },
      { q: '¿Necesito saber inglés?', a: 'No. Te explicamos cada campo en español. Te atendemos en español y en inglés.' },
      { q: '¿Hacen mi currículum?', a: 'Sí. Armamos contigo tu currículum, con tus datos y tu experiencia. Si ya tienes uno, tráelo y lo usamos.' },
      { q: '¿Necesito cita para venir con ustedes?', a: 'No. Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Job Application Help in Las Vegas',
  description: 'We help you fill out job applications in English, online or on paper, with your information. We do not promise that you will be hired.',
  breadcrumbLabel: 'Job Application Help in Las Vegas',
  service: { name: 'Job application help', serviceType: 'Job application form help' },
  hero: {
    eyebrow: 'Other Services',
    heading: 'Job Application Help',
    headingAccent: 'in Las Vegas',
    image: { src: IMGS.empleo, alt: ALT.empleo.en },
    paragraphs: [
      'Many job applications are online, with fields that are not always clear. We help you complete them with your information, in plain language, so the application arrives well presented.',
      'We are not an employment agency and we do not get you the job. You decide which positions to apply for and what information to share. Our office is first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why fill out your application with',
    headingAccent: 'us',
    intro: 'A field filled out wrong or a date that does not match can knock out your application. We go over it with you before you send it.',
    image: { src: IMGS.asesora, alt: ALT.asesora.en },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what each field asks for, in plain language.' },
      { icon: 'support', title: 'We review your history', body: 'We go over dates and details of your past jobs with you, so everything matches.' },
      { icon: 'idcard', title: 'You decide what you share', body: 'We fill it out with the information you give us. You decide which personal data to provide, and you send it.' },
      { icon: 'clock', title: 'Online or on paper', body: 'We help with the application on the employer portal or with the sheet they gave you.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your details at hand. We tell you how to get here.' },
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
          { text: 'We explain what the application for the job you want asks for' },
          { text: 'We fill out the application with your information, online or on paper' },
          { text: 'We help you create your account on job portals and on the employer portal' },
          { text: 'We build your resume with you, with your information and your experience' },
          { text: 'We help you get ready for the interview: what they usually ask and what to bring' },
          { text: 'We check that the dates, names and contact details of your jobs match' },
          { text: 'You review everything and send your application' },
          { text: 'If you need to print or copy something, you can do it here', href: '/en/other/copies-printing-fax', description: 'Right at our office.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your ID' },
          { text: 'A list of your past jobs, with names, addresses and dates' },
          { text: 'Names and phone numbers of your references, if the application asks for them' },
          { text: 'Your own email and phone number' },
          { text: 'Your resume, if you already have one' },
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
          { text: 'We do not promise that you will be hired or called for an interview.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served. Bring your ID and the details of your past jobs.' },
      { title: 'Tell us which job you want', body: 'We go over what the application asks for and which details you need at hand.' },
      { title: 'We complete the application with you', body: 'We fill in the fields with your information. You review every answer.' },
      { title: 'You review and send it', body: 'You send or hand in the application. We explain what comes next with the employer.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Unemployment application', body: 'Applying at the DETR is free. We help you prepare it.', href: '/en/other/unemployment', image: { src: IMGS.desempleo, alt: ALT.desempleo.en } },
      { title: 'Copies, printing and fax', body: 'Print your resume or your documents right at the office.', href: '/en/other/copies-printing-fax', image: { src: IMGS.copias, alt: ALT.copias.en } },
      { title: 'Rompetiket: traffic tickets', body: 'We check whether you have open tickets and help you pay them.', href: '/en/other/traffic-tickets', image: { src: IMGS.tickets, alt: ALT.tickets.en } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    items: [
      { q: 'Can you get me a job?', a: 'No. We are not an employment agency. We help you fill out applications with your information. You decide which jobs to apply for, and the employer decides who to hire.' },
      { q: 'How much does it cost?', a: 'It depends on the application. We tell you the price at the office before we start.' },
      { q: 'Can you apply for me without me there?', a: 'No. We fill out the application with you in the office, so you review every answer and decide what information you share.' },
      { q: 'Do I need to know English?', a: 'No. We explain each field in plain language. We serve you in English and Spanish.' },
      { q: 'Do you make my resume?', a: 'Yes. We build your resume with you, with your information and your experience. If you already have one, bring it and we use it.' },
      { q: 'Do I need an appointment to see you?', a: 'No. We see you first come, first served. If it is urgent, call us before you come.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
