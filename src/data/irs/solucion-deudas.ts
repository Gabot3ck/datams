import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/irs/datamultiservices-irs-solucion-deudas-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';
import imgAyudaIrs from '../../assets/images/megamenu/datamultiservices-ayuda-irs.webp';

const es: ServicePageContent = {
  title: "Solución de Deudas con el IRS | Las Vegas",
  description:
    "¿Debes impuestos al IRS? Revisamos tu deuda y te explicamos tus opciones en español: plan de pago, Offer in Compromise o cobro suspendido. Sin promesas falsas.",
  breadcrumbLabel: "Solución de Deudas con el IRS, en Español y Sin Compromiso",
  service: { name: 'Orientación sobre deudas con el IRS', serviceType: 'IRS tax debt guidance' },
  hero: {
    eyebrow: "Deudas con el IRS",
    heading: "Solución de Deudas con el IRS,",
    headingAccent: "en Español y Sin Compromiso",
    image: { src: heroImg, alt: 'Mujer sentada al atardecer revisando una carta en el patio, junto a su perro' },
    paragraphs: [
      'Deber impuestos al IRS da miedo, pero casi siempre hay más de un camino. Lo primero es saber cuánto debes de verdad y qué opciones tienes antes de decidir nada. Revisamos tu deuda contigo, en español, y te explicamos tus opciones con las ventajas y los límites de cada una.',
      'También te contamos lo que no te van a decir quienes prometen borrar tu deuda por centavos: el IRS acepta soluciones solo si calificas, y ningún preparador puede asegurar el resultado.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "deuda con el IRS",
    intro: 'Una mala decisión con una deuda del IRS sale cara. Entender tus opciones antes de actuar es lo que más te protege.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'support', title: 'Revisamos tu deuda contigo', body: 'Miramos cuánto debes, de qué años y qué cartas te llegaron, para que sepas dónde estás parado.' },
      { icon: 'language', title: 'Te explicamos tus opciones', body: 'Plan de pago, Offer in Compromise o cobro suspendido: qué es cada uno, quién califica y qué implica.' },
      { icon: 'afsp', title: 'Sin promesas falsas', body: 'No prometemos borrar ni reducir tu deuda. Te decimos con honestidad qué es realista en tu caso.' },
      { icon: 'clock', title: 'Te ayudamos a ponerte al día', body: 'Si tienes declaraciones atrasadas, las preparamos: el IRS casi nunca acepta una solución si faltan declaraciones.' },
      { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Te ayudamos tengas Social Security o ITIN Number.' },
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
          { text: 'Revisión de tu deuda contigo: cuánto debes, de qué años y qué avisos del IRS recibiste' },
          { text: 'Explicación de las tres opciones principales: plan de pago, Offer in Compromise y Currently Not Collectible' },
          { text: 'Te decimos cuál se parece más a tu situación y qué requisitos tendrías que cumplir' },
          { text: 'Declaraciones atrasadas: si te faltan años por declarar, las preparamos' },
          { text: 'Te ayudamos a preparar tu solicitud cuando decidas pedir un plan de pago o una de las otras opciones' },
          { text: 'Acuerdos de pago con el IRS', href: '/irs/acuerdos-pago', description: 'Si no puedes pagar todo de una vez, te explicamos cómo funciona un acuerdo y te ayudamos a preparar tu solicitud.' },
          { text: 'Cartas de cobranza del IRS', href: '/irs/resolucion-cartas', description: 'Si recibiste un CP14, un LT11 u otro aviso, te explicamos qué significa y qué plazo hay.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Todas las cartas y avisos del IRS sobre tu deuda' },
          { text: 'Tus declaraciones de los años que debes, y las de los años recientes' },
          { text: 'Identificación oficial y Social Security Number o ITIN Number' },
          { text: 'Comprobantes de tus ingresos y gastos mensuales: recibos de pago, renta, servicios, seguros' },
          { text: 'Estados de cuenta bancarios recientes' },
          { text: 'Comprobantes de pagos que ya hayas hecho al IRS' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que deben impuestos al IRS y no saben cuánto ni qué opciones tienen' },
          { text: 'Quienes recibieron avisos de saldo o de cobro' },
          { text: 'Quienes tienen años sin declarar y temen que se acumule una deuda' },
          { text: 'Quienes no pueden pagar toda su deuda de una vez' },
          { text: 'Personas con ITIN o con Social Security' },
        ],
      },
      {
        id: 'opciones', nav: 'Las tres opciones', title: 'Plan de pago, Offer in Compromise o Currently Not Collectible',
        intro: 'Las tres existen, pero sirven en situaciones muy distintas:',
        items: [
          { text: 'Plan de pago (Installment Agreement): pagas lo que debes en cuotas mensuales. Es la opción más común y la que más personas pueden pedir, y la deuda se paga completa con intereses y multas' },
          { text: 'Offer in Compromise (OIC): el IRS puede aceptar menos de lo que debes, pero solo si demuestras que no puedes pagar la deuda completa o si hay una duda real sobre si la debes. Exige estar al día con tus declaraciones, haber hecho tus pagos del año y dar detalle de tus ingresos, gastos y bienes. No todas las solicitudes se aceptan' },
          { text: 'Currently Not Collectible (CNC): el IRS suspende el cobro por un tiempo cuando pagar te dejaría sin cubrir tus gastos básicos. La deuda no desaparece, los intereses siguen y el IRS puede revisar tu situación y retomar el cobro' },
          { text: 'Cuidado con las promesas: si alguien te asegura que va a "borrar" o "reducir" tu deuda por centavos, o te cobra por adelantado una suma alta, desconfía. Que el IRS acepte o no una solicitud lo decide el IRS, no quien la prepara' },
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
          { text: 'No prometemos que el IRS acepte una solicitud, ni cuánto tardará en responder: lo decide el IRS.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tus papeles', body: 'Te atendemos por orden de llegada, también en la tarde y los sábados. Trae tus cartas del IRS y tus declaraciones.' },
      { title: 'Revisamos tu deuda contigo', body: 'Vemos cuánto debes, de qué años y qué avisos recibiste, para que sepas en qué punto estás.' },
      { title: 'Te explicamos tus opciones', body: 'Plan de pago, Offer in Compromise o cobro suspendido: te decimos cuál se parece a tu caso y qué implica.' },
      { title: 'Te ayudamos a preparar tu solicitud', body: 'Si decides pedir una de las opciones, te ayudamos a preparar los formularios y los documentos. La solicitud la presentas tú.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Acuerdos de pago con el IRS', body: 'Cómo funciona pagar en cuotas y cómo preparar tu solicitud.', href: '/irs/acuerdos-pago', image: { src: imgNegocio, alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' } },
      { title: 'Resolución de cartas del IRS', body: 'Te explicamos qué dice tu aviso de saldo o de cobro.', href: '/irs/resolucion-cartas', image: { src: imgAyudaIrs, alt: 'Manos sosteniendo una carta, con otros sobres, unos lentes y una taza vino sobre el mesón de una cocina' } },
      { title: 'Taxes personales', body: 'Si tienes años sin declarar, preparamos tus declaraciones atrasadas.', href: '/taxes/declaracion-personal', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Pueden reducir lo que debo al IRS?', a: 'No lo prometemos. Existe el Offer in Compromise, con el que el IRS puede aceptar menos de lo que debes, pero solo si calificas según tus ingresos, gastos y bienes, y no todas las solicitudes se aceptan. Revisamos tu deuda y te explicamos con honestidad si tiene sentido pedirlo.' },
      { q: '¿Qué pasa si no puedo pagar nada ahora?', a: 'Existe una opción llamada Currently Not Collectible: si pagar te dejaría sin cubrir tus gastos básicos, el IRS puede suspender el cobro por un tiempo. La deuda sigue existiendo, los intereses siguen corriendo y el IRS puede volver a revisar tu situación.' },
      { q: '¿Y si tengo años sin declarar?', a: 'Primero hay que presentar esas declaraciones: sin ellas, el IRS casi nunca acepta un plan de pago ni otra solución. Las preparamos con tus documentos o con las transcripciones de tus ingresos.' },
      { q: '¿Me pueden representar ante el IRS por mi deuda?', a: 'No. En deudas, acuerdos de pago y Offer in Compromise no te representamos. Te explicamos tus opciones y te ayudamos a preparar tu solicitud, y la presentas tú. Si necesitas que alguien te represente, hay que acudir a un abogado de impuestos o a un Enrolled Agent.' },
      { q: '¿La primera revisión tiene algún compromiso?', a: 'No te comprometes a contratar nada por venir a revisar tu caso y escuchar tus opciones. Te decimos el precio antes de empezar cualquier trabajo.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "IRS Tax Debt Help | Las Vegas",
  description:
    "Owe the IRS? We review your debt and explain your options in English or Spanish: payment plan, Offer in Compromise or collection paused. No false promises.",
  breadcrumbLabel: "IRS Tax Debt Help in English or Spanish, No Obligation",
  service: { name: 'IRS tax debt guidance', serviceType: 'IRS tax debt guidance' },
  hero: {
    eyebrow: "IRS tax debt",
    heading: "IRS Tax Debt Help",
    headingAccent: "in English or Spanish, No Obligation",
    image: { src: heroImg, alt: 'Woman seated at sunset reviewing a letter on the patio, next to her dog' },
    paragraphs: [
      "Owing taxes to the IRS is scary, but there is almost always more than one path. The first step is to know how much you really owe and what options you have before you decide anything. We review your debt with you, in English or Spanish, and explain your options with the advantages and limits of each one.",
      "We also tell you what those who promise to wipe out your debt for pennies won't: the IRS accepts solutions only if you qualify, and no preparer can promise the result.",
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "IRS tax debt",
    intro: 'A bad decision about an IRS debt is expensive. Understanding your options before you act is what protects you most.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'price', title: 'Clear price before we start', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'support', title: 'We review your debt with you', body: 'We look at how much you owe, for which years and which letters you received, so you know where you stand.' },
      { icon: 'language', title: 'We explain your options', body: 'Payment plan, Offer in Compromise or collection suspended: what each one is, who qualifies and what it involves.' },
      { icon: 'afsp', title: 'No false promises', body: "We don't promise to erase or reduce your debt. We tell you honestly what is realistic in your case." },
      { icon: 'clock', title: 'We help you catch up', body: 'If you have unfiled tax returns, we prepare them: the IRS almost never accepts a solution when returns are missing.' },
      { icon: 'idcard', title: 'With SSN or ITIN', body: 'We help you whether you have a Social Security number or an ITIN.' },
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
          { text: 'A review of your debt with you: how much you owe, for which years and which IRS notices you received' },
          { text: 'An explanation of the three main options: payment plan, Offer in Compromise and Currently Not Collectible' },
          { text: 'We tell you which one looks most like your situation and what requirements you would need to meet' },
          { text: 'Unfiled tax returns: if you have years left to file, we prepare them' },
          { text: 'We help you prepare your request when you decide to ask for a payment plan or one of the other options' },
          { text: 'IRS payment plans', href: '/en/irs/payment-plans', description: "If you can't pay everything at once, we explain how a payment plan works and help you prepare your request." },
          { text: 'IRS collection letters', href: '/en/irs/irs-letters', description: 'If you received a CP14, an LT11 or another notice, we explain what it means and what deadline there is.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'All the IRS letters and notices about your debt' },
          { text: 'Your tax returns for the years you owe, and for recent years' },
          { text: 'Official ID and Social Security number or ITIN' },
          { text: 'Proof of your monthly income and expenses: pay stubs, rent, utilities, insurance' },
          { text: 'Recent bank statements' },
          { text: 'Proof of payments you have already made to the IRS' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who this service is for',
        items: [
          { text: 'People who owe taxes to the IRS and do not know how much or what options they have' },
          { text: 'People who received balance due or collection notices' },
          { text: 'People with years left to file who fear a debt is building up' },
          { text: "People who can't pay all their debt at once" },
          { text: 'People with an ITIN or a Social Security number' },
        ],
      },
      {
        id: 'opciones', nav: 'The three options', title: 'Payment plan, Offer in Compromise or Currently Not Collectible',
        intro: 'All three exist, but they fit very different situations:',
        items: [
          { text: 'Payment plan (installment agreement): you pay what you owe in monthly installments. It is the most common option and the one most people can ask for, and the debt is paid in full with interest and penalties' },
          { text: 'Offer in Compromise (OIC): the IRS may accept less than you owe, but only if you show you cannot pay the full debt or there is a real doubt about whether you owe it. It requires being current on your tax returns, having made your payments for the year and giving details of your income, expenses and assets. Not all requests are accepted' },
          { text: 'Currently Not Collectible (CNC): the IRS suspends collection for a time when paying would leave you unable to cover your basic expenses. The debt does not go away, interest keeps running and the IRS may review your situation and resume collection' },
          { text: 'Watch out for promises: if someone assures you they will "erase" or "reduce" your debt for pennies, or charges you a large sum up front, be suspicious. Whether the IRS accepts a request is up to the IRS, not whoever prepares it' },
        ],
      },
      {
        id: 'no-cubre', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We prefer that you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'With the IRS, we only assist you in audits of returns we prepared.' },
          { text: 'We do not represent you in collections: tax debts, payment plans or Offer in Compromise.' },
          { text: 'We do not represent you in IRS appeals.' },
          { text: 'We do not promise that the IRS will accept a request, or how long it will take to respond: the IRS decides.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your papers', body: 'Walk-ins welcome, first come, first served, including evenings and Saturdays. Bring your IRS letters and your tax returns.' },
      { title: 'We review your debt with you', body: 'We look at how much you owe, for which years and which notices you received, so you know where you stand.' },
      { title: 'We explain your options', body: 'Payment plan, Offer in Compromise or collection suspended: we tell you which one looks like your case and what it involves.' },
      { title: 'We help you prepare your request', body: 'If you decide to ask for one of the options, we help you prepare the forms and documents. You submit the request yourself.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'IRS payment plans', body: 'How paying in installments works and how to prepare your request.', href: '/en/irs/payment-plans', image: { src: imgNegocio, alt: 'Receipt, tablet with charts and papers on a workshop workbench' } },
      { title: 'IRS letter help', body: 'We explain what your balance due or collection notice says.', href: '/en/irs/irs-letters', image: { src: imgAyudaIrs, alt: 'Hands holding a letter, with other envelopes, glasses and a wine-colored mug on a kitchen counter' } },
      { title: 'Personal taxes', body: 'If you have unfiled years, we prepare your past-due tax returns.', href: '/en/taxes/personal-tax-return', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'Can you reduce what I owe the IRS?', a: "We don't promise that. There is the Offer in Compromise, where the IRS may accept less than you owe, but only if you qualify based on your income, expenses and assets, and not all requests are accepted. We review your debt and honestly explain whether it makes sense to ask for it." },
      { q: "What happens if I can't pay anything right now?", a: 'There is an option called Currently Not Collectible: if paying would leave you unable to cover your basic expenses, the IRS may suspend collection for a time. The debt still exists, interest keeps running and the IRS may review your situation again.' },
      { q: 'What if I have years I never filed?', a: 'Those tax returns have to be filed first: without them, the IRS almost never accepts a payment plan or any other solution. We prepare them with your documents or with your income transcripts.' },
      { q: 'Can you represent me before the IRS for my tax debt?', a: 'No. For tax debts, payment plans and Offer in Compromise we do not represent you. We explain your options and help you prepare your request, and you submit it yourself. If you need someone to represent you, you will need to go to a tax attorney or an Enrolled Agent.' },
      { q: 'Does the first review commit me to anything?', a: 'You are not committing to hire anything by coming in to review your case and hear your options. We tell you the price before starting any work.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
