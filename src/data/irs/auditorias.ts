import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/irs/datamultiservices-irs-auditorias-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgAyudaIrs from '../../assets/images/megamenu/datamultiservices-ayuda-irs.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgPersonales from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';

const es: ServicePageContent = {
  title: "Auditoría del IRS en Español | Las Vegas",
  description:
    "¿Te llegó una auditoría del IRS? Te acompañamos en español. Si preparamos tu declaración, te representamos ante el IRS.",
  breadcrumbLabel: "Auditoría del IRS en Las Vegas: Te Acompañamos en Español",
  service: { name: 'Acompañamiento en auditorías del IRS', serviceType: 'IRS audit assistance' },
  hero: {
    eyebrow: "Auditorías con el IRS",
    heading: "Auditoría del IRS en Las Vegas:",
    headingAccent: "Te Acompañamos en Español",
    image: { src: heroImg, alt: 'Manos guardando recibos en sobres junto a una carpeta con separadores de colores' },
    paragraphs: [
      'Que el IRS quiera revisar tu declaración no significa que hayas hecho algo mal. Muchas auditorías son pedidos de documentos para comprobar un dato, y se resuelven con los papeles correctos entregados a tiempo. Lo que no conviene es ignorar la carta o responder sin saber qué te piden.',
      'Si preparamos tu declaración, te representamos ante el IRS en la auditoría. Si la hizo otra persona, te ayudamos a entender la carta y a ordenar tus documentos. En los dos casos te lo explicamos en español y sin rodeos.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "auditoría del IRS",
    intro: 'Una auditoría se responde mejor con orden y a tiempo. Te ayudamos a reunir lo que el IRS pide y a no equivocarte en el camino.',
    image: { src: featureImg, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" },
    items: [
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'afsp', title: 'Representación en las que preparamos', body: 'Si preparamos y firmamos tu declaración, te representamos ante el IRS en la auditoría de esa declaración, con tu autorización por escrito.' },
      { icon: 'support', title: 'Si la hizo otra persona', body: 'Te ayudamos a entender la carta y a ordenar tus documentos, aunque la representación ante el IRS no la podamos dar.' },
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué pide el IRS, por qué y hasta cuándo, sin tecnicismos.' },
      { icon: 'clock', title: 'Te ayudamos con los plazos', body: 'Buscamos contigo la fecha límite de tu carta y la tenemos presente desde el primer día.' },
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
          { text: 'Lectura de tu carta contigo: qué parte de tu declaración revisan y qué te piden' },
          { text: 'Si preparamos y firmamos tu declaración: te representamos ante el IRS en la auditoría de esa declaración, con el Formulario 2848 firmado por ti' },
          { text: 'Si la preparó otra persona: te ayudamos a entender la carta y a ordenar tus documentos, y tú respondes ante el IRS' },
          { text: 'Lista personalizada de los papeles que respaldan lo que declaraste' },
          { text: 'Revisión de tus documentos antes de enviarlos, para que estén completos y en orden' },
          { text: 'Explicación de qué hacer si estás de acuerdo con el resultado y qué hacer si no lo estás' },
          { text: 'Cartas del IRS que no son una auditoría', href: '/irs/resolucion-cartas', description: 'Si tu carta es un CP2000 u otro aviso, te la explicamos en esa página.' },
          { text: 'Transcripciones del IRS', href: '/irs/transcripciones', description: 'Para ver qué datos tiene el IRS de tu cuenta y de lo que reportaron terceros.' },
        ],
      },
      {
        id: 'documentos', nav: 'Papeles que reunir', title: 'Papeles que necesitas reunir',
        intro: 'Qué te pidan depende de lo que revisen. Lo normal es que te sirvan estos papeles:',
        items: [
          { text: 'La carta del IRS completa, con todas las páginas, y las anteriores si hay más de una' },
          { text: 'Copia de la declaración que están revisando' },
          { text: 'Tus W-2, 1099 y otros formularios de ingresos de ese año' },
          { text: 'Recibos, facturas y estados de cuenta que respalden tus gastos o deducciones' },
          { text: 'Actas de nacimiento y comprobantes de residencia de tus dependientes, si los reclamaste' },
          { text: 'Si tienes negocio: registros de ventas y gastos, millaje y cuentas bancarias del negocio' },
          { text: 'Identificación oficial y Social Security Number o ITIN Number' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quienes recibieron una carta del IRS que dice que van a revisar su declaración' },
          { text: 'Quienes nos pidieron preparar su declaración, para recibir representación ante el IRS en esa auditoría' },
          { text: 'Quienes declararon con otra persona y necesitan ayuda para entender y ordenar su caso' },
          { text: 'Dueños de negocio y contratistas con ingresos 1099' },
          { text: 'Personas con ITIN o con Social Security' },
        ],
      },
      {
        id: 'tipos', nav: 'Tipos de auditoría', title: 'Los tres tipos de auditoría',
        items: [
          { text: 'Por correspondencia: es la más común. El IRS pide por carta que envíes documentos sobre uno o pocos puntos de tu declaración' },
          { text: 'En oficina: el IRS te pide que vayas a una oficina con tus documentos para revisar tu declaración con un agente' },
          { text: 'De campo: un agente del IRS revisa tus registros en tu casa, tu negocio o el lugar donde se guardan. Es la más compleja y suele darse con negocios' },
        ],
      },
      {
        id: 'revisan', nav: 'Qué revisa el IRS', title: 'Qué revisa el IRS y qué plazos hay',
        items: [
          { text: 'Qué suele revisar: ingresos que no se declararon, créditos como el de ingreso del trabajo o por hijos, deducciones, gastos del negocio y dependientes' },
          { text: 'Plazo para responder: está impreso en tu carta. Si necesitas más tiempo, se puede pedir, pero antes de que venza' },
          { text: 'Qué no hacer: ignorar la carta, enviar originales, entregar papeles alterados o responder por teléfono sin saber qué piden' },
          { text: 'Si no estás de acuerdo con el resultado, hay un plazo corto para pedir una revisión. Las apelaciones ante el IRS no las representamos' },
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
          { text: 'No prometemos cómo termina la auditoría: el resultado lo decide el IRS.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu carta', body: 'Te atendemos por orden de llegada, también en la tarde y los sábados. Trae la carta completa y tu declaración.' },
      { title: 'Te explicamos qué piden', body: 'Leemos la carta contigo, en español, y te decimos qué revisan, qué papeles reunir y hasta cuándo.' },
      { title: 'Ordenamos tus documentos', body: 'Armamos contigo la lista de lo que respalda tu declaración y revisamos que esté completo antes de enviarlo.' },
      { title: 'Te acompañamos hasta el resultado', body: 'Si preparamos tu declaración, te representamos ante el IRS. Si la hizo otra persona, te explicamos cada paso y qué responder.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Resolución de cartas del IRS', body: 'Si tu carta no es una auditoría, te la explicamos y te decimos qué hacer.', href: '/irs/resolucion-cartas', image: { src: imgAyudaIrs, alt: 'Manos sosteniendo una carta, con otros sobres, unos lentes y una taza vino sobre el mesón de una cocina' } },
      { title: 'Taxes personales', body: 'Si preparamos tu declaración, te representamos si el IRS la revisa.', href: '/taxes/declaracion-personal', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Transcripciones del IRS', body: 'Copias oficiales de tu cuenta y de lo que reportaron terceros.', href: '/irs/transcripciones', image: { src: imgPersonales, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Una auditoría significa que hice algo mal?', a: 'No. El IRS selecciona declaraciones por distintas razones: datos que no coinciden con lo que reportaron terceros, créditos que revisa con frecuencia o una selección al azar. Muchas se resuelven enviando los documentos que respaldan lo que declaraste.' },
      { q: '¿Me pueden representar ante el IRS en mi auditoría?', a: 'Si preparamos y firmamos tu declaración, sí: te representamos ante el IRS en la auditoría de esa declaración, con el Formulario 2848 firmado por ti. Si la preparó otra persona, no podemos representarte, pero te ayudamos a entender la carta y a ordenar tus documentos.' },
      { q: '¿Cuánto tiempo tengo para responder?', a: 'La fecha límite está impresa en la carta. Si necesitas más tiempo, a veces se puede pedir, pero hay que hacerlo antes de que venza. Por eso conviene que traigas la carta en cuanto la recibas.' },
      { q: '¿Qué pasa si no tengo todos los comprobantes?', a: 'Dínoslo desde el principio. A veces se pueden reconstruir con estados de cuenta, copias o transcripciones del IRS. Lo que no conviene es inventar ni alterar papeles: eso empeora el caso.' },
      { q: '¿Y si no estoy de acuerdo con el resultado?', a: 'Hay un plazo corto para pedir que el IRS revise su decisión, y se explica en la carta final. Las apelaciones ante el IRS no las representamos, pero te explicamos qué significa la carta y qué opciones hay.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "IRS Audit Help in Las Vegas | We Assist You",
  description:
    "Got an IRS audit notice? We assist you in English or Spanish. If we prepared your tax return, we represent you before the IRS.",
  breadcrumbLabel: "IRS Audit Help in Las Vegas: We Assist You in English or Spanish",
  service: { name: 'IRS audit assistance', serviceType: 'IRS audit assistance' },
  hero: {
    eyebrow: "IRS audits",
    heading: "IRS Audit Help in Las Vegas:",
    headingAccent: "We Assist You in English or Spanish",
    image: { src: heroImg, alt: 'Hands putting receipts into envelopes next to a folder with colored dividers' },
    paragraphs: [
      "The IRS wanting to review your tax return doesn't mean you did anything wrong. Many audits are requests for documents to verify a detail, and they are resolved with the right papers delivered on time. What you should avoid is ignoring the letter or replying without knowing what they are asking.",
      'If we prepared your tax return, we represent you before the IRS in the audit. If someone else did it, we help you understand the letter and organize your documents. In both cases we explain it in English or Spanish, plainly.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "IRS audit",
    intro: 'An audit is best answered in an organized way and on time. We help you gather what the IRS asks for and avoid mistakes along the way.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor in a dark blazer, smiling in the office" },
    items: [
      { icon: 'price', title: 'Clear price before we start', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'afsp', title: 'Representation for returns we prepared', body: 'If we prepared and signed your tax return, we represent you before the IRS in the audit of that return, with your written authorization.' },
      { icon: 'support', title: 'If someone else prepared it', body: 'We help you understand the letter and organize your documents, even though we cannot provide representation before the IRS.' },
      { icon: 'language', title: 'In English or Spanish', body: 'We explain what the IRS asks for, why and by when, without jargon.' },
      { icon: 'clock', title: 'We help you with deadlines', body: 'We find the deadline on your letter with you and keep it in mind from day one.' },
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
          { text: 'Reading your letter with you: which part of your tax return they are reviewing and what they ask for' },
          { text: 'If we prepared and signed your tax return: we represent you before the IRS in the audit of that return, with Form 2848 signed by you' },
          { text: 'If someone else prepared it: we help you understand the letter and organize your documents, and you respond to the IRS yourself' },
          { text: 'A personalized list of the papers that support what you reported' },
          { text: 'A review of your documents before you send them, so they are complete and in order' },
          { text: 'An explanation of what to do if you agree with the result and what to do if you do not' },
          { text: 'IRS letters that are not an audit', href: '/en/irs/irs-letters', description: 'If your letter is a CP2000 or another notice, we explain it on that page.' },
          { text: 'IRS transcripts', href: '/en/irs/irs-transcripts', description: 'To see what information the IRS has on your account and on what third parties reported.' },
        ],
      },
      {
        id: 'documentos', nav: 'Papers to gather', title: 'Papers you need to gather',
        intro: 'What they ask for depends on what they are reviewing. Usually these papers will help:',
        items: [
          { text: 'The complete IRS letter, with all pages, and earlier ones if there is more than one' },
          { text: 'A copy of the tax return they are reviewing' },
          { text: 'Your W-2s, 1099s and other income forms for that year' },
          { text: 'Receipts, invoices and statements that support your expenses or deductions' },
          { text: 'Birth certificates and proof of residency for your dependents, if you claimed them' },
          { text: 'If you have a business: sales and expense records, mileage and business bank accounts' },
          { text: 'Official ID and Social Security number or ITIN' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who this service is for',
        items: [
          { text: 'People who received an IRS letter saying they will review their tax return' },
          { text: 'People who asked us to prepare their tax return, to receive representation before the IRS in that audit' },
          { text: 'People who filed with someone else and need help understanding and organizing their case' },
          { text: 'Business owners and contractors with 1099 income' },
          { text: 'People with an ITIN or a Social Security number' },
        ],
      },
      {
        id: 'tipos', nav: 'Types of audit', title: 'The three types of audit',
        items: [
          { text: 'Correspondence audit: the most common. The IRS asks by mail that you send documents about one or a few items on your tax return' },
          { text: 'Office audit: the IRS asks you to go to an office with your documents to review your tax return with an agent' },
          { text: 'Field audit: an IRS agent reviews your records at your home, your business or wherever they are kept. It is the most complex and usually happens with businesses' },
        ],
      },
      {
        id: 'revisan', nav: 'What the IRS reviews', title: 'What the IRS reviews and what deadlines apply',
        items: [
          { text: 'What they usually review: unreported income, credits such as the earned income or child tax credit, deductions, business expenses and dependents' },
          { text: 'Deadline to respond: it is printed on your letter. If you need more time, you can ask for it, but before it passes' },
          { text: 'What not to do: ignore the letter, send originals, hand over altered papers or reply by phone without knowing what they are asking' },
          { text: 'If you disagree with the result, there is a short deadline to ask for a review. We do not represent you in IRS appeals' },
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
          { text: 'We do not promise how the audit ends: the IRS decides the result.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your letter', body: 'Walk-ins welcome, first come, first served, including evenings and Saturdays. Bring the complete letter and your tax return.' },
      { title: 'We explain what they ask for', body: 'We read the letter with you, in English or Spanish, and tell you what they are reviewing, what papers to gather and by when.' },
      { title: 'We organize your documents', body: 'We put together with you the list of what supports your tax return and check that it is complete before you send it.' },
      { title: 'We assist you through to the result', body: 'If we prepared your tax return, we represent you before the IRS. If someone else did, we explain each step and what to respond.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'IRS letter help', body: "If your letter isn't an audit, we explain it and tell you what to do.", href: '/en/irs/irs-letters', image: { src: imgAyudaIrs, alt: 'Hands holding a letter, with other envelopes, glasses and a wine-colored mug on a kitchen counter' } },
      { title: 'Personal taxes', body: 'If we prepare your tax return, we represent you if the IRS reviews it.', href: '/en/taxes/personal-tax-return', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'IRS transcripts', body: 'Official copies of your account and of what third parties reported.', href: '/en/irs/irs-transcripts', image: { src: imgPersonales, alt: 'Tax forms, calculator and a wine-colored folder on a wooden desk' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'Does an IRS audit mean I did something wrong?', a: "No. The IRS selects tax returns for different reasons: data that doesn't match what third parties reported, credits it reviews often or a random selection. Many are resolved by sending the documents that support what you reported." },
      { q: 'Can you represent me before the IRS in my audit?', a: "If we prepared and signed your tax return, yes: we represent you before the IRS in the audit of that return, with Form 2848 signed by you. If someone else prepared it, we cannot represent you, but we help you understand the letter and organize your documents." },
      { q: 'How long do I have to respond to an IRS audit letter?', a: 'The deadline is printed on the letter. If you need more time, sometimes you can ask for it, but you have to do it before it passes. That is why you should bring the letter as soon as you receive it.' },
      { q: "What if I don't have all the receipts for an IRS audit?", a: "Tell us from the start. Sometimes they can be rebuilt with bank statements, copies or IRS transcripts. What you should not do is make up or alter papers: that makes the case worse." },
      { q: "What if I disagree with the audit result?", a: "There is a short deadline to ask the IRS to review its decision, and it is explained in the final letter. We do not represent you in IRS appeals, but we explain what the letter means and what options there are." },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
