import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/taxes/datamultiservices-taxes-todos-los-estados-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';
import imgIrs from '../../assets/images/megamenu/datamultiservices-ayuda-irs.webp';

const es: ServicePageContent = {
  title: "Taxes en Todos los Estados | Las Vegas",
  description:
    "Preparamos tus taxes de todos los estados donde trabajaste o viviste: part-year, nonresident y crédito por impuestos pagados. En español y en Las Vegas.",
  breadcrumbLabel: "Declaraciones de Impuestos en Todos los Estados",
  service: { name: 'Declaración de impuestos en todos los estados', serviceType: 'Multi-state tax preparation' },
  hero: {
    eyebrow: "Taxes en varios estados",
    heading: "Declaraciones de Impuestos",
    headingAccent: "en Todos los Estados",
    image: { src: heroImg, alt: 'Manos rotulando una caja de mudanza junto a unas llaves nuevas en un departamento' },
    paragraphs: [
      'Si trabajaste en un estado distinto al que vives, te mudaste durante el año o trabajaste de forma remota para una empresa de otro estado, es posible que tengas que declarar en más de un estado. Es una de las situaciones que más confunde, y también donde más fácil es pagar de más o declarar de menos.',
      'Preparamos tu declaración federal y las declaraciones estatales que correspondan, en la misma visita. Y una buena noticia para quien vive en Las Vegas: Nevada no tiene impuesto estatal sobre el ingreso, así que si solo trabajaste en Nevada no hay declaración estatal.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tus",
    headingAccent: "taxes en varios estados",
    intro: 'Declarar en varios estados tiene reglas que cambian de uno a otro. Las revisamos contigo, en español, para que no pagues doble.',
    image: { src: featureImg, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" },
    items: [
      { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar, según los estados que tengas que declarar.' },
      { icon: 'pin', title: 'Todos los estados en una visita', body: 'No tienes que ir a un lugar para la federal y a otro para cada estado. Las preparamos juntas.' },
      { icon: 'support', title: 'Evitamos que pagues doble', body: 'Revisamos si te corresponde un crédito por los impuestos que pagaste a otro estado.' },
      { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y respondemos tus dudas sin tecnicismos, desde que llegas hasta que terminamos.' },
      { icon: 'clock', title: 'Seguimos contigo después', body: 'Si un estado te escribe o tu reembolso se retrasa, seguimos siendo tu punto de contacto.' },
      { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Preparamos tu declaración tengas Social Security o ITIN Number, con W-2 o con 1099.' },
    ],
  },
  includes: {
    eyebrow: "Antes de venir",
    heading: "Todo lo que incluye",
    headingAccent: "este servicio",
    groups: [
      {
        id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
        items: [
          { text: 'Declaración federal y de cada estado donde tengas que declarar' },
          { text: 'Declaración de residente de medio año (part-year resident) si te mudaste durante el año' },
          { text: 'Declaración de no residente (nonresident) si trabajaste en un estado donde no vives' },
          { text: 'Revisión de acuerdos de reciprocidad entre estados, para que no pagues donde no corresponde' },
          { text: 'Crédito por impuestos pagados a otro estado, cuando aplica' },
          { text: 'Declaración si trabajaste de forma remota para una empresa de otro estado' },
          { text: 'Tu declaración personal completa', href: '/taxes/declaracion-personal', description: 'La declaración federal y estatal para individuos y familias, con W-2, 1099 o ITIN.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Identificación oficial (tuya y de tu cónyuge si declaran juntos)' },
          { text: 'Social Security Number o ITIN Number (tuyo y de cada dependiente)' },
          { text: 'Formularios W-2 de cada trabajo, o 1099 si trabajaste por contrato; en cada uno aparece en qué estado se pagó' },
          { text: 'Las fechas en que te mudaste, si cambiaste de estado durante el año' },
          { text: 'Declaraciones estatales del año anterior, si las tienes' },
          { text: 'Información de cuenta bancaria si quieres tu reembolso por depósito directo' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que trabajaron en un estado y viven en otro' },
          { text: 'Personas que se mudaron de estado durante el año' },
          { text: 'Quienes trabajan de forma remota para una empresa de otro estado' },
          { text: 'Quienes tuvieron más de un trabajo en distintos estados' },
          { text: 'Personas con ITIN o con Social Security' },
        ],
      },
      {
        id: 'conceptos', nav: 'Part-year y nonresident', title: 'Part-year, nonresident y reciprocidad',
        intro: 'Cuatro conceptos que explican casi todos los casos de varios estados:',
        items: [
          { text: 'Residente de medio año (part-year): viviste en un estado solo una parte del año y declaras ahí lo que ganaste mientras viviste' },
          { text: 'No residente (nonresident): no vives en el estado, pero ganaste dinero ahí, y declaras solo ese ingreso' },
          { text: 'Reciprocidad: algunos estados vecinos tienen acuerdos para que no pagues impuesto en el estado donde trabajas, y solo declares donde vives' },
          { text: 'Crédito por impuestos pagados a otro estado: evita que pagues dos veces por el mismo ingreso' },
        ],
      },
      {
        id: 'no-cubre', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'Ante el IRS te acompañamos solo en auditorías de declaraciones que preparamos nosotros.' },
          { text: 'No te representamos en cobranza: deudas, planes de pago ni Offer in Compromise.' },
          { text: 'No te representamos en apelaciones ante el IRS.' },
          { text: 'Los taxes de negocio y de LLC son un servicio aparte.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada, también en la tarde y los sábados.' },
      { title: 'Cuéntanos dónde viviste y trabajaste', body: 'Trae tus documentos y dinos en qué estados estuviste durante el año. Si no sabes qué traer, llámanos antes.' },
      { title: 'Preparamos y revisamos contigo', body: 'Preparamos la declaración federal y las estatales, y las revisamos contigo en español antes de enviarlas.' },
      { title: 'Te damos tu comprobante', body: 'Recibes la confirmación de cada declaración presentada y te explicamos cuándo esperar tu reembolso.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Taxes personales', body: 'Para individuos y familias: W-2, contratistas 1099 o con ITIN.', href: '/taxes/declaracion-personal', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Enmiendas de impuestos', body: 'Si una declaración anterior tuvo un error, la corregimos.', href: '/taxes/enmiendas', image: { src: imgNegocio, alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' } },
      { title: 'Seguimiento de tu reembolso', body: 'Si tu reembolso no ha llegado, te ayudamos a rastrearlo con el IRS.', href: '/taxes/seguimiento-reembolso', image: { src: imgIrs, alt: 'Persona leyendo una carta con otros sobres sobre el mesón de una cocina' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Nevada tiene impuesto estatal sobre el ingreso?', a: 'No. Si todo tu ingreso viene de trabajar en Nevada, no hay declaración estatal. Si trabajaste en otro estado, ese estado sí puede pedirte una declaración.' },
      { q: '¿Tengo que declarar en el estado donde trabajo si vivo en otro?', a: 'Por lo general sí, como no residente, aunque hay estados con acuerdos de reciprocidad que lo evitan. Revisamos tu caso para saber dónde te toca declarar y dónde no.' },
      { q: '¿Qué pasa si me mudé a otro estado durante el año?', a: 'Presentas una declaración de residente de medio año (part-year resident) en los estados donde viviste, cada una con el ingreso de la parte del año que estuviste ahí. Te ayudamos a repartirlo bien.' },
      { q: '¿Voy a pagar impuestos dos veces por el mismo ingreso?', a: 'No debería. Si pagaste impuesto a un estado por un ingreso, el estado donde vives suele darte un crédito por ese pago. Lo revisamos para que el crédito quede aplicado.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Tax Returns in All States | Las Vegas",
  description:
    "We prepare your taxes for every state where you worked or lived: part-year, nonresident and credit for taxes paid. Bilingual, in Las Vegas.",
  breadcrumbLabel: "Tax Returns in All States",
  service: { name: 'Tax returns in all states', serviceType: 'Multi-state tax preparation' },
  hero: {
    eyebrow: "Multi-state taxes",
    heading: "Tax Returns",
    headingAccent: "in All States",
    image: { src: heroImg, alt: 'Hands labeling a moving box next to new keys in an apartment' },
    paragraphs: [
      'If you worked in a different state than the one you live in, moved during the year, or worked remotely for a company in another state, you may have to file in more than one state. It is one of the most confusing situations, and also where it is easiest to overpay or underreport.',
      'We prepare your federal return and the state returns that apply, in the same visit. And good news for anyone living in Las Vegas: Nevada has no state income tax, so if you only worked in Nevada there is no state return.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "multi-state taxes",
    intro: 'Filing in several states comes with rules that change from one to another. We review them with you, in English or Spanish, so you do not pay twice.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" },
    items: [
      { icon: 'price', title: 'Flat price based on your situation', body: 'We tell you the cost before we start, based on the states you need to file in.' },
      { icon: 'pin', title: 'All states in one visit', body: 'You do not have to go to one place for the federal return and another for each state. We prepare them together.' },
      { icon: 'support', title: 'We help you avoid paying twice', body: 'We check whether you qualify for a credit for the taxes you paid to another state.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We speak your language, English or Spanish, and answer your questions without jargon, from the moment you walk in until we are done.' },
      { icon: 'clock', title: 'We stay with you afterward', body: 'If a state writes to you or your refund is delayed, we are still your point of contact.' },
      { icon: 'idcard', title: 'With SSN or ITIN', body: 'We prepare your return whether you have a Social Security number or an ITIN, with a W-2 or a 1099.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "in this service",
    groups: [
      {
        id: 'incluye', nav: "What's included", title: 'What this service includes',
        items: [
          { text: 'Federal return and a return for each state where you need to file' },
          { text: 'Part-year resident return if you moved during the year' },
          { text: 'Nonresident return if you worked in a state where you do not live' },
          { text: 'Review of reciprocity agreements between states, so you do not pay where you should not' },
          { text: 'Credit for taxes paid to another state, when it applies' },
          { text: 'Return if you worked remotely for a company in another state' },
          { text: 'Your complete personal tax return', href: '/en/taxes/personal-tax-return', description: 'The federal and state return for individuals and families, with a W-2, 1099 or ITIN.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something on this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Official ID (yours and your spouse\'s if you file together)' },
          { text: 'Social Security number or ITIN (yours and each dependent\'s)' },
          { text: 'W-2 forms from every job, or 1099 forms if you worked as a contractor; each one shows which state it was paid in' },
          { text: 'The dates you moved, if you changed states during the year' },
          { text: 'Last year\'s state tax returns, if you have them' },
          { text: 'Bank account information if you want your refund by direct deposit' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who this service is for',
        items: [
          { text: 'People who worked in one state and live in another' },
          { text: 'People who moved to a different state during the year' },
          { text: 'People who work remotely for a company in another state' },
          { text: 'People who had more than one job in different states' },
          { text: 'People with an ITIN or a Social Security number' },
        ],
      },
      {
        id: 'conceptos', nav: 'Part-year and nonresident', title: 'Part-year, nonresident and reciprocity',
        intro: 'Four concepts that explain almost every multi-state case:',
        items: [
          { text: 'Part-year resident: you lived in a state for only part of the year, and you file there for what you earned while you lived there' },
          { text: 'Nonresident: you do not live in the state, but you earned money there, and you file only for that income' },
          { text: 'Reciprocity: some neighboring states have agreements so you do not pay tax in the state where you work, and only file where you live' },
          { text: 'Credit for taxes paid to another state: keeps you from paying twice on the same income' },
        ],
      },
      {
        id: 'no-cubre', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'With the IRS, we only assist you in audits of returns we prepared.' },
          { text: 'We do not represent you in collections: tax debts, payment plans or Offer in Compromise.' },
          { text: 'We do not represent you in IRS appeals.' },
          { text: 'Business and LLC taxes are a separate service.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served, including evenings and Saturdays.' },
      { title: 'Tell us where you lived and worked', body: 'Bring your documents and tell us which states you were in during the year. If you are not sure what to bring, call us first.' },
      { title: 'We prepare it and review it with you', body: 'We prepare the federal return and the state returns, and review them with you, in English or Spanish, before filing them.' },
      { title: 'We give you your confirmation', body: 'You get confirmation of each return filed, and we explain when to expect your refund.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Personal taxes', body: 'For individuals and families: W-2, 1099 contractors or with an ITIN.', href: '/en/taxes/personal-tax-return', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'Amended returns', body: 'If a previous return had an error, we correct it.', href: '/en/taxes/amended-returns', image: { src: imgNegocio, alt: 'Receipt, tablet with charts and papers on a workshop bench' } },
      { title: 'Refund tracking', body: 'If your refund has not arrived, we help you track it with the IRS.', href: '/en/taxes/refund-tracking', image: { src: imgIrs, alt: 'Person reading a letter with other envelopes on a kitchen counter' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Does Nevada have a state income tax?', a: 'No. If all your income comes from working in Nevada, there is no state return. If you worked in another state, that state may require you to file a return.' },
      { q: 'Do I have to file in the state where I work if I live in another?', a: 'Generally yes, as a nonresident, although some states have reciprocity agreements that avoid it. We review your case to know where you need to file and where you do not.' },
      { q: 'What if I moved to another state during the year?', a: 'You file a part-year resident return in the states where you lived, each one with the income from the part of the year you were there. We help you split it correctly.' },
      { q: 'Will I pay taxes twice on the same income?', a: 'You should not. If you paid tax to a state on some income, the state where you live usually gives you a credit for that payment. We review it so the credit is applied.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
