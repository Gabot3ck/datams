import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/banners/datamultiservices-ayuda-irs-nevada-2d.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgIrs from '../../assets/images/megamenu/datamultiservices-ayuda-irs.webp';
import imgAsesor from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import imgPersonales from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';

const es: ServicePageContent = {
  title: "Ayuda con el IRS en Español | Las Vegas",
  description:
    "Ayuda con el IRS en español en Las Vegas: cartas, verificación de identidad, auditorías, deudas y acuerdos de pago. Te explicamos qué dice y tus opciones.",
  breadcrumbLabel: "Ayuda con el IRS en Español en Las Vegas",
  service: { name: 'Ayuda con el IRS', serviceType: 'IRS assistance' },
  hero: {
    eyebrow: 'Ayuda con el IRS',
    heading: 'Ayuda con el IRS en Español',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: "Asesora con saco negro señalando con una pluma la carta que sostiene un hombre, sentado junto a su pareja frente al escritorio" },
    imagePosition: "object-[40%_50%]",
    paragraphs: [
      'Recibir un sobre del IRS asusta, sobre todo cuando está en inglés y trae una fecha límite. Antes de pagar o de contestar, lo primero es entender qué te están pidiendo. Te leemos la carta contigo, en español, y te explicamos qué significa y qué opciones tienes.',
      'Ayudamos con cartas y avisos, verificación de identidad, auditorías, deudas, acuerdos de pago, reembolsos retenidos y transcripciones. Y te decimos con claridad qué sí podemos hacer ante el IRS y qué no, para que no pierdas tiempo ni dinero.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué confiar en nosotros",
    headingAccent: "con tu carta del IRS",
    intro: 'No tienes que adivinar por dónde empezar. Revisamos tu carta contigo y te decimos qué sigue.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'language', title: 'Revisamos tu carta, en español', body: 'Te explicamos qué dice, qué te piden y hasta cuándo, sin tecnicismos.' },
      { icon: 'support', title: 'Te explicamos tus opciones', body: 'Casi todos los casos tienen más de un camino. Te contamos cuáles son y qué implica cada uno.' },
      { icon: 'afsp', title: 'Con AFSP y con límites claros', body: 'Preparadores que completaron el Annual Filing Season Program del IRS. Te decimos qué podemos hacer ante el IRS y qué no.' },
      { icon: 'clock', title: 'Te ayudamos con los plazos', body: 'Casi todas las cartas traen una fecha límite. La buscamos contigo para que sepas cuánto tiempo tienes.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Trae tu carta y te atendemos por orden de llegada, también en la tarde y los sábados.' },
    ],
  },
  includes: {
    eyebrow: "Antes de venir",
    heading: "Todo lo que incluye",
    headingAccent: "la ayuda con el IRS",
    groups: [
      {
        id: 'servicios', nav: 'Ayuda con el IRS', title: 'Ayuda con el IRS',
        intro: 'Elige el tema que se parece más a tu carta o a tu situación. Si no estás seguro, llámanos o ven a la oficina y lo revisamos juntos.',
        items: [
          { text: 'Resolución de cartas del IRS', href: '/irs/resolucion-cartas', description: 'Te explicamos qué dice tu carta (CP2000, CP14, LT11, CP49 y otras), qué plazo tienes y qué opciones hay.' },
          { text: 'Verificación de identidad del IRS', href: '/irs/verificacion-identidad', description: 'Si te llegó una carta 5071C, 4883C o 5747C, o crees que alguien usó tu número, te guiamos paso a paso.' },
          { text: 'Auditorías con el IRS', href: '/irs/auditorias', description: 'Si preparamos tu declaración, te representamos ante el IRS en la auditoría. Si no, te ayudamos a entender la carta y a ordenar tus documentos.' },
          { text: 'Solución de deudas con el IRS', href: '/irs/solucion-deudas', description: 'Revisamos tu deuda y te explicamos tus opciones: plan de pago, Offer in Compromise o cobro suspendido.' },
          { text: 'Acuerdos de pago con el IRS', href: '/irs/acuerdos-pago', description: 'Si no puedes pagar todo de una vez, te explicamos cómo funciona un acuerdo y te ayudamos a preparar tu solicitud.' },
          { text: 'Seguimiento de tu reembolso', href: '/taxes/seguimiento-reembolso', description: 'Si ya declaraste y tu reembolso no llega, te ayudamos a rastrearlo con el IRS.' },
          { text: 'Transcripciones del IRS', href: '/irs/transcripciones', description: 'Copias oficiales de tu cuenta y de tus declaraciones, para un préstamo, un trámite de inmigración o la ayuda financiera para estudiar.' },
        ],
      },
      {
        id: 'caso', nav: '¿Cuál es tu caso?', title: '¿Cuál es tu caso?',
        intro: 'Según lo que dice tu carta o lo que te está pasando, empieza por aquí:',
        items: [
          { text: 'Tu carta dice CP2000, CP14, LT11 o CP49', href: '/irs/resolucion-cartas', description: 'Avisos de ajuste, de saldo adeudado, de embargo o de reembolso aplicado a una deuda.' },
          { text: 'Tu carta dice 5071C, 4883C o 5747C', href: '/irs/verificacion-identidad', description: 'El IRS necesita confirmar que eres tú antes de procesar tu declaración.' },
          { text: 'El IRS va a revisar tu declaración', href: '/irs/auditorias', description: 'Auditoría por correspondencia, en oficina o de campo.' },
          { text: 'Debes al IRS y no puedes pagar todo', href: '/irs/solucion-deudas', description: 'Primero entender tus opciones; después, si conviene, un acuerdo de pago.' },
          { text: 'Necesitas una copia oficial de tu cuenta del IRS', href: '/irs/transcripciones', description: 'Transcripciones de cuenta, de declaración y de ingresos reportados.' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué traer a tu primera visita',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'La carta o el aviso completo, con todas las páginas y el sobre si lo tienes' },
          { text: 'Tu declaración del año al que se refiere la carta' },
          { text: 'Tus W-2, 1099 y otros documentos de ingresos de ese año' },
          { text: 'Identificación oficial y Social Security Number o ITIN Number' },
          { text: 'Comprobantes de pagos que hayas hecho al IRS y cartas anteriores sobre el mismo tema' },
          { text: 'No envíes originales al IRS: manda copias y guarda el comprobante de envío' },
        ],
      },
      {
        id: 'quien', nav: 'Quién puede usar este servicio', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que recibieron una carta, un aviso o una llamada del IRS y no entienden qué dice' },
          { text: 'Quienes deben impuestos de años anteriores y no saben cómo ponerse al día' },
          { text: 'Quienes necesitan comprobar sus ingresos o su historial ante el IRS' },
          { text: 'Quienes crean que alguien usó su número de Social Security o ITIN' },
          { text: 'Personas con ITIN o con Social Security' },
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
          { text: 'No prometemos resultados: lo que acepte o resuelva el IRS, y cuándo, lo decide el IRS.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu carta', body: 'Sin cita: te atendemos por orden de llegada. Trae el sobre y todas las páginas.' },
      { title: 'Te explicamos qué dice', body: 'Leemos la carta contigo, en español, y te decimos qué te piden, hasta cuándo y qué opciones tienes.' },
      { title: 'Tú decides el siguiente paso', body: 'Te decimos qué podemos hacer nosotros y qué te toca hacer a ti ante el IRS, con fechas y documentos claros.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Lo que más nos consultan",
    heading: "Los temas del IRS que",
    headingAccent: "más nos consultan",
    cards: [
      { title: 'Resolución de cartas del IRS', body: 'Te explicamos qué dice tu carta y qué hacer, paso a paso.', href: '/irs/resolucion-cartas', image: { src: imgIrs, alt: 'Manos sosteniendo una carta, con otros sobres, unos lentes y una taza vino sobre el mesón de una cocina' } },
      { title: 'Auditorías con el IRS', body: 'Si preparamos tu declaración, te representamos. Si no, te ayudamos a ordenar tus documentos.', href: '/irs/auditorias', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" } },
      { title: 'Solución de deudas con el IRS', body: 'Revisamos tu deuda y te explicamos tus opciones.', href: '/irs/solucion-deudas', image: { src: imgPersonales, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: 'Recibí una carta del IRS. ¿Qué hago primero?', a: 'No la ignores y no pagues ni contestes sin entenderla. Busca el código arriba a la derecha (por ejemplo CP2000 o CP14) y la fecha límite impresa. Con eso sabes de qué se trata y cuánto tiempo tienes. Trae la carta completa y la revisamos contigo.' },
      { q: '¿Pueden hablar con el IRS por mí?', a: 'Solo en auditorías de declaraciones que preparamos nosotros y con tu autorización por escrito. En deudas, acuerdos de pago, Offer in Compromise y apelaciones no te representamos: te explicamos tus opciones y te ayudamos a preparar tus documentos, y la gestión ante el IRS la haces tú.' },
      { q: '¿Cómo sé si una carta del IRS es verdadera?', a: 'El IRS casi siempre inicia el contacto por carta, no por mensaje de texto, correo ni redes sociales. Si te piden pagar con tarjetas de regalo o por transferencia a una persona, es una estafa. Trae la carta y te ayudamos a confirmar que es real antes de que des cualquier dato.' },
      { q: '¿Cuánto tiempo tengo para responder?', a: 'Depende del tipo de carta. La fecha límite está impresa en la propia carta, y casi siempre son semanas, no meses. Si necesitas más tiempo, a veces se puede pedir, pero hay que hacerlo antes de que venza el plazo.' },
      { q: '¿Cuánto cuesta la ayuda?', a: 'Depende de tu caso. Te decimos el precio antes de empezar, según lo que haya que hacer.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "IRS Help in Las Vegas | Letters, Audits & Debt",
  description:
    "IRS help in Las Vegas: letters, identity verification, audits, tax debt and payment plans. We explain what it says and your options, in English or Spanish.",
  breadcrumbLabel: "IRS Help in Las Vegas",
  service: { name: 'IRS help', serviceType: 'IRS assistance' },
  hero: {
    eyebrow: 'IRS help',
    heading: 'IRS Help',
    headingAccent: 'in Las Vegas',
    image: { src: heroImg, alt: "Advisor in a black blazer pointing with a pen at the letter a man is holding, seated next to his partner at the desk" },
    imagePosition: "object-[40%_50%]",
    paragraphs: [
      'Getting an envelope from the IRS is scary, especially when it has a deadline and you are not sure what it says. Before you pay or reply, the first step is to understand what they are asking for. We read the letter with you, in English or Spanish, and explain what it means and what options you have.',
      'We help with letters and notices, identity verification, audits, tax debts, payment plans, held refunds and transcripts. And we tell you clearly what we can and cannot do with the IRS, so you do not lose time or money.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why trust us",
    headingAccent: "with your IRS letter",
    intro: "You don't have to guess where to start. We review your letter with you and tell you what comes next.",
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'price', title: 'Clear price before we start', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'language', title: 'We review your letter, in English or Spanish', body: 'We explain what it says, what they are asking for and by when, without jargon.' },
      { icon: 'support', title: 'We explain your options', body: 'Most cases have more than one path. We tell you what they are and what each one involves.' },
      { icon: 'afsp', title: 'AFSP and clear limits', body: 'Preparers who completed the IRS Annual Filing Season Program (AFSP). We tell you what we can do with the IRS and what we cannot.' },
      { icon: 'clock', title: 'We help you with deadlines', body: 'Almost every letter has a deadline. We find it with you so you know how much time you have.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Bring your letter and we see you on a first come, first served basis, including evenings and Saturdays.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "in IRS help",
    groups: [
      {
        id: 'servicios', nav: 'IRS help', title: 'IRS help',
        intro: 'Choose the topic that looks most like your letter or your situation. If you are not sure, call us or come to the office and we will review it together.',
        items: [
          { text: 'IRS letter help', href: '/en/irs/irs-letters', description: 'We explain what your letter says (CP2000, CP14, LT11, CP49 and others), what deadline you have and what options there are.' },
          { text: 'IRS identity verification', href: '/en/irs/identity-verification', description: 'If you got a 5071C, 4883C or 5747C letter, or you think someone used your number, we guide you step by step.' },
          { text: 'IRS audits', href: '/en/irs/audits', description: 'If we prepared your return, we represent you before the IRS in the audit. If not, we help you understand the letter and organize your documents.' },
          { text: 'IRS tax debt help', href: '/en/irs/tax-debt-resolution', description: 'We review your debt and explain your options: payment plan, Offer in Compromise or collection suspended.' },
          { text: 'IRS payment plans', href: '/en/irs/payment-plans', description: "If you can't pay everything at once, we explain how a payment plan works and help you prepare your request." },
          { text: 'Refund tracking', href: '/en/taxes/refund-tracking', description: "If you already filed and your refund hasn't arrived, we help you track it with the IRS." },
          { text: 'IRS transcripts', href: '/en/irs/irs-transcripts', description: 'Official copies of your account and your returns, for a loan, an immigration process or financial aid for school.' },
        ],
      },
      {
        id: 'caso', nav: "What's your case?", title: "What's your case?",
        intro: 'Depending on what your letter says or what is happening to you, start here:',
        items: [
          { text: 'Your letter says CP2000, CP14, LT11 or CP49', href: '/en/irs/irs-letters', description: 'Notices of adjustment, balance due, levy or a refund applied to a debt.' },
          { text: 'Your letter says 5071C, 4883C or 5747C', href: '/en/irs/identity-verification', description: 'The IRS needs to confirm it is you before processing your return.' },
          { text: 'The IRS is going to review your tax return', href: '/en/irs/audits', description: 'Correspondence, office or field audit.' },
          { text: "You owe the IRS and can't pay everything", href: '/en/irs/tax-debt-resolution', description: 'First understand your options; then, if it makes sense, a payment plan.' },
          { text: 'You need an official copy of your IRS account', href: '/en/irs/irs-transcripts', description: 'Account, return and reported income transcripts.' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What to bring to your first visit',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'The complete letter or notice, with all the pages and the envelope if you have it' },
          { text: 'Your tax return for the year the letter refers to' },
          { text: 'Your W-2s, 1099s and other income documents for that year' },
          { text: 'Official ID and Social Security number or ITIN' },
          { text: 'Proof of payments you made to the IRS and earlier letters about the same issue' },
          { text: "Don't send originals to the IRS: send copies and keep the proof of mailing" },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who received a letter, a notice or a call from the IRS and do not understand what it says' },
          { text: 'People who owe taxes from earlier years and do not know how to catch up' },
          { text: 'People who need to prove their income or their history to the IRS' },
          { text: 'People who think someone used their Social Security number or ITIN' },
          { text: 'People with an ITIN or a Social Security number' },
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
          { text: 'We do not promise results: what the IRS accepts or resolves, and when, is up to the IRS.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your letter', body: 'No appointment needed: walk-ins welcome, first come, first served. Bring the envelope and all the pages.' },
      { title: 'We explain what it says', body: 'We read the letter with you, in English or Spanish, and tell you what they are asking for, by when and what options you have.' },
      { title: 'You decide the next step', body: 'We tell you what we can do and what you will need to do with the IRS, with clear dates and documents.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Most requested",
    heading: "The IRS topics people",
    headingAccent: "ask us about most",
    cards: [
      { title: 'IRS letter help', body: 'We explain what your letter says and what to do, step by step.', href: '/en/irs/irs-letters', image: { src: imgIrs, alt: 'Hands holding a letter, with other envelopes, glasses and a wine-colored mug on a kitchen counter' } },
      { title: 'IRS audits', body: 'If we prepared your return, we represent you. If not, we help you organize your documents.', href: '/en/irs/audits', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a dark blazer, smiling in the office" } },
      { title: 'IRS tax debt help', body: 'We review your debt and explain your options.', href: '/en/irs/tax-debt-resolution', image: { src: imgPersonales, alt: 'Tax forms, calculator and a wine-colored folder on a wooden desk' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'I got a letter from the IRS. What do I do first?', a: "Don't ignore it, and don't pay or reply before you understand it. Look for the code at the top right (for example CP2000 or CP14) and the deadline printed on it. That tells you what it is about and how much time you have. Bring the complete letter and we will review it with you." },
      { q: 'Can you talk to the IRS for me?', a: 'Only in audits of returns we prepared, and with your written authorization. For tax debts, payment plans, Offer in Compromise and appeals we do not represent you: we explain your options and help you prepare your documents, and you handle the IRS yourself.' },
      { q: 'How do I know if an IRS letter is real?', a: 'The IRS almost always starts contact by mail, not by text message, email or social media. If someone asks you to pay with gift cards or by transfer to a person, it is a scam. Bring the letter and we will help you confirm it is real before you share any information.' },
      { q: 'How long do I have to respond to an IRS letter?', a: 'It depends on the type of letter. The deadline is printed on the letter itself, and it is almost always weeks, not months. If you need more time, sometimes you can ask for it, but you have to do it before the deadline passes.' },
      { q: 'How much does IRS help cost?', a: 'It depends on your case. We tell you the price before we start, based on what needs to be done.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
