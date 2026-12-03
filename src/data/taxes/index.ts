import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/cta/contacta-datamultiservices.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgPersonales from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';
import imgIrs from '../../assets/images/megamenu/datamultiservices-ayuda-irs.webp';

const es: ServicePageContent = {
  title: "Taxes en Español en Las Vegas | Data's & Multiservices",
  description:
    "Hacemos tus taxes en español, con precio claro desde el inicio. Oficina física en Las Vegas, sin cita, por orden de llegada. También en la tarde y los sábados.",
  breadcrumbLabel: "Taxes en Español en Las Vegas",
  service: { name: 'Preparación de Taxes en Las Vegas', serviceType: 'Tax preparation' },
  hero: {
    eyebrow: "Preparación de impuestos",
    heading: "Taxes en Español",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: "Asesor de Data's & Multiservices atendiendo en la oficina de Las Vegas" },
    imagePosition: "object-[60%_30%]",
    paragraphs: [
      "Hacer tus taxes no debería sentirse como un riesgo. En Data's & Multiservices te ayudamos a declarar tus impuestos en español, de principio a fin, con un precio claro desde la primera consulta, sin letras chiquitas y sin que tengas que adivinar en inglés qué te están cobrando.",
      'Tenemos oficina física en Las Vegas y atendemos por orden de llegada, también en la tarde y los sábados, porque sabemos que tu horario no siempre es de 9 a 5.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué las familias de Las Vegas",
    headingAccent: "nos eligen",
    intro: "Sabemos que muchas personas han tenido una mala experiencia antes: alguien que se hizo pasar por experto, cobró de más o desapareció cuando hubo un problema con el IRS. Por eso trabajamos distinto.",
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices revisando una declaración con un cliente" },
    items: [
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos el precio antes de empezar, no "vamos viendo según avance".' },
      { icon: 'language', title: 'Revisamos contigo, en español', body: 'Revisamos tu declaración contigo, explicándote en español qué dice cada número, antes de enviarla.' },
      { icon: 'support', title: 'Seguimos contigo después', body: 'Si el IRS te escribe, si tu reembolso se retrasa, si necesitas una copia el próximo año, seguimos siendo tu punto de contacto.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'No somos solo una página web: ven sin cita y te atendemos por orden de llegada.' },
      { icon: 'afsp', title: 'Preparadores con AFSP', body: 'Preparadores que completaron el Annual Filing Season Program del IRS.' },
      { icon: 'idcard', title: 'Con Social Security o ITIN', body: 'Trabajamos regularmente con personas que declaran usando ITIN Number.' },
    ],
  },
  includes: {
    eyebrow: "Antes de venir",
    heading: "Todo lo que incluye",
    headingAccent: "tu declaración",
    groups: [
      {
        id: 'servicios', nav: 'Servicios de taxes', title: 'Servicios de taxes',
        intro: 'No importa si es tu primera vez declarando taxes en Estados Unidos o si ya tienes años haciéndolo.',
        items: [
          { text: 'Declaración de impuestos personales', href: '/taxes/declaracion-personal', description: 'Para individuos y familias, incluyendo declaración federal y estatal. Si trabajas con W-2, eres contratista 1099, o tienes ITIN en lugar de número de Social Security, aquí es donde empezamos.' },
          { text: 'Declaración de impuestos de negocio y LLC', href: '/taxes/declaracion-negocio', description: 'Si tienes tu propio negocio, eres Sole Proprietor o manejas una LLC, declaramos tus impuestos de negocio por separado, con la asesoría que evita que pagues de más.' },
          { text: 'Declaraciones en todos los estados', href: '/taxes/todos-los-estados', description: '¿Trabajaste en más de un estado este año? Lo manejamos sin que tengas que ir a dos lugares distintos.' },
          { text: 'Extensión de taxes', href: '/taxes/extension', description: 'Más tiempo para presentar tu declaración, no para pagar.' },
          { text: 'Enmiendas de impuestos', href: '/taxes/enmiendas', description: 'Si una declaración anterior (con nosotros o con otra persona) tuvo un error, la corregimos.' },
          { text: 'Seguimiento de tu reembolso', href: '/taxes/seguimiento-reembolso', description: 'Si ya declaraste y tu reembolso no ha llegado, te ayudamos a rastrearlo directamente con el IRS.' },
          { text: 'Formularios 1099-NEC', href: '/taxes/formularios-1099', description: 'Si trabajas por contrato o contratas a otros, preparamos y presentamos los formularios 1099 que el IRS exige.' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué documentos traer', title: 'Qué documentos traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Identificación oficial (tuya y de tu cónyuge si declaran juntos)' },
          { text: 'Social Security Number o ITIN Number (tuyo y de cada dependiente)' },
          { text: 'Formularios W-2 de cada trabajo, o 1099 si trabajaste por contrato' },
          { text: 'Declaración del año anterior (si la tienes)' },
          { text: 'Información de cuenta bancaria si quieres tu reembolso por depósito directo' },
        ],
      },
      {
        id: 'quien', nav: 'Quién puede declarar', title: 'Quién puede declarar con nosotros',
        items: [
          { text: 'Empleados con W-2, de uno o de varios trabajos' },
          { text: 'Contratistas independientes con 1099' },
          { text: 'Personas con ITIN en lugar de Social Security (y si no lo tienes, te ayudamos a solicitarlo)' },
          { text: 'Quienes trabajaron en más de un estado durante el año' },
          { text: 'Dueños de negocio: Sole Proprietor o LLC' },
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
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven a la oficina', body: 'Sin cita: te atendemos por orden de llegada.' },
      { title: 'Te damos el precio', body: 'Te decimos el precio antes de empezar, no "vamos viendo según avance".' },
      { title: 'Declaramos y seguimos contigo', body: 'Revisamos tu declaración contigo antes de enviarla, y si el IRS te escribe, seguimos siendo tu punto de contacto.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Nuestros servicios de taxes",
    heading: "Todo lo que necesitas,",
    headingAccent: "en un solo lugar",
    cards: [
      { title: 'Taxes personales', body: 'Para individuos y familias: W-2, contratistas 1099 o con ITIN.', href: '/taxes/declaracion-personal', image: { src: imgPersonales, alt: 'Escritorio con formularios de impuestos personales y calculadora' } },
      { title: 'Taxes de negocio', body: 'Sole Proprietor o LLC: declaramos tus impuestos de negocio por separado.', href: '/taxes/declaracion-negocio', image: { src: imgNegocio, alt: 'Documentos contables de un pequeño negocio sobre un escritorio' } },
      { title: 'Ayuda con el IRS', body: 'Te explicamos qué dice tu carta del IRS y qué hacer.', href: '/irs/', image: { src: imgIrs, alt: 'Carta del IRS sobre una mesa junto a una taza de café' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: 'Asesora respondiendo preguntas de un cliente en la oficina' },
    items: [
      { q: '¿Necesito cita o puedo llegar directo a la oficina?',
        a: 'No necesitas cita: atendemos por orden de llegada. Ven el día que te quede mejor. En temporada de taxes (enero a abril) te recomendamos llegar temprano, porque puede haber espera.' },
      { q: '¿Puedo declarar taxes si tengo ITIN en vez de número de Social Security?',
        a: 'Sí. Trabajamos regularmente con personas que declaran usando ITIN Number, y si todavía no tienes uno, también te ayudamos a solicitarlo.' },
      { q: '¿Cuánto cuesta hacer mis taxes?',
        a: 'El precio depende de tu situación (si tienes un solo empleo, varios, si eres contratista, si trabajaste en más de un estado). Te damos el precio exacto en tu primera consulta, antes de que decidas continuar.' },
      { q: '¿Qué pasa si ya hice mis taxes con otra persona y tuvieron un error?',
        a: 'Revisamos tu declaración anterior y, si encontramos un error, preparamos la enmienda correspondiente.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Tax Preparation in Las Vegas | Data's & Multiservices",
  description:
    "Bilingual tax preparation in Las Vegas with a clear price from the start. Walk in, first come, first served, including evenings and Saturdays.",
  breadcrumbLabel: "Tax Preparation in Las Vegas",
  service: { name: 'Tax Preparation in Las Vegas', serviceType: 'Tax preparation' },
  hero: {
    eyebrow: "Tax preparation",
    heading: "Tax Preparation",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: "Data's & Multiservices advisor helping a client at the Las Vegas office" },
    imagePosition: "object-[60%_30%]",
    paragraphs: [
      "Doing your taxes should not feel like a risk. At Data's & Multiservices we help you file your taxes from start to finish, in English or Spanish, with a clear price from your first visit, no fine print and no guessing what you are being charged.",
      "We have a physical office in Las Vegas and serve walk-ins first come, first served, including evenings and Saturdays, because we know your schedule is not always 9 to 5.",
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why Las Vegas families",
    headingAccent: "choose us",
    intro: "We know many people have had a bad experience before: someone who posed as an expert, overcharged, or disappeared when there was a problem with the IRS. That is why we work differently.",
    image: { src: featureImg, alt: "Data's & Multiservices advisor reviewing a tax return with a client" },
    items: [
      { icon: 'price', title: 'Clear price before we start', body: 'We tell you the price before we begin, not "we will see as we go".' },
      { icon: 'language', title: 'We review it with you, in plain language', body: 'We go over your return with you, in English or Spanish, explaining what every number means before we file it.' },
      { icon: 'support', title: 'We stay with you afterward', body: 'If the IRS writes to you, if your refund is delayed, if you need a copy next year, we are still your point of contact.' },
      { icon: 'office', title: 'A real office in Las Vegas', body: 'We are not just a website: walk in, no appointment needed, and we help you first come, first served.' },
      { icon: 'afsp', title: 'AFSP preparers', body: 'Preparers who completed the IRS Annual Filing Season Program (AFSP).' },
      { icon: 'idcard', title: 'With Social Security or ITIN', body: 'We regularly work with people who file using an ITIN number.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "with your tax return",
    groups: [
      {
        id: 'servicios', nav: 'Tax services', title: 'Tax services',
        intro: 'It does not matter if this is your first time filing taxes in the United States or you have been doing it for years.',
        items: [
          { text: 'Personal tax return', href: '/en/taxes/personal-tax-return', description: 'For individuals and families, including federal and state returns. If you work with a W-2, you are a 1099 contractor, or you have an ITIN instead of a Social Security number, this is where we start.' },
          { text: 'Business and LLC tax return', href: '/en/taxes/business-tax-return', description: 'If you have your own business, are a Sole Proprietor or run an LLC, we file your business taxes separately, with the guidance that keeps you from overpaying.' },
          { text: 'Tax returns in all states', href: '/en/taxes/all-states', description: 'Did you work in more than one state this year? We handle it so you do not have to go to two different places.' },
          { text: 'Tax extension', href: '/en/taxes/tax-extension', description: 'More time to file your return, not to pay.' },
          { text: 'Amended returns', href: '/en/taxes/amended-returns', description: 'If a previous return (with us or with someone else) had an error, we correct it.' },
          { text: 'Refund tracking', href: '/en/taxes/refund-tracking', description: 'If you already filed and your refund has not arrived, we help you track it directly with the IRS.' },
          { text: '1099-NEC forms', href: '/en/taxes/1099-forms', description: 'If you work as a contractor or hire others, we prepare and file the 1099 forms the IRS requires.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents to bring',
        intro: 'If you are missing something on this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Official ID (yours and your spouse\'s if you file together)' },
          { text: 'Social Security number or ITIN (yours and each dependent\'s)' },
          { text: 'W-2 forms from every job, or 1099 forms if you worked as a contractor' },
          { text: 'Last year\'s tax return (if you have it)' },
          { text: 'Bank account information if you want your refund by direct deposit' },
        ],
      },
      {
        id: 'quien', nav: 'Who can file', title: 'Who can file with us',
        items: [
          { text: 'Employees with a W-2, from one or several jobs' },
          { text: 'Independent contractors with a 1099' },
          { text: 'People with an ITIN instead of a Social Security number (and if you do not have one, we help you apply)' },
          { text: 'People who worked in more than one state during the year' },
          { text: 'Business owners: Sole Proprietor or LLC' },
        ],
      },
      {
        id: 'no-hacemos', nav: "What we don't do", title: "What we don't do", tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'With the IRS, we only assist you in audits of returns we prepared.' },
          { text: 'We do not represent you in collections: tax debts, payment plans or Offer in Compromise.' },
          { text: 'We do not represent you in IRS appeals.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Visit our office', body: 'No appointment needed: walk-ins welcome, first come, first served.' },
      { title: 'We give you the price', body: 'We tell you the price before we begin, not "we will see as we go".' },
      { title: 'We file and stay with you', body: 'We review your return with you before filing it, and if the IRS writes to you, we are still your point of contact.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Our tax services",
    heading: "Everything you need,",
    headingAccent: "in one place",
    cards: [
      { title: 'Personal taxes', body: 'For individuals and families: W-2, 1099 contractors or with an ITIN.', href: '/en/taxes/personal-tax-return', image: { src: imgPersonales, alt: 'Desk with personal tax forms and a calculator' } },
      { title: 'Business taxes', body: 'Sole Proprietor or LLC: we file your business taxes separately.', href: '/en/taxes/business-tax-return', image: { src: imgNegocio, alt: 'Small business accounting documents on a desk' } },
      { title: 'IRS help', body: 'We explain what your IRS letter says and what to do.',
        href: '/irs/', // TODO EN: /en/irs/
        image: { src: imgIrs, alt: 'IRS letter on a table next to a cup of coffee' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: 'Advisor answering a client\'s questions at the office' },
    items: [
      { q: 'Do I need an appointment or can I walk straight into the office?',
        a: 'You do not need an appointment: we serve walk-ins first come, first served. Come the day that works best for you. During tax season (January to April) we recommend arriving early, because there may be a wait.' },
      { q: 'Can I file taxes with an ITIN instead of a Social Security number?',
        a: 'Yes. We regularly work with people who file using an ITIN number, and if you do not have one yet, we also help you apply for it.' },
      { q: 'How much does it cost to do my taxes?',
        a: 'The price depends on your situation (whether you have one job or several, whether you are a contractor, whether you worked in more than one state). We give you the exact price at your first visit, before you decide to continue.' },
      { q: 'What if someone else did my taxes and made a mistake?',
        a: 'We review your previous return and, if we find an error, we prepare the corresponding amended return.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
