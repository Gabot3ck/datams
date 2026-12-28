import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { IMGS, ALT, NO_CUBRE_OTROS, NO_CUBRE_OTROS_EN } from './shared';

const es: ServicePageContent = {
  title: 'Aplicación de Desempleo en Las Vegas',
  description: 'Presentar tu solicitud de desempleo en el DETR es gratis. Te ayudamos a prepararla y a llenarla con tus datos, en español. No decidimos si calificas.',
  breadcrumbLabel: 'Aplicación de Desempleo en Las Vegas',
  service: { name: 'Ayuda con la solicitud de desempleo', serviceType: 'Unemployment application form help' },
  hero: {
    eyebrow: 'Otros Servicios',
    heading: 'Aplicación de Desempleo',
    headingAccent: 'en Las Vegas',
    image: { src: IMGS.desempleo, alt: ALT.desempleo.es },
    notice: 'Presentar la solicitud de desempleo en el DETR es gratis. Nosotros cobramos por ayudarte a prepararla y llenarla, no por la solicitud.',
    paragraphs: [
      'Si perdiste tu trabajo, puedes pedir los beneficios de desempleo de Nevada al DETR, el Department of Employment, Training and Rehabilitation. La solicitud se presenta en línea o por teléfono, y hay atención en español. Te ayudamos a reunir tus datos y a llenarla con calma.',
      'No somos el DETR ni decidimos si calificas o cuánto recibirás: eso lo decide el DETR. Tú das la información, revisas cada respuesta y presentas tu solicitud.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué preparar tu solicitud con',
    headingAccent: 'nosotros',
    intro: 'Un dato que falta o un empleador mal escrito puede retrasar tu solicitud. Lo revisamos contigo antes de enviarla.',
    image: { src: IMGS.asesora, alt: ALT.asesora.es },
    items: [
      { icon: 'price', title: 'La solicitud en el DETR es gratis', body: 'El DETR avisa que nunca tienes que pagar para presentar. Nosotros cobramos por la ayuda, no por la solicitud.' },
      { icon: 'support', title: 'Te acompañamos paso a paso', body: 'Llenamos la solicitud contigo, con tus datos, y te explicamos cada pantalla.' },
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué pide el DETR y qué significa cada pregunta, sin tecnicismos.' },
      { icon: 'clock', title: 'Datos listos antes de empezar', body: 'Armamos contigo la lista de tus empleos de los últimos 18 meses para que no se corte el proceso.' },
      { icon: 'idcard', title: 'Tú das la información', body: 'No inventamos ni completamos datos por ti. Tú revisas y presentas.' },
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
          { text: 'Reunimos contigo la lista de tus empleadores de los últimos 18 meses' },
          { text: 'Creamos contigo tu cuenta del DETR, a tu nombre, con tu correo y una contraseña que eliges y guardas tú. No guardamos tus claves' },
          { text: 'Llenas la solicitud en el sitio del DETR con nuestra ayuda, y la presentas tú' },
          { text: 'Te ayudamos a guardar tu número de confirmación' },
          { text: 'Te ayudamos con la certificación semanal: te explicamos cada pregunta y la respondes tú' },
          { text: 'Si te niegan el beneficio, te ayudamos a llenar el formulario de apelación. No te representamos en la audiencia' },
          { text: 'Si necesitas imprimir tu confirmación, lo haces aquí', href: '/otros/copias-impresiones-fax', description: 'Directo en nuestra oficina.' },
        ],
      },
      {
        id: 'detr',
        nav: 'Cómo funciona',
        title: 'Cómo funciona según el DETR',
        intro: 'Según el DETR de Nevada:',
        items: [
          { text: 'Presentar el reclamo es gratis: nunca tienes que pagar para presentarlo' },
          { text: 'Se presenta en línea o por teléfono. Para el sur de Nevada, el Telephone Claim Center es el (702) 486-0350' },
          { text: 'Hay atención en español en línea y por teléfono' },
          { text: 'Al terminar debes recibir un número de confirmación. Si no lo recibes, espera 24 horas antes de volver a intentar o llama al centro telefónico' },
          { text: 'Cada semana tienes que certificar en el portal para recibir el pago. Si no certificas, no te pagan' },
          { text: 'El DETR te avisa por tu cuenta en el portal o por correo. Cuidado con los sitios falsos que imitan al DETR y piden dinero' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación y los datos personales que pida el DETR' },
          { text: 'Los nombres, direcciones y fechas de tus empleos de los últimos 18 meses, con más detalle de los dos últimos' },
          { text: 'Un correo electrónico y un teléfono propios' },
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
          { text: 'No decidimos si calificas ni cuánto recibirás: lo decide el DETR.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada. Trae tu identificación y lo que tengas de tus empleos.' },
      { title: 'Reunimos tus datos', body: 'Armamos contigo la lista de tus empleadores de los últimos 18 meses y los datos que pide el DETR.' },
      { title: 'Creamos tu cuenta y llenas la solicitud con nosotros', body: 'La cuenta queda a tu nombre, con tu correo y una contraseña que eliges tú. Tú revisas cada respuesta y presentas la solicitud.' },
      { title: 'Guardas tu confirmación y certificas cada semana', body: 'Guardas tu número de confirmación y certificas cada semana en el portal para recibir tu pago.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Aplicaciones de empleo', body: 'Te ayudamos a completar solicitudes de trabajo, en español.', href: '/otros/aplicacion-empleo', image: { src: IMGS.empleo, alt: ALT.empleo.es } },
      { title: 'Duplicado de actas americanas', body: 'La copia certificada de un acta de Nevada la emite el gobierno. Te ayudamos con la solicitud.', href: '/otros/duplicado-actas', image: { src: IMGS.actas, alt: ALT.actas.es } },
      { title: 'Copias, impresiones y fax', body: 'Imprime tu confirmación o tus documentos directo en la oficina.', href: '/otros/copias-impresiones-fax', image: { src: IMGS.copias, alt: ALT.copias.es } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    items: [
      { q: '¿Cuesta algo presentar la solicitud de desempleo?', a: 'No. Presentar la solicitud en el DETR es gratis. Nosotros cobramos por ayudarte a prepararla y llenarla, no por la solicitud.' },
      { q: '¿Voy a calificar para el desempleo?', a: 'No lo decidimos nosotros. Lo decide el DETR con la información de tu solicitud. Nosotros te ayudamos a presentarla completa y sin errores.' },
      { q: '¿Cuánto me van a pagar y cuándo?', a: 'Lo determina el DETR. No prometemos un monto ni una fecha. Si el DETR aprueba tu solicitud, cada semana debes certificar en el portal para recibir tu pago.' },
      { q: '¿Puedo presentarla en español?', a: 'Sí. El DETR ofrece atención en español en línea y por teléfono. Te ayudamos a llenarla y te explicamos cada pregunta.' },
      { q: '¿Qué hago si no recibí el número de confirmación?', a: 'El DETR indica esperar 24 horas antes de volver a intentar en línea, o llamar al Telephone Claim Center. Si estás en la oficina, lo revisamos contigo.' },
      { q: '¿Les tengo que dar mi contraseña?', a: 'No. La cuenta es tuya y la contraseña la eliges y la guardas tú. No guardamos tus claves.' },
      { q: '¿Me ayudan si me niegan el desempleo?', a: 'Sí. Te ayudamos a llenar el formulario de apelación con tus datos. No te representamos en la audiencia: si tienes dudas legales, habla con un abogado.' },
      { q: '¿Cómo evito los sitios falsos?', a: 'El DETR avisa que nunca tienes que pagar para presentar la solicitud. Si un sitio te pide dinero por presentarla, no es el DETR.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Unemployment Application Help in Las Vegas',
  description: 'Applying for unemployment at the DETR is free. We help you prepare it and fill it out with your information. We do not decide if you qualify.',
  breadcrumbLabel: 'Unemployment Application Help in Las Vegas',
  service: { name: 'Unemployment application help', serviceType: 'Unemployment application form help' },
  hero: {
    eyebrow: 'Other Services',
    heading: 'Unemployment Application Help',
    headingAccent: 'in Las Vegas',
    image: { src: IMGS.desempleo, alt: ALT.desempleo.en },
    notice: 'Applying for unemployment at the DETR is free. We charge for helping you prepare and fill it out, not for the application.',
    paragraphs: [
      'If you lost your job, you can ask the Nevada DETR, the Department of Employment, Training and Rehabilitation, for unemployment benefits. You apply online or by phone, and there is help in Spanish. We help you gather your information and fill it out calmly.',
      'We are not the DETR and we do not decide whether you qualify or how much you get: the DETR decides. You give the information, review every answer and file your application.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why prepare your application with',
    headingAccent: 'us',
    intro: 'A missing detail or a misspelled employer can delay your application. We go over it with you before you send it.',
    image: { src: IMGS.asesora, alt: ALT.asesora.en },
    items: [
      { icon: 'price', title: 'Applying at the DETR is free', body: 'The DETR says you never have to pay to file. We charge for the help, not for the application.' },
      { icon: 'support', title: 'We guide you step by step', body: 'We fill out the application with you, using your information, and explain each screen.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what the DETR asks for and what each question means, in plain language.' },
      { icon: 'clock', title: 'Details ready before you start', body: 'We build the list of your jobs from the last 18 months with you so the process does not stall.' },
      { icon: 'idcard', title: 'You give the information', body: 'We do not make up or fill in details for you. You review and file.' },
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
          { text: 'We build with you the list of your employers from the last 18 months' },
          { text: 'We create your DETR account with you, in your name, with your email and a password you choose and keep. We do not keep your passwords' },
          { text: 'You fill out the application on the DETR site with our help, and you file it' },
          { text: 'We help you save your confirmation number' },
          { text: 'We help you certify every week: we explain each question and you answer it' },
          { text: 'If your claim is denied, we help you fill out the appeal form. We do not represent you at the hearing' },
          { text: 'If you need to print your confirmation, you can do it here', href: '/en/other/copies-printing-fax', description: 'Right at our office.' },
        ],
      },
      {
        id: 'detr',
        nav: 'How it works',
        title: 'How it works according to the DETR',
        intro: 'According to the Nevada DETR:',
        items: [
          { text: 'Filing a claim is free: you never have to pay to file it' },
          { text: 'You file online or by phone. For Southern Nevada, the Telephone Claim Center is (702) 486-0350' },
          { text: 'There is help in Spanish online and by phone' },
          { text: 'When you finish you must receive a confirmation number. If you do not, wait 24 hours before trying again or call the telephone center' },
          { text: 'Every week you must certify in the portal to get paid. If you do not certify, you are not paid' },
          { text: 'The DETR contacts you through your portal account or by mail. Watch out for fake sites that imitate the DETR and ask for money' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your ID and the personal details the DETR asks for' },
          { text: 'The names, addresses and dates of your jobs from the last 18 months, with more detail on the last two' },
          { text: 'Your own email and phone number' },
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
          { text: 'We do not decide whether you qualify or how much you get: the DETR decides.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served. Bring your ID and whatever you have about your jobs.' },
      { title: 'We gather your details', body: 'We build with you the list of your employers from the last 18 months and the details the DETR asks for.' },
      { title: 'We create your account and you fill out the application with us', body: 'The account is in your name, with your email and a password you choose. You review every answer and file the application.' },
      { title: 'You save your confirmation and certify every week', body: 'You save your confirmation number and certify every week in the portal to get your payment.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Job applications', body: 'We help you complete employment applications, in plain language.', href: '/en/other/job-applications', image: { src: IMGS.empleo, alt: ALT.empleo.en } },
      { title: 'Birth, marriage and death certificates', body: 'Certified copies of Nevada certificates are issued by the government. We help with the request.', href: '/en/other/birth-certificate-copy', image: { src: IMGS.actas, alt: ALT.actas.en } },
      { title: 'Copies, printing and fax', body: 'Print your confirmation or your documents right at the office.', href: '/en/other/copies-printing-fax', image: { src: IMGS.copias, alt: ALT.copias.en } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    items: [
      { q: 'Does it cost anything to apply for unemployment?', a: 'No. Applying at the DETR is free. We charge for helping you prepare and fill it out, not for the application.' },
      { q: 'Will I qualify for unemployment?', a: 'We do not decide that. The DETR decides with the information in your application. We help you file it complete and without mistakes.' },
      { q: 'How much will I get and when?', a: 'The DETR determines it. We do not promise an amount or a date. If the DETR approves your application, you must certify every week in the portal to get paid.' },
      { q: 'Can I apply in Spanish?', a: 'Yes. The DETR offers help in Spanish online and by phone. We help you fill it out and explain each question.' },
      { q: 'What do I do if I did not get a confirmation number?', a: 'The DETR says to wait 24 hours before trying again online, or to call the Telephone Claim Center. If you are at the office, we check it with you.' },
      { q: 'Do I have to give you my password?', a: 'No. The account is yours and you choose and keep the password. We do not keep your passwords.' },
      { q: 'Do you help if my unemployment is denied?', a: 'Yes. We help you fill out the appeal form with your information. We do not represent you at the hearing: if you have legal questions, talk to an attorney.' },
      { q: 'How do I avoid fake sites?', a: 'The DETR says you never have to pay to file the application. If a site asks you for money to file it, it is not the DETR.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
