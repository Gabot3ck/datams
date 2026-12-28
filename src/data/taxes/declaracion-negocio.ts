import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgPersonales from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';
import imgItin from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-negocio.webp';

const es: ServicePageContent = {
  title: "Impuestos de Negocio y LLC | Las Vegas",
  description:
    "Declaramos los impuestos de tu negocio o LLC en español: Sole Proprietor, LLC y S-Corp. Precio fijo según tu situación. Te atendemos por orden de llegada.",
  breadcrumbLabel: "Declaración de Impuestos de Negocio y LLC en Las Vegas",
  service: { name: 'Declaración de impuestos de negocio y LLC', serviceType: 'Business tax preparation' },
  hero: {
    eyebrow: "Taxes de negocio",
    heading: "Declaración de Impuestos de Negocio y LLC",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' },
    paragraphs: [
      'Tener tu propio negocio cambia la forma de declarar. Los ingresos del negocio, los gastos que sí puedes deducir y el impuesto de autoempleo se calculan aparte de tus taxes personales, y un error aquí puede costarte dinero o complicarte con el IRS. Por eso lo revisamos contigo, en español, antes de enviar nada.',
      'Trabajamos con dueños de negocio de todo tipo: Sole Proprietor, LLC con un solo dueño o con socios, S-Corp y corporaciones. Si todavía no sabes cuál estructura te conviene, te explicamos las diferencias.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para los taxes de",
    headingAccent: "tu negocio",
    intro: 'Tu negocio merece más atención que un formulario llenado rápido. Lo revisamos contigo y te explicamos cada decisión.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'support', title: 'Te explicamos tu estructura', body: 'Sole Proprietor, LLC o S-Corp: te contamos cómo declara cada una y qué cambia para ti.' },
      { icon: 'afsp', title: 'Revisamos tus gastos deducibles', body: 'Buscamos los gastos de tu negocio que sí puedes deducir, para que no pagues más impuesto del necesario.' },
      { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y respondemos tus dudas sin tecnicismos, desde que llegas hasta que terminamos.' },
      { icon: 'clock', title: 'Te avisamos las fechas límite', body: 'Cada tipo de negocio tiene su propia fecha. Te decimos cuál es la tuya para que no declares tarde.' },
      { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Preparamos tu declaración tengas Social Security o ITIN Number. Si necesitas un EIN, te ayudamos a solicitarlo.' },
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
          { text: 'Declaración de Sole Proprietor con Schedule C (ganancias y pérdidas del negocio)' },
          { text: 'Declaración de LLC de un solo dueño y de LLC con socios, según cómo esté configurada' },
          { text: 'Declaración de S-Corp (Formulario 1120-S), de sociedades (Formulario 1065) y de corporaciones (Formulario 1120)' },
          { text: 'Revisión de gastos deducibles del negocio: herramientas, vehículo, oficina en casa, publicidad y más, según aplique' },
          { text: 'Cálculo del impuesto de autoempleo (self-employment tax)' },
          { text: 'Formularios 1099-NEC para los contratistas que pagaste', href: '/taxes/formularios-1099', description: 'Si pagaste a contratistas, preparamos los formularios que el IRS exige.' },
          { text: 'Tu declaración personal, en la misma visita', href: '/taxes/declaracion-personal', description: 'Los ingresos de tu negocio también pasan por tu declaración personal. Las preparamos juntas.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Identificación oficial y Social Security Number o ITIN Number' },
          { text: 'EIN del negocio, si tienes uno' },
          { text: 'Resumen de ingresos del año: ventas, depósitos y formularios 1099-NEC, 1099-K o 1099-MISC que hayas recibido' },
          { text: 'Lista o comprobantes de los gastos del negocio: renta, materiales, herramientas, seguros, publicidad, gasolina o millaje' },
          { text: 'Documentos de la LLC o de la corporación, y el acuerdo entre socios si hay más de un dueño' },
          { text: 'Declaración del año anterior, si la tienes' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Dueños de un negocio como Sole Proprietor, con o sin registro formal' },
          { text: 'Dueños de una LLC, con un solo dueño o con socios' },
          { text: 'Corporaciones, tributen o no como S-Corp' },
          { text: 'Personas con ITIN o con Social Security' },
          { text: 'Quienes no saben aún qué estructura les conviene: te la explicamos' },
        ],
      },
      {
        id: 'fechas', nav: 'Fechas límite', title: 'Fechas límite: marzo y abril',
        intro: 'No todos los negocios declaran en la misma fecha. En términos generales:',
        items: [
          { text: 'Sole Proprietor y LLC de un solo dueño: declaran con tu declaración personal, con fecha límite en abril' },
          { text: 'S-Corp y sociedades (LLC con socios): su fecha límite es el 15 de marzo, un mes antes que la personal' },
          { text: 'Corporaciones (Formulario 1120) con año calendario: su fecha límite es el 15 de abril' },
          { text: 'Si necesitas más tiempo, existe una extensión, pero da más plazo para declarar, no para pagar', href: '/taxes/extension', description: 'Presentamos el Formulario 7004 para S-Corp, LLC con socios y corporaciones, o el 4868 si declaras con tu declaración personal.' },
        ],
      },
      {
        id: 'no-cubre', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No te representamos ante el IRS, tampoco en auditorías.' },
          { text: 'No te representamos en cobranza: deudas, planes de pago ni Offer in Compromise.' },
          { text: 'No te representamos en apelaciones ante el IRS.' },
          { text: 'No decidimos si te conviene una LLC ni registramos tu negocio por ti.', href: '/negocio/creacion-licencia', description: 'Si aún no registras tu LLC, mira cómo te ayudamos a preparar tu registro con tus datos.' },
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
      { title: 'Trae los números de tu negocio', body: 'Ingresos, gastos y tus documentos. Si no sabes bien qué necesitas, llámanos antes y te lo confirmamos.' },
      { title: 'Preparamos y revisamos contigo', body: 'Preparamos tu declaración y la revisamos contigo, explicándote en español qué significa cada parte, antes de enviarla al IRS.' },
      { title: 'Te damos tu comprobante', body: 'Recibes la confirmación de que quedó presentada y te avisamos qué fechas debes tener en cuenta para el próximo año.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Formularios 1099-NEC', body: 'Si pagaste a contratistas, preparamos y presentamos los formularios que el IRS exige.', href: '/taxes/formularios-1099', image: { src: imgPersonales, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' } },
      { title: 'Solicitar tu EIN', body: 'Te ayudamos a preparar tu solicitud de EIN para tu negocio o LLC.', href: '/itin-ein/solicitar-ein', image: { src: imgItin, alt: 'Persona llenando un formulario junto a una libreta azul, unas llaves y una mochila vino' } },
      { title: 'Asesoría de impuestos para tu negocio', body: 'Orientación para organizar tu negocio y entender tus obligaciones de impuestos.', href: '/negocio/asesoria-impuestos-negocio', image: { src: imgNegocio, alt: 'Cliente pagando con tarjeta en el mostrador de una tienda pequeña' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Qué diferencia hay entre declarar como Sole Proprietor, LLC o S-Corp?', a: 'Un Sole Proprietor y una LLC de un solo dueño reportan las ganancias del negocio en su declaración personal con el Schedule C. Una S-Corp, una corporación y una LLC con socios presentan su propia declaración de negocio, además de la personal de cada dueño. Te explicamos cuál aplica a tu caso.' },
      { q: '¿Cuándo vence la declaración de mi negocio?', a: 'Para S-Corp y sociedades la fecha límite es el 15 de marzo. Para corporaciones con año calendario es el 15 de abril. Para Sole Proprietor y LLC de un solo dueño es la misma de tu declaración personal, en abril. Si necesitas más tiempo, se puede pedir una extensión, que alarga el plazo para declarar pero no para pagar.' },
      { q: '¿Qué gastos de mi negocio puedo deducir?', a: 'Por lo general, los gastos comunes y necesarios para operar: materiales, herramientas, publicidad, seguros, renta, gasolina o millaje del vehículo usado en el trabajo, entre otros. Lo que aplica depende de tu caso y de que tengas los comprobantes, y lo revisamos contigo.' },
      { q: '¿Qué es el impuesto de autoempleo y tengo que pagarlo?', a: 'Es el impuesto de Seguro Social y Medicare que pagan quienes trabajan por cuenta propia. Si tu negocio tuvo ganancias, por lo general se calcula junto con tu declaración. Te explicamos cuánto es y por qué.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Business and LLC Tax Returns | Las Vegas",
  description:
    "Business and LLC tax returns in Las Vegas: Sole Proprietor, LLC and S-Corp. Flat price. Walk-ins welcome, first come, first served.",
  breadcrumbLabel: "Business and LLC Tax Return in Las Vegas",
  service: { name: 'Business and LLC tax return', serviceType: 'Business tax preparation' },
  hero: {
    eyebrow: "Business taxes",
    heading: "Business and LLC Tax Return",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Receipt, tablet with charts and papers on a workshop bench' },
    paragraphs: [
      'Owning your own business changes how you file. Business income, the expenses you can deduct and self-employment tax are calculated separately from your personal taxes, and a mistake here can cost you money or get you into trouble with the IRS. That is why we review it with you, in English or Spanish, before filing anything.',
      'We work with business owners of all kinds: Sole Proprietors, single-owner LLCs or LLCs with partners, S-Corps and corporations. If you are not sure which structure is right for you, we explain the differences.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for",
    headingAccent: "your business taxes",
    intro: 'Your business deserves more attention than a form filled out in a hurry. We review it with you and explain every decision.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'price', title: 'Flat price based on your situation', body: 'We tell you the cost before we start. We do not charge by the hour or keep adding as we go.' },
      { icon: 'support', title: 'We explain your structure', body: 'Sole Proprietor, LLC or S-Corp: we tell you how each one files and what changes for you.' },
      { icon: 'afsp', title: 'We review your deductible expenses', body: 'We look for the business expenses you can deduct, so you do not pay more tax than necessary.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We speak your language, English or Spanish, and answer your questions without jargon, from the moment you walk in until we are done.' },
      { icon: 'clock', title: 'We tell you your deadlines', body: 'Each type of business has its own deadline. We tell you yours so you do not file late.' },
      { icon: 'idcard', title: 'With SSN or ITIN', body: 'We prepare your return whether you have a Social Security number or an ITIN. If you need an EIN, we help you apply for it.' },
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
          { text: 'Sole Proprietor return with Schedule C (business profit and loss)' },
          { text: 'Single-owner LLC and multi-member LLC returns, depending on how it is set up' },
          { text: 'S-Corp (Form 1120-S), partnership (Form 1065) and corporation (Form 1120) returns' },
          { text: 'Review of deductible business expenses: tools, vehicle, home office, advertising and more, as applicable' },
          { text: 'Self-employment tax calculation' },
          { text: '1099-NEC forms for the contractors you paid', href: '/en/taxes/1099-forms', description: 'If you paid contractors, we prepare the forms the IRS requires.' },
          { text: 'Your personal tax return, in the same visit', href: '/en/taxes/personal-tax-return', description: 'Your business income also goes through your personal return. We prepare them together.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something on this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Official ID and Social Security number or ITIN' },
          { text: 'Business EIN, if you have one' },
          { text: 'Summary of the year\'s income: sales, deposits and any 1099-NEC, 1099-K or 1099-MISC forms you received' },
          { text: 'List or receipts of business expenses: rent, materials, tools, insurance, advertising, gas or mileage' },
          { text: 'LLC or corporation documents, and the partnership agreement if there is more than one owner' },
          { text: 'Last year\'s tax return, if you have it' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who this service is for',
        items: [
          { text: 'Business owners who are Sole Proprietors, with or without formal registration' },
          { text: 'LLC owners, single-owner or with partners' },
          { text: 'Corporations, whether or not they are taxed as an S-Corp' },
          { text: 'People with an ITIN or a Social Security number' },
          { text: 'Those who are not sure yet which structure suits them: we explain it' },
        ],
      },
      {
        id: 'fechas', nav: 'Deadlines', title: 'Deadlines: March and April',
        intro: 'Not all businesses file by the same date. In general terms:',
        items: [
          { text: 'Sole Proprietor and single-owner LLC: filed with your personal return, with an April deadline' },
          { text: 'S-Corp and partnerships (LLC with partners): the deadline is March 15, one month before the personal one' },
          { text: 'Corporations (Form 1120) on a calendar year: the deadline is April 15' },
          { text: 'If you need more time, an extension exists, but it gives you more time to file, not to pay', href: '/en/taxes/tax-extension', description: 'We file Form 7004 for S-Corps, multi-member LLCs and corporations, or Form 4868 if your business goes on your personal return.' },
        ],
      },
      {
        id: 'no-cubre', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not represent you before the IRS, including in audits.' },
          { text: 'We do not represent you in collections: tax debts, payment plans or Offer in Compromise.' },
          { text: 'We do not represent you in IRS appeals.' },
          { text: 'We do not decide whether an LLC suits you or register your business for you.', href: '/en/business/llc-formation', description: 'If you have not registered your LLC yet, see how we help you prepare your registration with your information.' },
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
      { title: 'Bring your business numbers', body: 'Income, expenses and your documents. If you are not sure what you need, call us first and we will confirm it.' },
      { title: 'We prepare it and review it with you', body: 'We prepare your return and review it with you, explaining what every part means in plain language, in English or Spanish, before filing it with the IRS.' },
      { title: 'We give you your confirmation', body: 'You get confirmation that your return was filed, and we let you know which dates to keep in mind for next year.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: '1099-NEC forms', body: 'If you paid contractors, we prepare and file the forms the IRS requires.', href: '/en/taxes/1099-forms', image: { src: imgPersonales, alt: 'Tax forms, a calculator and a burgundy folder on a wooden desk' } },
      { title: 'Apply for your EIN', body: 'We help you prepare your EIN application for your business or LLC.',
        href: '/en/itin-ein/ein-application',
        image: { src: imgItin, alt: 'Person filling out a form next to a blue notebook, some keys and a burgundy backpack' } },
      { title: 'Tax guidance for your business', body: 'Guidance to organize your business and understand your tax obligations.', href: '/en/business/business-tax-advice', image: { src: imgNegocio, alt: 'Customer paying by card at the counter of a small shop' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    items: [
      { q: 'What is the difference between filing as a Sole Proprietor, LLC or S-Corp?', a: 'A Sole Proprietor and a single-owner LLC report the business profit on their personal return with Schedule C. An S-Corp, a corporation and a multi-member LLC file their own business return, in addition to each owner\'s personal return. We explain which one applies to your case.' },
      { q: 'When is my business tax return due?', a: 'For S-Corps and partnerships the deadline is March 15. For corporations on a calendar year it is April 15. For Sole Proprietors and single-owner LLCs it is the same as your personal return, in April. If you need more time, you can request an extension, which extends the time to file but not to pay.' },
      { q: 'What business expenses can I deduct?', a: 'Generally, the common and necessary expenses to run the business: materials, tools, advertising, insurance, rent, gas or mileage for a vehicle used for work, among others. What applies depends on your case and on having the receipts, and we review it with you.' },
      { q: 'What is self-employment tax and do I have to pay it?', a: 'It is the Social Security and Medicare tax paid by people who work for themselves. If your business had a profit, it is generally calculated along with your return. We explain how much it is and why.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
