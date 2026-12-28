import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/negocio/datamultiservices-negocio-asesoria-impuestos-negocio-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgDeclaracion from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';
import img1099 from '../../assets/images/taxes/datamultiservices-taxes-formularios-1099-las-vegas.webp';
import imgEin from '../../assets/images/itin-ein/datamultiservices-itin-ein-solicitar-ein-las-vegas.webp';

const es: ServicePageContent = {
  title: "Asesoría de Impuestos para Negocios | Las Vegas",
  description:
    "Orientación y seguimiento sin costo para los impuestos de tu negocio o LLC, en español, en Las Vegas. Te atendemos por orden de llegada.",
  breadcrumbLabel: "Asesoría de Impuestos para Negocios en Las Vegas",
  service: { name: 'Asesoría de impuestos para negocios', serviceType: 'Business tax guidance' },
  hero: {
    eyebrow: "Taxes de negocio",
    heading: "Asesoría de Impuestos para Negocios",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Dueña de un food truck anotando en un cuaderno junto a un calendario, recibos y su laptop después del cierre' },
    imagePosition: 'object-[50%_68%]',
    paragraphs: [
      'Cuando tienes tu propio negocio, los impuestos no son solo una declaración al año. Hay fechas, formularios y registros que llevar durante todo el año, y es fácil no saber por dónde empezar. Aquí te orientamos y te damos seguimiento durante el año, sin costo y en español, para que entiendas qué te toca y lo tengas organizado. Te atiende David Takamura, Owner de la oficina.',
      'Sirve si ya tienes un Sole Proprietor, una LLC o una S-Corp, si estás por abrir tu negocio y quieres saber qué impuestos vienen, o si tu negocio también opera en otros estados. Es orientación de impuestos para entender tus obligaciones, no asesoría legal.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para la orientación de",
    headingAccent: "tu negocio",
    intro: 'Un negocio trae muchas preguntas de impuestos. Las respondemos contigo, sin tecnicismos y sin apuro.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y explicamos cada término sin tecnicismos, desde que llegas hasta que terminamos.' },
      { icon: 'support', title: 'Te explicamos tu estructura', body: 'Sole Proprietor, LLC o S-Corp: te contamos en general cómo tributa cada una y qué cambia para ti.' },
      { icon: 'clock', title: 'Te avisamos las fechas clave', body: 'Cada tipo de negocio tiene sus propias fechas. Te decimos cuáles son las tuyas para que no te tomen por sorpresa.' },
      { icon: 'afsp', title: 'Preparadores con PTIN y AFSP', body: 'Preparadores con PTIN que completaron el Annual Filing Season Program del IRS. Te decimos con claridad qué sí y qué no podemos hacer por ti.' },
      { icon: 'price', title: 'Sin costo', body: 'La orientación y el seguimiento no tienen costo. Si después necesitas que preparemos un trámite, te decimos el precio antes de empezar.' },
      { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Te atendemos tengas Social Security o ITIN. Si tu negocio necesita un EIN, te ayudamos a preparar la solicitud.' },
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
          { text: 'Orientación sobre qué impuestos federales aplican a un negocio como el tuyo' },
          { text: 'Explicación del impuesto de autoempleo (self-employment tax) y de los pagos estimados trimestrales' },
          { text: 'Cómo llevar tus registros: ingresos, gastos y comprobantes del negocio' },
          { text: 'Qué formularios y fechas te corresponden en el año' },
          { text: 'Formularios de nómina federal: preparamos el 941 de cada trimestre y los W-2 de tus empleados' },
          { text: 'Tu declaración de negocio', href: '/taxes/declaracion-negocio', description: 'Cuando llegue la fecha, preparamos la declaración de tu negocio o LLC.' },
          { text: 'Formularios 1099-NEC para tus contratistas', href: '/taxes/formularios-1099', description: 'Si le pagas a contratistas, te explicamos y preparamos los formularios.' },
          { text: 'Solicitud de EIN', href: '/itin-ein/solicitar-ein', description: 'Si tu negocio todavía no tiene EIN, te ayudamos a preparar la solicitud.' },
          { text: 'Plan de pagos con el IRS', href: '/irs/acuerdos-pago', description: 'Si debes y no puedes pagar todo, te ayudamos a preparar tu solicitud.' },
          { text: 'Extensión de tu declaración', href: '/taxes/extension', description: 'Si necesitas más tiempo para declarar, te explicamos cómo funciona.' },
        ],
      },
      {
        id: 'estructuras', nav: 'Sole Proprietor, LLC y S-Corp', title: 'Sole Proprietor, LLC y S-Corp: lo básico',
        intro: 'Te lo explicamos en términos generales. Elegir qué tipo de entidad conviene es una decisión legal y de impuestos, y no la tomamos por ti.',
        items: [
          { text: 'Sole Proprietor: el negocio y tú son la misma persona ante el IRS. Las ganancias se reportan en tu declaración personal' },
          { text: 'LLC: puede tener un solo dueño o socios, y su forma de declarar depende de cómo esté configurada' },
          { text: 'S-Corp: una LLC o corporación que eligió tributar de esta forma, con su propia declaración' },
          { text: 'Para decidir qué estructura te conviene, te remitimos a un abogado o a un CPA' },
        ],
      },
      {
        id: 'nevada', nav: 'Nevada', title: 'Tu negocio en Nevada',
        intro: 'Nevada no cobra impuesto estatal sobre la renta, pero tu negocio puede tener otras obligaciones estatales y locales.',
        items: [
          { text: 'Licencia de negocio del estado y permisos de la ciudad o el condado, según tu actividad' },
          { text: 'Preparamos y te orientamos con el Modified Business Tax (el impuesto de nómina de Nevada) y el sales tax (impuesto de ventas)' },
          { text: 'Commerce Tax: solo lo declaran los negocios con más de 4 millones de dólares de ingresos al año en Nevada. No lo preparamos' },
          { text: 'Si tu negocio también opera en otros estados: preparamos esas declaraciones, menos las de California, Oregon, Nueva York y Maryland' },
          { text: 'Si tu negocio es nuevo y aún no tiene licencia, la creación de licencia es un trámite aparte' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Identificación oficial y Social Security Number o ITIN Number' },
          { text: 'EIN del negocio, si tienes uno' },
          { text: 'Documentos de la LLC o de la corporación, y el acuerdo entre socios si hay más de un dueño' },
          { text: 'Tus ingresos y gastos del negocio, aunque estén en una libreta o en el celular' },
          { text: 'Declaración del año anterior, si la tienes' },
          { text: 'Tus preguntas anotadas, para no olvidar ninguna' },
        ],
      },
      {
        id: 'fechas', nav: 'Fechas clave', title: 'Fechas clave: lo que debes tener en el radar',
        intro: 'No todos los negocios tienen las mismas fechas. En términos generales:',
        items: [
          { text: 'Sole Proprietor y LLC de un solo dueño: declaran con tu declaración personal, con fecha límite en abril' },
          { text: 'S-Corp y sociedades (LLC con socios): su fecha límite es el 15 de marzo' },
          { text: 'Pagos estimados trimestrales, si esperas deber impuestos al final del año: en abril, junio, septiembre y enero' },
          { text: 'Formularios 1099-NEC para contratistas: el 31 de enero' },
        ],
      },
      {
        id: 'no-cubre', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No te decimos qué tipo de entidad te conviene: esa decisión es legal y de impuestos, y la tomas con un abogado o un CPA.' },
          { text: 'No te representamos ante el IRS, tampoco en auditorías.' },
          { text: 'No te representamos en cobranza: deudas, planes de pago ni Offer in Compromise.' },
          { text: 'No te representamos en apelaciones ante el IRS.' },
          { text: 'No prometemos un resultado ni un monto de impuestos: depende de tu negocio y de las reglas del IRS.' },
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
      { title: 'Cuéntanos de tu negocio', body: 'Qué haces, cómo está constituido, si tienes socios o contratistas, y qué te preocupa. Si tienes tus números a mano, mejor.' },
      { title: 'Revisamos y te explicamos', body: 'Repasamos qué impuestos y fechas te corresponden, y te lo explicamos en español, paso a paso.' },
      { title: 'Te damos seguimiento durante el año', body: 'Sabes qué te toca hacer y cuándo. Durante el año puedes volver con tus dudas, sin costo, y te decimos qué servicio, si alguno, te hace falta.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Declaración de negocio y LLC', body: 'Preparamos la declaración de tu negocio, aparte de tus impuestos personales.', href: '/taxes/declaracion-negocio', image: { src: imgDeclaracion, alt: 'Manos con un recibo, una tableta con una gráfica de barras y una pila de papeles sobre un banco de taller' } },
      { title: 'Formularios 1099-NEC', body: 'Si le pagas a contratistas, preparamos y presentamos los formularios que el IRS exige.', href: '/taxes/formularios-1099', image: { src: img1099, alt: 'Mano sobre una bolsa térmica en el asiento de un auto, con recibos y un celular con un mapa' } },
      { title: 'Solicitar tu EIN', body: 'Te ayudamos a preparar tu solicitud de EIN para tu negocio o LLC.', href: '/itin-ein/solicitar-ein', image: { src: imgEin, alt: 'Persona firmando un contrato sobre una tablilla apoyada en un balde de pintura, con un celular y una carpeta en el piso' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿La asesoría de impuestos de negocio es asesoría legal?', a: 'No. Es orientación de impuestos: te explicamos qué obligaciones tiene tu negocio y cómo organizarte. No somos abogados, así que no damos asesoría legal ni decidimos por ti temas como el tipo de entidad.' },
      { q: '¿La asesoría tiene costo?', a: 'No. La orientación y el seguimiento durante el año no tienen costo. Si necesitas que preparemos tu declaración u otro trámite, te decimos el precio antes de empezar.' },
      { q: '¿Quién me atiende?', a: 'Te atiende David Takamura, Owner de la oficina, en español o en inglés.' },
      { q: '¿Atienden negocios que aún no abren o que operan en otros estados?', a: 'Sí. Si estás por abrir, te explicamos qué impuestos vienen. Si tu negocio opera en otros estados, preparamos esas declaraciones, menos las de California, Oregon, Nueva York y Maryland.' },
      { q: '¿Qué conviene más: Sole Proprietor, LLC o S-Corp?', a: 'Depende de tu negocio, y es una decisión legal y de impuestos. Te explicamos en general cómo tributa cada una y qué cambia en tu declaración, y para decidir te recomendamos hablar con un abogado o con un CPA.' },
      { q: 'Nevada no tiene impuesto estatal sobre la renta. ¿Entonces mi negocio no paga impuestos?', a: 'Sí tiene obligaciones. Nevada no cobra impuesto estatal sobre la renta, pero tu negocio igual declara al IRS a nivel federal y puede tener licencia, permisos y otros impuestos o cuotas del estado y de la ciudad. Te explicamos cuáles suelen aplicar y dónde confirmarlos.' },
      { q: '¿Cuándo conviene venir?', a: 'Entre más temprano, mejor: al abrir tu negocio, a mitad de año o antes de que termine el año. Así llevas tus registros desde el inicio y no los reconstruyes a última hora. También puedes venir cuando ya tengas dudas o una fecha encima.' },
      { q: 'Debo impuestos o recibí una carta del IRS. ¿Me pueden ayudar?', a: 'Te ayudamos a entender qué dice la carta y cuáles son tus opciones. No te representamos ante el IRS: ni en auditorías, ni en cobranza, ni en apelaciones. Si debes y no puedes pagar todo, te ayudamos a preparar tu solicitud de plan de pagos.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Small Business Tax Advice | Las Vegas",
  description:
    "Free guidance and follow-up on the taxes of your business or LLC in Las Vegas, in English or Spanish. Walk-ins welcome.",
  breadcrumbLabel: "Small Business Tax Advice in Las Vegas",
  service: { name: 'Small business tax advice', serviceType: 'Business tax guidance' },
  hero: {
    eyebrow: "Business taxes",
    heading: "Small Business Tax Advice",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Food truck owner taking notes in a notebook next to a calendar, receipts and her laptop after closing time' },
    imagePosition: 'object-[50%_68%]',
    paragraphs: [
      'When you own a business, taxes are more than one return a year. There are dates, forms and records to keep all year long, and it is easy not to know where to start. We guide you and follow up during the year, free of charge, in English or Spanish, so you understand what applies to you and keep it organized. You are seen by David Takamura, the owner of the office.',
      'It works whether you are a sole proprietor, already have an LLC or an S-Corp, are about to open a business and want to know which taxes are coming, or your business also operates in other states. It is tax guidance to help you understand your obligations, not legal advice.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for guidance on",
    headingAccent: "your business",
    intro: 'A business brings a lot of tax questions. We answer them with you, in plain language and without rushing.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We speak your language and explain every term without jargon, from the moment you walk in until we are done.' },
      { icon: 'support', title: 'We explain your structure', body: 'Sole Proprietor, LLC or S-Corp: we tell you in general terms how each one is taxed and what changes for you.' },
      { icon: 'clock', title: 'We tell you the key dates', body: 'Each type of business has its own dates. We tell you yours so they do not catch you by surprise.' },
      { icon: 'afsp', title: 'Preparers with a PTIN and the AFSP', body: 'Preparers with a PTIN who completed the IRS Annual Filing Season Program (AFSP). We tell you clearly what we can and cannot do for you.' },
      { icon: 'price', title: 'Free of charge', body: 'The guidance and follow-up are free. If you later need us to prepare something, we tell you the price before we start.' },
      { icon: 'idcard', title: 'With SSN or ITIN', body: 'We help you whether you have a Social Security number or an ITIN. If your business needs an EIN, we help you prepare the application.' },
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
          { text: 'Guidance on which federal taxes apply to a business like yours' },
          { text: 'An explanation of self-employment tax and quarterly estimated payments' },
          { text: 'How to keep your records: business income, expenses and receipts' },
          { text: 'Which forms and dates apply to you during the year' },
          { text: 'Federal payroll forms: we prepare your quarterly 941 and your employees\' W-2s' },
          { text: 'Your business tax return', href: '/en/taxes/business-tax-return', description: 'When the time comes, we prepare the return for your business or LLC.' },
          { text: '1099-NEC forms for your contractors', href: '/en/taxes/1099-forms', description: 'If you pay contractors, we explain and prepare the forms.' },
          { text: 'EIN application', href: '/en/itin-ein/ein-application', description: 'If your business does not have an EIN yet, we help you prepare the application.' },
          { text: 'IRS payment plan', href: '/en/irs/payment-plans', description: 'If you owe and cannot pay in full, we help you prepare your request.' },
          { text: 'Extension for your return', href: '/en/taxes/tax-extension', description: 'If you need more time to file, we explain how it works.' },
        ],
      },
      {
        id: 'estructuras', nav: 'Sole Proprietor, LLC and S-Corp', title: 'Sole Proprietor, LLC and S-Corp: the basics',
        intro: 'We explain this in general terms. Choosing which type of entity is best for you is a legal and tax decision, and we do not make it for you.',
        items: [
          { text: 'Sole Proprietor: you and the business are the same person for the IRS. Profits are reported on your personal return' },
          { text: 'LLC: it can have one owner or partners, and how it files depends on how it is set up' },
          { text: 'S-Corp: an LLC or corporation that elected to be taxed this way, with its own return' },
          { text: 'To decide which structure suits you, we refer you to an attorney or a CPA' },
        ],
      },
      {
        id: 'nevada', nav: 'Nevada', title: 'Your business in Nevada',
        intro: 'Nevada has no state income tax, but your business may have other state and local obligations.',
        items: [
          { text: 'State business license and city or county permits, depending on your activity' },
          { text: 'We prepare and guide you on the Modified Business Tax (Nevada\'s payroll tax) and sales tax' },
          { text: 'Commerce Tax: only businesses with more than $4 million a year in Nevada revenue file it. We do not prepare it' },
          { text: 'If your business also operates in other states: we prepare those returns, except for California, Oregon, New York and Maryland' },
          { text: 'If your business is new and has no license yet, creating the license is a separate process' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Official ID and Social Security number or ITIN' },
          { text: 'Business EIN, if you have one' },
          { text: 'LLC or corporation documents, and the partnership agreement if there is more than one owner' },
          { text: 'Your business income and expenses, even if they are in a notebook or on your phone' },
          { text: "Last year's tax return, if you have it" },
          { text: 'Your questions written down, so you do not forget any' },
        ],
      },
      {
        id: 'fechas', nav: 'Key dates', title: 'Key dates: what to keep on your radar',
        intro: 'Not every business has the same dates. In general terms:',
        items: [
          { text: 'Sole Proprietor and single-owner LLC: filed with your personal return, with an April deadline' },
          { text: 'S-Corp and partnerships (LLC with partners): the deadline is March 15' },
          { text: 'Quarterly estimated payments, if you expect to owe tax at year end: April, June, September and January' },
          { text: '1099-NEC forms for contractors: January 31' },
        ],
      },
      {
        id: 'no-cubre', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not tell you which type of entity is best for you: that is a legal and tax decision, made with an attorney or a CPA.' },
          { text: 'We do not represent you before the IRS, including in audits.' },
          { text: 'We do not represent you in collections: tax debts, payment plans or Offer in Compromise.' },
          { text: 'We do not represent you in IRS appeals.' },
          { text: 'We do not promise any result or tax amount: it depends on your business and on IRS rules.' },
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
      { title: 'Tell us about your business', body: 'What you do, how it is set up, whether you have partners or contractors, and what worries you. If you have your numbers on hand, even better.' },
      { title: 'We review and explain', body: 'We go over which taxes and dates apply to you, and explain it in plain language, in English or Spanish, step by step.' },
      { title: 'We follow up during the year', body: 'You know what you need to do and when. During the year you can come back with your questions, free of charge, and we tell you which service, if any, you need.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Business and LLC tax return', body: 'We prepare the return for your business, separate from your personal taxes.', href: '/en/taxes/business-tax-return', image: { src: imgDeclaracion, alt: 'Hands holding a receipt, a tablet with a bar chart and a stack of papers on a workshop bench' } },
      { title: '1099-NEC forms', body: 'If you pay contractors, we prepare and file the forms the IRS requires.', href: '/en/taxes/1099-forms', image: { src: img1099, alt: 'Hand resting on an insulated bag on a car seat, with receipts and a phone showing a map' } },
      { title: 'Apply for your EIN', body: 'We help you prepare your EIN application for your business or LLC.', href: '/en/itin-ein/ein-application', image: { src: imgEin, alt: 'Person signing a contract on a clipboard resting on a paint bucket, with a phone and a folder on the floor' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    items: [
      { q: 'Is business tax advice the same as legal advice?', a: 'No. It is tax guidance: we explain what obligations your business has and how to organize. We are not attorneys, so we do not give legal advice or decide for you matters such as the type of entity.' },
      { q: 'Is there a charge for the advice?', a: 'No. The guidance and follow-up during the year are free. If you need us to prepare your return or another filing, we tell you the price before we start.' },
      { q: 'Who will I meet with?', a: 'You are seen by David Takamura, the owner of the office, in English or Spanish.' },
      { q: 'Do you help businesses that have not opened yet or that operate in other states?', a: 'Yes. If you are about to open, we explain which taxes are coming. If your business operates in other states, we prepare those returns, except for California, Oregon, New York and Maryland.' },
      { q: 'Which is better: Sole Proprietor, LLC or S-Corp?', a: 'It depends on your business, and it is a legal and tax decision. We explain in general how each one is taxed and what changes on your return, and to decide we recommend speaking with an attorney or a CPA.' },
      { q: 'Nevada has no state income tax. Does that mean my business pays no taxes?', a: 'It still has obligations. Nevada has no state income tax, but your business still files with the IRS at the federal level and may have a license, permits and other state and city taxes or fees. We explain which ones usually apply and where to confirm them.' },
      { q: 'When is the best time to come in?', a: 'The earlier the better: when you open your business, midyear or before the year ends. That way you keep your records from the start and do not rebuild them at the last minute. You can also come when you already have questions or a date coming up.' },
      { q: 'I owe taxes or received an IRS letter. Can you help?', a: 'We help you understand what the letter says and what your options are. We do not represent you before the IRS: not in audits, collections or appeals. If you owe and cannot pay in full, we help you prepare your payment plan request.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
