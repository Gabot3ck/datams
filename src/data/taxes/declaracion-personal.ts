import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgItin from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';
import imgIrs from '../../assets/images/megamenu/datamultiservices-ayuda-irs.webp';

const es: ServicePageContent = {
  title: "Declaración de Impuestos Personales | Las Vegas",
  description:
    "Declaramos tus impuestos personales en español, revisando cada deducción para tu reembolso máximo. Precio fijo, sin letras chiquitas. Ven sin cita.",
  breadcrumbLabel: "Declaración de Impuestos Personales en Las Vegas",
  service: { name: 'Declaración de impuestos personales', serviceType: 'Personal tax preparation' },
  hero: {
    eyebrow: "Taxes personales",
    heading: "Declaración de Impuestos Personales",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Formularios de impuestos personales y calculadora sobre un escritorio' },
    paragraphs: [
      'Tu declaración de impuestos personales es la base de todo lo demás: tu reembolso, tu historial con el IRS, e incluso documentación que más adelante puedes necesitar para otros trámites (como inmigración o un préstamo). Por eso la hacemos con calma, revisando cada detalle contigo, no como un formulario que se llena rápido y se manda.',
      'Trabajamos con declaraciones federales y estatales, para individuos y familias: tengas W-2, seas contratista independiente (1099), o declares con ITIN Number.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "declaración personal",
    intro: 'Tu declaración es la base de tu historial con el IRS. Por eso la hacemos con calma, en español y contigo al lado.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices revisando una declaración con un cliente" },
    items: [
      { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni "depende de cómo salga".' },
      { icon: 'afsp', title: 'Revisión humana de cada declaración', body: 'Una persona la revisa antes de enviarla. No es solo un software automático.' },
      { icon: 'support', title: 'Te explicamos el resultado', body: 'No solo te entregamos un papel con números: te explicamos qué significa cada línea.' },
      { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y respondemos tus dudas sin tecnicismos, desde que llegas hasta que terminamos.' },
      { icon: 'clock', title: 'Seguimos contigo después', body: 'Si el IRS te escribe, si tu reembolso se retrasa, si necesitas una copia el próximo año, seguimos siendo tu punto de contacto.' },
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
          { text: 'Declaración federal (IRS) y estatal, según donde hayas trabajado' },
          { text: 'Declaración para individuos, parejas (married filing jointly/separately) y familias con dependientes' },
          { text: 'Revisión de todas las deducciones y créditos que te correspondan según tu situación' },
          { text: 'Declaración para quienes usan ITIN Number en lugar de Social Security' },
          { text: 'Declaración para ingresos por contrato (1099) o trabajo independiente' },
          { text: 'Declaraciones en todos los estados', href: '/taxes/todos-los-estados', description: '¿Trabajaste en más de un estado? Las preparamos en la misma visita.' },
          { text: 'Seguimiento de tu reembolso', href: '/taxes/seguimiento-reembolso', description: 'Si tu reembolso se retrasa, te ayudamos a rastrearlo con el IRS.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Identificación oficial (tuya y de tu cónyuge si declaran juntos)' },
          { text: 'Social Security Number o ITIN Number (tuyo y de cada dependiente)' },
          { text: 'Formularios W-2 de cada trabajo, o 1099 si trabajaste por contrato' },
          { text: 'Declaración del año anterior (si la tienes)' },
          { text: 'Comprobante de gastos relacionados con deducciones (renta si trabajas desde casa, gastos médicos importantes, donaciones, etc., según aplique)' },
          { text: 'Información de cuenta bancaria si quieres tu reembolso por depósito directo' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que tuvieron ingresos en Estados Unidos durante el año' },
          { text: 'Empleados con W-2, de uno o de varios trabajos' },
          { text: 'Contratistas independientes con 1099' },
          { text: 'Personas con ITIN en lugar de Social Security (y si no lo tienes, te ayudamos a solicitarlo)' },
          { text: 'Individuos, parejas y familias con dependientes' },
        ],
      },
      {
        id: 'no-cubre', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Para que sepas qué esperar, esto queda fuera de este servicio.',
        items: [
          { text: 'Los taxes de negocio y de LLC son un servicio aparte.' },
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'Ante el IRS solo te acompañamos en auditorías de declaraciones que nosotros preparamos.' },
          { text: 'No representamos en cobranza (deudas, planes de pago u Offer in Compromise) ni en apelaciones.' },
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
      { title: 'Trae tus documentos', body: 'Si no sabes bien qué necesitas, llámanos antes de venir y te lo confirmamos, para que no hagas el viaje en vano.' },
      { title: 'Preparamos y revisamos contigo', body: 'Preparamos tu declaración y la revisamos contigo, explicándote en español qué significa cada línea, antes de enviarla al IRS.' },
      { title: 'Te damos tu comprobante', body: 'Recibes un comprobante de que quedó presentada, y si elegiste depósito directo, te explicamos cuándo esperar tu reembolso.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Taxes de negocio', body: 'Declaración para tu negocio o LLC, con atención aparte de tus impuestos personales.', href: '/taxes/declaracion-negocio', image: { src: imgNegocio, alt: 'Documentos contables de un pequeño negocio sobre un escritorio' } },
      { title: 'Solicitar tu ITIN', body: 'Te ayudamos a preparar tu solicitud de ITIN si aún no tienes Social Security.', href: '/itin-ein/solicitar-itin', image: { src: imgItin, alt: 'Documentos para la solicitud de ITIN sobre una mesa' } },
      { title: 'Ayuda con el IRS', body: 'Te ayudamos a entender las cartas del IRS y qué te piden hacer.', href: '/irs/', image: { src: imgIrs, alt: 'Carta del IRS sobre una mesa junto a una taza de café' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: 'Asesora respondiendo preguntas de un cliente en la oficina' },
    items: [
      { q: '¿Puedo declarar si trabajé en más de un estado este año?', a: 'Sí, preparamos declaraciones de todos los estados donde hayas trabajado, en una sola visita.' },
      { q: '¿Qué pasa si soy contratista independiente (1099) y no empleado?', a: 'También te ayudamos. La declaración de ingresos 1099 tiene reglas distintas a un W-2, y te explicamos qué te corresponde declarar.' },
      { q: '¿Cuánto tiempo tarda mi reembolso después de declarar?', a: 'El tiempo lo determina el IRS, no nosotros, pero si pasa más tiempo del esperado, te ayudamos con el seguimiento de tu reembolso.' },
      { q: '¿Necesito sacar mi ITIN antes de poder declarar?', a: 'Si no tienes Social Security ni ITIN todavía, podemos ayudarte a solicitar tu ITIN como parte del mismo proceso.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Personal Tax Return Preparation | Las Vegas",
  description:
    "Personal tax returns in Las Vegas, in English or Spanish. We review every deduction for your maximum refund. Flat price. Walk in, no appointment needed.",
  breadcrumbLabel: "Personal Tax Return in Las Vegas",
  service: { name: 'Personal tax return', serviceType: 'Personal tax preparation' },
  hero: {
    eyebrow: "Personal taxes",
    heading: "Personal Tax Return",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Personal tax forms and a calculator on a desk' },
    paragraphs: [
      'Your personal tax return is the foundation of everything else: your refund, your history with the IRS, and even documentation you may need later for other procedures (like immigration or a loan). That is why we take our time and go over every detail with you, instead of filling out a form quickly and sending it in.',
      'We prepare federal and state returns for individuals and families: whether you have a W-2, you are an independent contractor (1099), or you file with an ITIN.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "personal tax return",
    intro: 'Your return is the foundation of your history with the IRS. That is why we take our time, in plain language, with you right beside us.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor reviewing a tax return with a client" },
    items: [
      { icon: 'price', title: 'Flat price based on your situation', body: 'We tell you the cost before we start. We do not charge by the hour or "depends on how it turns out".' },
      { icon: 'afsp', title: 'Every return reviewed by a real person', body: 'A person reviews it before it is filed. It is not just automatic software.' },
      { icon: 'support', title: 'We explain your result', body: 'We do not just hand you a paper with numbers: we explain what every line means.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We speak your language, English or Spanish, and answer your questions without jargon, from the moment you walk in until we are done.' },
      { icon: 'clock', title: 'We stay with you afterward', body: 'If the IRS writes to you, if your refund is delayed, if you need a copy next year, we are still your point of contact.' },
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
          { text: 'Federal (IRS) and state return, depending on where you worked' },
          { text: 'Returns for individuals, couples (married filing jointly/separately) and families with dependents' },
          { text: 'Review of all the deductions and credits that apply to your situation' },
          { text: 'Returns for people who use an ITIN instead of a Social Security number' },
          { text: 'Returns for contract income (1099) or self-employment' },
          { text: 'Tax returns in all states', href: '/en/taxes/all-states', description: 'Did you work in more than one state? We prepare them in the same visit.' },
          { text: 'Refund tracking', href: '/en/taxes/refund-tracking', description: 'If your refund is delayed, we help you track it with the IRS.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something on this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Official ID (yours and your spouse\'s if you file together)' },
          { text: 'Social Security number or ITIN (yours and each dependent\'s)' },
          { text: 'W-2 forms from every job, or 1099 forms if you worked as a contractor' },
          { text: 'Last year\'s tax return (if you have it)' },
          { text: 'Receipts for expenses related to deductions (rent if you work from home, major medical expenses, donations, etc., as applicable)' },
          { text: 'Bank account information if you want your refund by direct deposit' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who this service is for',
        items: [
          { text: 'People who had income in the United States during the year' },
          { text: 'Employees with a W-2, from one or several jobs' },
          { text: 'Independent contractors with a 1099' },
          { text: 'People with an ITIN instead of a Social Security number (and if you do not have one, we help you apply)' },
          { text: 'Individuals, couples and families with dependents' },
        ],
      },
      {
        id: 'no-cubre', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'So you know what to expect, this is outside of this service.',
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
      { title: 'Visit our office', body: 'No appointment needed: walk-ins welcome, first come, first served.' },
      { title: 'Bring your documents', body: 'If you are not sure what you need, call us before you come and we will confirm it, so you do not make the trip for nothing.' },
      { title: 'We prepare it and review it with you', body: 'We prepare your return and review it with you, explaining what every line means in plain language, in English or Spanish, before filing it with the IRS.' },
      { title: 'We give you your confirmation', body: 'You get confirmation that your return was filed, and if you chose direct deposit, we explain when to expect your refund.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Business taxes', body: 'A return for your business or LLC, handled separately from your personal taxes.', href: '/en/taxes/business-tax-return', image: { src: imgNegocio, alt: 'Small business accounting documents on a desk' } },
      { title: 'Apply for your ITIN', body: 'We help you prepare your ITIN application if you do not have a Social Security number yet.',
        href: '/itin-ein/solicitar-itin', // TODO EN: /en/itin-ein/itin-application
        image: { src: imgItin, alt: 'Documents for an ITIN application on a table' } },
      { title: 'IRS help', body: 'We help you understand IRS letters and what they ask you to do.',
        href: '/irs/', // TODO EN: /en/irs/
        image: { src: imgIrs, alt: 'IRS letter on a table next to a cup of coffee' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: 'Advisor answering a client\'s questions at the office' },
    items: [
      { q: 'Can I file if I worked in more than one state this year?', a: 'Yes, we prepare returns for every state where you worked, in a single visit.' },
      { q: 'What if I am an independent contractor (1099) and not an employee?', a: 'We help you too. Reporting 1099 income has different rules than a W-2, and we explain what you need to report.' },
      { q: 'How long does my refund take after I file?', a: 'The timing is set by the IRS, not by us, but if it takes longer than expected, we help you track your refund.' },
      { q: 'Do I need to get my ITIN before I can file?', a: 'If you do not have a Social Security number or an ITIN yet, we can help you apply for your ITIN as part of the same process.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
