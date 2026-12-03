import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/banners/datamultiservices-ayuda-itin-ein-las-vegas-4d.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgItin from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-negocio.webp';
import imgPersonales from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';

const es: ServicePageContent = {
  title: "ITIN y EIN en Español | Las Vegas",
  description:
    "Solicita o renueva tu ITIN Number y obtén el EIN de tu negocio en español, en Las Vegas. Te decimos qué necesitas, qué formulario usar y qué esperar.",
  breadcrumbLabel: "ITIN y EIN en Español en Las Vegas",
  service: { name: 'ITIN y EIN', serviceType: 'ITIN and EIN application assistance' },
  hero: {
    eyebrow: 'ITIN y EIN',
    heading: 'ITIN y EIN en Español',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: "Hombre con camisa azul de trabajo llenando un formulario sobre la caja de su camioneta, frente a unas casas de un barrio de Las Vegas" },
    imagePosition: "object-[38%_50%]",
    paragraphs: [
      'Para declarar impuestos o abrir un negocio en Estados Unidos necesitas un número de identificación fiscal. Si no puedes tener Social Security, el IRS te da un ITIN. Si tienes un negocio, necesitas un EIN. Son dos números distintos para dos cosas distintas, y muchas personas los confunden.',
      'Te explicamos cuál necesitas y te ayudamos a pedirlo o renovarlo, en español: qué formulario usar, qué documentos reunir y qué esperar del IRS.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "ITIN o EIN",
    intro: 'Un error en la solicitud puede retrasar tu número por meses. Revisamos tu caso contigo antes de enviar nada.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada formulario y cada documento, sin tecnicismos.' },
      { icon: 'idcard', title: 'Te ayudamos con el ITIN', body: 'Te ayudamos a completar el W-7 y a reunir tus documentos, junto con tu declaración de impuestos.' },
      { icon: 'support', title: 'Te ayudamos con el EIN', body: 'Preparamos tu solicitud de EIN con los datos de tu negocio, con o sin Social Security.' },
      { icon: 'clock', title: 'Te decimos qué esperar', body: 'Te contamos cuánto suele tardar cada trámite, sin prometer plazos que decide el IRS.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven sin cita y te atendemos por orden de llegada, también en la tarde y los sábados.' },
    ],
  },
  includes: {
    eyebrow: "Antes de venir",
    heading: "Todo lo que incluye",
    headingAccent: "este servicio",
    groups: [
      {
        id: 'servicios', nav: 'Servicios de ITIN y EIN', title: 'Servicios de ITIN y EIN',
        intro: 'Elige lo que necesitas. Si no estás seguro de cuál te toca, te lo explicamos en la oficina.',
        items: [
          { text: 'Solicitar tu ITIN Number', href: '/itin-ein/solicitar-itin', description: 'Si no tienes Social Security y necesitas declarar impuestos, te ayudamos a completar el Formulario W-7 y a reunir tus documentos.' },
          { text: 'Renovar tu ITIN Number', href: '/itin-ein/renovar-itin', description: 'Si tu ITIN venció o va a vencer, te ayudamos a renovarlo para que no se retrasen tus reembolsos.' },
          { text: 'Solicitar un EIN para tu negocio', href: '/itin-ein/solicitar-ein', description: 'Si tienes o vas a abrir un negocio, te ayudamos a preparar tu solicitud del Formulario SS-4, con o sin Social Security.' },
        ],
      },
      {
        id: 'diferencia', nav: 'ITIN o EIN', title: 'ITIN y EIN: cuál es cuál',
        items: [
          { text: 'ITIN: es un número de 9 dígitos que el IRS da a personas que deben declarar impuestos pero no pueden tener Social Security. Empieza con 9 y sirve solo para impuestos' },
          { text: 'El ITIN no da permiso de trabajo, no cambia tu estatus migratorio ni da derecho a beneficios del Seguro Social' },
          { text: 'EIN: es el número de identificación de un negocio, como el Social Security de una persona. Sirve para abrir una cuenta bancaria del negocio, contratar empleados y declarar impuestos de negocio' },
          { text: 'Puedes necesitar los dos: un ITIN para tus impuestos personales y un EIN para tu negocio o LLC' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué traer a tu primera visita',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Para el ITIN: pasaporte vigente, o una combinación de otros documentos de identidad con foto que el IRS acepta' },
          { text: 'Para el ITIN: los documentos de tus dependientes o de tu cónyuge, si también necesitan uno' },
          { text: 'Para el EIN: nombre legal y dirección del negocio, tipo de negocio (Sole Proprietor, LLC u otro) y fecha en que empezó' },
          { text: 'Para el EIN de una LLC: los documentos de registro de la LLC' },
          { text: 'Social Security o ITIN del dueño, si ya lo tiene, y una identificación oficial' },
        ],
      },
      {
        id: 'quien', nav: 'Quién puede usar este servicio', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que trabajan en Estados Unidos y deben declarar impuestos pero no tienen Social Security' },
          { text: 'Quienes tienen un ITIN vencido o que va a vencer' },
          { text: 'Dueños de negocios, con o sin ITIN o Social Security' },
          { text: 'Quienes abren una LLC y necesitan su EIN' },
          { text: 'Familias que necesitan un ITIN para su cónyuge o sus hijos' },
        ],
      },
      {
        id: 'no-hacemos', nav: 'Lo que no hacemos', title: 'Lo que no hacemos', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'Ante el IRS te acompañamos solo en auditorías de declaraciones que preparamos nosotros.' },
          { text: 'No te representamos en cobranza: deudas, planes de pago ni Offer in Compromise.' },
          { text: 'No te representamos en apelaciones ante el IRS.' },
          { text: 'El ITIN no es un trámite de inmigración: no te da estatus ni permiso de trabajo, y no tramitamos Social Security.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven a la oficina', body: 'Sin cita: te atendemos por orden de llegada, también en la tarde y los sábados.' },
      { title: 'Te decimos qué número necesitas', body: 'ITIN, renovación de ITIN o EIN: te explicamos qué formulario usar y qué documentos reunir.' },
      { title: 'Preparamos tu solicitud contigo', body: 'Completamos el formulario y revisamos tus documentos contigo antes de que se envíe al IRS.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Nuestros servicios de ITIN y EIN",
    heading: "Todo lo que necesitas,",
    headingAccent: "en un solo lugar",
    cards: [
      { title: 'Solicitar tu ITIN Number', body: 'Si no tienes Social Security y necesitas declarar, empieza aquí.', href: '/itin-ein/solicitar-itin', image: { src: imgItin, alt: 'Persona llenando un formulario de solicitud junto a un pasaporte azul, unas llaves y una mochila vino' } },
      { title: 'Renovar tu ITIN Number', body: 'Si tu ITIN venció, te ayudamos a renovarlo para que no se retrasen tus reembolsos.', href: '/itin-ein/renovar-itin', image: { src: imgPersonales, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' } },
      { title: 'Solicitar un EIN para tu negocio', body: 'Te ayudamos a preparar tu solicitud del Formulario SS-4.', href: '/itin-ein/solicitar-ein', image: { src: imgNegocio, alt: 'Cliente pagando con tarjeta en el mostrador de una tienda pequeña' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuál es la diferencia entre un ITIN y un EIN?', a: 'El ITIN es el número de impuestos de una persona que no puede tener Social Security. El EIN es el número de identificación de un negocio. Se piden con formularios distintos (el W-7 y el SS-4) y sirven para cosas distintas.' },
      { q: '¿El ITIN me da permiso de trabajo o cambia mi estatus migratorio?', a: 'No. El ITIN sirve solo para declarar impuestos. No da permiso de trabajo, no cambia tu estatus migratorio y no da derecho a beneficios del Seguro Social.' },
      { q: '¿Puedo declarar impuestos con un ITIN?', a: 'Sí. Trabajamos regularmente con personas que declaran con ITIN Number. Si todavía no tienes uno, el ITIN se solicita junto con tu primera declaración.' },
      { q: '¿Necesito un EIN si trabajo por mi cuenta?', a: 'No siempre. Si eres Sole Proprietor y no tienes empleados, puedes usar tu Social Security o tu ITIN. Pero un EIN te sirve para abrir una cuenta bancaria del negocio, contratar empleados o no dar tu número personal a tus clientes.' },
      { q: '¿Cuánto cuesta?', a: 'El IRS no cobra por dar un ITIN ni un EIN. Nuestro servicio tiene un precio fijo según tu situación, y te lo decimos antes de empezar.' },
    ],
  },
};


const en: ServicePageContent = {
  title: "ITIN and EIN Help in Las Vegas",
  description:
    "Apply for or renew your ITIN and get an EIN for your business in Las Vegas, in English or Spanish. We tell you what you need and which form to use.",
  breadcrumbLabel: "ITIN and EIN Help in Las Vegas",
  service: { name: 'ITIN and EIN', serviceType: 'ITIN and EIN application assistance' },
  hero: {
    eyebrow: 'ITIN and EIN',
    heading: 'ITIN and EIN Help',
    headingAccent: 'in Las Vegas',
    image: { src: heroImg, alt: "Man in a blue work shirt filling out a form on the tailgate of his truck, in front of houses in a Las Vegas neighborhood" },
    imagePosition: "object-[38%_50%]",
    paragraphs: [
      'To file taxes or open a business in the United States you need a tax identification number. If you cannot get a Social Security number, the IRS gives you an ITIN. If you have a business, you need an EIN. They are two different numbers for two different things, and many people mix them up.',
      'We explain which one you need and help you apply for it or renew it, in English or Spanish: which form to use, which documents to gather and what to expect from the IRS.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "ITIN or EIN",
    intro: 'A mistake on the application can delay your number for months. We review your case with you before sending anything.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'price', title: 'Clear price before we start', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain every form and every document, without jargon.' },
      { icon: 'idcard', title: 'We help you with the ITIN', body: 'We help you complete Form W-7 and gather your documents, along with your tax return.' },
      { icon: 'support', title: 'We help you with the EIN', body: 'We prepare your EIN application with your business information, with or without a Social Security number.' },
      { icon: 'clock', title: 'We tell you what to expect', body: 'We tell you how long each process usually takes, without promising timelines that the IRS decides.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Walk-ins welcome, first come, first served, including evenings and Saturdays.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "in this service",
    groups: [
      {
        id: 'servicios', nav: 'ITIN and EIN services', title: 'ITIN and EIN services',
        intro: "Choose what you need. If you're not sure which one applies to you, we explain it at the office.",
        items: [
          { text: 'Apply for your ITIN number', href: '/en/itin-ein/itin-application', description: "If you don't have a Social Security number and need to file taxes, we help you complete Form W-7 and gather your documents." },
          { text: 'Renew your ITIN number', href: '/en/itin-ein/itin-renewal', description: 'If your ITIN has expired or is about to, we help you renew it so your refunds are not delayed.' },
          { text: 'Apply for an EIN for your business', href: '/en/itin-ein/ein-application', description: 'If you have or are about to open a business, we help you prepare your Form SS-4 application, with or without a Social Security number.' },
        ],
      },
      {
        id: 'diferencia', nav: 'ITIN or EIN', title: 'ITIN and EIN: which is which',
        items: [
          { text: 'ITIN: a 9-digit number the IRS gives to people who must file taxes but cannot get a Social Security number. It starts with 9 and is used only for taxes' },
          { text: 'An ITIN does not give work authorization, does not change your immigration status and does not entitle you to Social Security benefits' },
          { text: 'EIN: the identification number of a business, like a Social Security number for a person. It is used to open a business bank account, hire employees and file business taxes' },
          { text: 'You may need both: an ITIN for your personal taxes and an EIN for your business or LLC' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'What to bring to your first visit',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'For the ITIN: a valid passport, or a combination of other photo ID documents that the IRS accepts' },
          { text: 'For the ITIN: the documents of your dependents or your spouse, if they also need one' },
          { text: 'For the EIN: legal name and address of the business, type of business (Sole Proprietor, LLC or other) and the date it started' },
          { text: 'For the EIN of an LLC: the LLC registration documents' },
          { text: "The owner's Social Security number or ITIN, if they already have one, and an official ID" },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who work in the United States and must file taxes but do not have a Social Security number' },
          { text: 'People with an expired ITIN or one that is about to expire' },
          { text: 'Business owners, with or without an ITIN or Social Security number' },
          { text: 'People opening an LLC who need their EIN' },
          { text: 'Families who need an ITIN for their spouse or children' },
        ],
      },
      {
        id: 'no-hacemos', nav: "What we don't do", title: "What we don't do", tone: 'exclude',
        intro: 'We prefer that you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'With the IRS, we only assist you in audits of returns we prepared.' },
          { text: 'We do not represent you in collections: tax debts, payment plans or Offer in Compromise.' },
          { text: 'We do not represent you in IRS appeals.' },
          { text: 'An ITIN is not an immigration process: it does not give you status or work authorization, and we do not handle Social Security.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come to the office', body: 'No appointment needed: walk-ins welcome, first come, first served, including evenings and Saturdays.' },
      { title: 'We tell you which number you need', body: 'ITIN, ITIN renewal or EIN: we explain which form to use and which documents to gather.' },
      { title: 'We prepare your application with you', body: 'We complete the form and review your documents with you before anything is sent to the IRS.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Our ITIN and EIN services",
    heading: "Everything you need,",
    headingAccent: "in one place",
    cards: [
      { title: 'Apply for your ITIN number', body: "If you don't have a Social Security number and need to file, start here.", href: '/en/itin-ein/itin-application', image: { src: imgItin, alt: 'Person filling out an application form next to a blue passport, a set of keys and a wine-colored backpack' } },
      { title: 'Renew your ITIN number', body: 'If your ITIN has expired, we help you renew it so your refunds are not delayed.', href: '/en/itin-ein/itin-renewal', image: { src: imgPersonales, alt: 'Tax forms, calculator and a wine-colored folder on a wooden desk' } },
      { title: 'Apply for an EIN for your business', body: 'We help you prepare your Form SS-4 application.', href: '/en/itin-ein/ein-application', image: { src: imgNegocio, alt: 'Customer paying by card at the counter of a small shop' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: "What's the difference between an ITIN and an EIN?", a: "An ITIN is the tax number of a person who cannot get a Social Security number. An EIN is the identification number of a business. They are requested with different forms (Form W-7 and Form SS-4) and are used for different things." },
      { q: 'Does an ITIN give me work authorization or change my immigration status?', a: 'No. An ITIN is used only to file taxes. It does not give work authorization, does not change your immigration status and does not entitle you to Social Security benefits.' },
      { q: 'Can I file taxes with an ITIN?', a: 'Yes. We regularly work with people who file with an ITIN number. If you do not have one yet, the ITIN is requested along with your first tax return.' },
      { q: 'Do I need an EIN if I am self-employed?', a: 'Not always. If you are a Sole Proprietor with no employees, you can use your Social Security number or your ITIN. But an EIN lets you open a business bank account, hire employees or avoid giving your personal number to your clients.' },
      { q: 'How much does it cost?', a: 'The IRS does not charge for an ITIN or an EIN. Our service has a fixed price based on your situation, and we tell you before we start.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
