import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/irs/datamultiservices-irs-verificacion-identidad-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgAyudaIrs from '../../assets/images/megamenu/datamultiservices-ayuda-irs.webp';
import imgPersonales from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: "Verificación de Identidad del IRS | Las Vegas",
  description:
    "¿Te llegó una carta 5071C, 4883C o 5747C? Te guiamos paso a paso para verificar tu identidad con el IRS (ID.me) y ayuda si alguien usó tu número.",
  breadcrumbLabel: "Verificación de Identidad del IRS en Español",
  service: { name: 'Verificación de identidad del IRS', serviceType: 'IRS identity verification assistance' },
  hero: {
    eyebrow: "Verificación de identidad",
    heading: "Verificación de Identidad del IRS",
    headingAccent: "en Español",
    image: { src: heroImg, alt: 'Mujer mayor leyendo una carta junto a su celular en la mesa de la entrada' },
    paragraphs: [
      'A veces el IRS no procesa tu declaración ni envía tu reembolso hasta confirmar que de verdad eres tú. Lo avisa con una carta (5071C, 4883C o 5747C) y, mientras no te verifiques, tu reembolso queda retenido. Es un trámite común, sobre todo cuando hay declaraciones duplicadas o alguien usó un número que no era suyo.',
      'La verificación la haces tú, porque se trata de tu identidad: en línea, por teléfono o en una oficina del IRS. Nosotros te guiamos paso a paso, en español, para que sepas qué llevar, qué esperar y qué hacer si la verificación no sale a la primera.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "verificación de identidad",
    intro: 'Verificar tu identidad con el IRS puede ser confuso y estresante. Te acompañamos en cada paso, en español.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'support', title: 'Te guiamos paso a paso', body: 'Te explicamos qué documentos reunir, qué te va a pedir el IRS y cómo hacerlo, para que no te trabes a la mitad.' },
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué dice tu carta y cada pantalla del proceso, sin tecnicismos.' },
      { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Te ayudamos tengas Social Security o ITIN Number.' },
      { icon: 'clock', title: 'Te decimos qué esperar', body: 'Te contamos qué pasa con tu reembolso mientras te verificas y después, sin prometer tiempos que decide el IRS.' },
      { icon: 'afsp', title: 'Con AFSP y con límites claros', body: 'Preparadores que completaron el Annual Filing Season Program del IRS. Tú haces la verificación; nosotros te guiamos.' },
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
          { text: 'Lectura de tu carta contigo para saber cuál tienes y qué te piden' },
          { text: 'Guía paso a paso para verificarte en línea con ID.me, por teléfono o en una oficina del IRS, según lo que diga tu carta' },
          { text: 'Lista de lo que debes reunir antes de empezar, para que el proceso salga a la primera' },
          { text: 'Explicación de qué pasa con tu reembolso mientras estás en verificación' },
          { text: 'Si crees que alguien usó tu número: te ayudamos a llenar el Formulario 14039 (declaración jurada de robo de identidad) y a entender el IP PIN' },
          { text: 'Qué hacer si la verificación falla o si la carta ya venció' },
          { text: 'Otras cartas del IRS', href: '/irs/resolucion-cartas', description: 'Si tu carta es de otro tipo (CP2000, CP14, LT11, CP49), te la explicamos en esa página.' },
          { text: 'Seguimiento de tu reembolso', href: '/taxes/seguimiento-reembolso', description: 'Si ya te verificaste y tu reembolso no llega, te ayudamos a rastrearlo.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'La carta del IRS completa (con el código arriba a la derecha y el número de teléfono o la dirección web que indica)' },
          { text: 'Identificación oficial con foto' },
          { text: 'Social Security Number o ITIN Number' },
          { text: 'Tu declaración del año de la carta, y la del año anterior si la tienes' },
          { text: 'Un teléfono con cámara y un correo electrónico propio, si te vas a verificar en línea con ID.me' },
          { text: 'Tus W-2, 1099 o comprobantes de ingresos del año, porque el IRS puede pedir datos de tu declaración' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quienes recibieron una carta 5071C, 4883C o 5747C' },
          { text: 'Quienes presentaron su declaración y el IRS les dice que ya hay otra con su número' },
          { text: 'Quienes creen que alguien usó su Social Security o su ITIN para declarar' },
          { text: 'Quienes tienen un reembolso retenido por verificación de identidad' },
          { text: 'Personas con ITIN o con Social Security' },
        ],
      },
      {
        id: 'cartas', nav: 'Las tres cartas', title: 'Cartas 5071C, 4883C y 5747C',
        intro: 'Las tres dicen lo mismo, "necesitamos confirmar que eres tú", pero cada una pide una cosa distinta:',
        items: [
          { text: '5071C: pide verificar tu identidad en línea o por teléfono antes de procesar tu declaración' },
          { text: '4883C: avisa que el IRS detuvo tu declaración o tu reembolso hasta confirmar tu identidad, y pide que llames al número que indica' },
          { text: '5747C: pide que lleves tu identificación y tus documentos a una oficina del IRS (Taxpayer Assistance Center), siguiendo las instrucciones de la carta' },
          { text: 'ID.me: es el servicio que el IRS usa para verificarte en línea. Pide una foto de tu identificación y una foto de tu cara (selfie o video), según el caso' },
        ],
      },
      {
        id: 'robo', nav: 'Robo de identidad', title: 'Si alguien usó tu número',
        intro: 'Si crees que alguien presentó una declaración con tu Social Security o tu ITIN:',
        items: [
          { text: 'Formulario 14039: es la declaración jurada de robo de identidad que le avisa al IRS que esa declaración no es tuya. Te ayudamos a llenarlo con los datos correctos' },
          { text: 'IP PIN: es un número de 6 dígitos que protege tu cuenta para que nadie más declare con tu número, y cambia cada año. El IRS lo asigna a quien fue víctima de robo de identidad, y otras personas pueden solicitarlo de forma voluntaria' },
          { text: 'Cuidado con los mensajes que dicen ser del IRS: el IRS casi siempre inicia el contacto por carta, no por texto, correo ni redes sociales' },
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
          { text: 'La verificación la haces tú: es tu identidad, y el IRS necesita que seas tú quien responda.' },
          { text: 'No podemos acelerar el trámite ni el pago de tu reembolso: el tiempo lo decide el IRS.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu carta', body: 'Te atendemos por orden de llegada, también en la tarde y los sábados. Trae la carta completa y tu identificación.' },
      { title: 'Te explicamos qué te piden', body: 'Leemos la carta contigo, en español, y te decimos qué hay que hacer y qué llevar.' },
      { title: 'Te guiamos mientras te verificas', body: 'Te guiamos en la oficina mientras sigues los pasos del IRS, para que entiendas cada pantalla o pregunta.' },
      { title: 'Te decimos qué esperar', body: 'Te explicamos qué pasa con tu declaración y tu reembolso después de verificarte, y cómo darle seguimiento.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Resolución de cartas del IRS', body: 'Si tu carta es de otro tipo, te la explicamos y te decimos qué hacer.', href: '/irs/resolucion-cartas', image: { src: imgAyudaIrs, alt: 'Manos sosteniendo una carta, con otros sobres, unos lentes y una taza vino sobre el mesón de una cocina' } },
      { title: 'Seguimiento de tu reembolso', body: 'Si tu reembolso sigue sin llegar, te ayudamos a rastrearlo con el IRS.', href: '/taxes/seguimiento-reembolso', image: { src: imgPersonales, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' } },
      { title: 'Taxes personales', body: 'Si todavía no has declarado, preparamos tu declaración con tus datos correctos.', href: '/taxes/declaracion-personal', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Por qué el IRS me pide verificar mi identidad?', a: 'Porque algo en tu declaración activó una revisión de seguridad: una declaración duplicada, un dato que no coincide o la sospecha de que alguien usó tu número. Hasta que te verifiques, el IRS no procesa tu declaración ni envía tu reembolso.' },
      { q: '¿Pueden verificar mi identidad por mí?', a: 'No. La verificación la haces tú, en línea, por teléfono o en una oficina del IRS, porque es tu identidad. Nosotros te guiamos paso a paso, en español, para que sepas qué reunir y qué esperar.' },
      { q: '¿Qué es ID.me y es seguro?', a: 'ID.me es el servicio que el IRS usa para verificar a las personas en línea. Te pide una foto de tu identificación y una foto de tu cara, y se usa desde la dirección que indica la carta. Antes de dar tus datos, confirma que la dirección sea la de tu carta o la del IRS, y desconfía de mensajes que lleguen por texto o correo.' },
      { q: '¿Qué hago si creo que alguien usó mi número de Social Security o ITIN?', a: 'Avisa al IRS con el Formulario 14039, la declaración jurada de robo de identidad. Te ayudamos a llenarlo. Después el IRS puede asignarte un IP PIN, un número de 6 dígitos que protege tus futuras declaraciones.' },
      { q: '¿Cuánto tarda mi reembolso después de verificarme?', a: 'Lo decide el IRS y no podemos prometerte un plazo. Por lo general, tarda varias semanas después de que completas la verificación. Si pasa mucho tiempo, te ayudamos a darle seguimiento.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "IRS Identity Verification Help | Las Vegas",
  description:
    "Got a 5071C, 4883C or 5747C letter? We guide you step by step to verify your identity with the IRS (ID.me) and help if someone used your number.",
  breadcrumbLabel: "IRS Identity Verification With Step-by-Step Help",
  service: { name: 'IRS identity verification', serviceType: 'IRS identity verification assistance' },
  hero: {
    eyebrow: "Identity verification",
    heading: "IRS Identity Verification",
    headingAccent: "With Step-by-Step Help",
    image: { src: heroImg, alt: 'Older woman reading a letter next to her phone at the entryway table' },
    paragraphs: [
      'Sometimes the IRS does not process your tax return or send your refund until it confirms that it is really you. It lets you know with a letter (5071C, 4883C or 5747C) and, until you verify, your refund stays on hold. It is a common process, especially when there are duplicate tax returns or someone used a number that was not theirs.',
      'You do the verification yourself, because it is about your identity: online, by phone or at an IRS office. We guide you step by step, in English or Spanish, so you know what to bring, what to expect and what to do if the verification does not work the first time.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "identity verification",
    intro: 'Verifying your identity with the IRS can be confusing and stressful. We are with you at every step, in English or Spanish.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'price', title: 'Clear price before we start', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'support', title: 'We guide you step by step', body: 'We explain which documents to gather, what the IRS will ask you and how to do it, so you do not get stuck halfway.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what your letter says and every screen of the process, without jargon.' },
      { icon: 'idcard', title: 'With SSN or ITIN', body: 'We help you whether you have a Social Security number or an ITIN.' },
      { icon: 'clock', title: 'We tell you what to expect', body: 'We tell you what happens to your refund while you verify and afterward, without promising timelines that the IRS decides.' },
      { icon: 'afsp', title: 'AFSP and clear limits', body: 'Preparers who completed the IRS Annual Filing Season Program (AFSP). You do the verification; we guide you.' },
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
          { text: 'Reading your letter with you to know which one you have and what they ask of you' },
          { text: 'Step-by-step guidance to verify online with ID.me, by phone or at an IRS office, depending on what your letter says' },
          { text: 'A list of what to gather before you start, so the process goes right the first time' },
          { text: 'An explanation of what happens to your refund while you are being verified' },
          { text: 'If you think someone used your number: we help you fill out Form 14039 (identity theft affidavit) and understand the IP PIN' },
          { text: 'What to do if the verification fails or if the letter has already expired' },
          { text: 'Other IRS letters', href: '/en/irs/irs-letters', description: 'If your letter is of another type (CP2000, CP14, LT11, CP49), we explain it on that page.' },
          { text: 'Refund tracking', href: '/en/taxes/refund-tracking', description: "If you already verified and your refund hasn't arrived, we help you track it." },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'The complete IRS letter (with the code at the top right and the phone number or web address it lists)' },
          { text: 'Official photo ID' },
          { text: 'Social Security number or ITIN' },
          { text: 'Your tax return for the year of the letter, and the one from the previous year if you have it' },
          { text: 'A phone with a camera and your own email, if you will verify online with ID.me' },
          { text: 'Your W-2s, 1099s or income documents for the year, because the IRS may ask for data from your tax return' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who this service is for',
        items: [
          { text: 'People who received a 5071C, 4883C or 5747C letter' },
          { text: 'People who filed their tax return and the IRS tells them there is already another one with their number' },
          { text: 'People who believe someone used their Social Security number or ITIN to file' },
          { text: 'People whose refund is on hold for identity verification' },
          { text: 'People with an ITIN or a Social Security number' },
        ],
      },
      {
        id: 'cartas', nav: 'The three letters', title: 'Letters 5071C, 4883C and 5747C',
        intro: 'All three say the same thing, "we need to confirm it is you," but each one asks for something different:',
        items: [
          { text: '5071C: asks you to verify your identity online or by phone before your tax return is processed' },
          { text: '4883C: says the IRS stopped your tax return or your refund until your identity is confirmed, and asks you to call the number it lists' },
          { text: '5747C: asks you to bring your ID and your documents to an IRS office (Taxpayer Assistance Center), following the instructions in the letter' },
          { text: 'ID.me: is the service the IRS uses to verify you online. It asks for a photo of your ID and a photo of your face (selfie or video), depending on the case' },
        ],
      },
      {
        id: 'robo', nav: 'Identity theft', title: 'If someone used your number',
        intro: 'If you think someone filed a tax return with your Social Security number or ITIN:',
        items: [
          { text: 'Form 14039: is the identity theft affidavit that tells the IRS that tax return is not yours. We help you fill it out with the right information' },
          { text: 'IP PIN: is a 6-digit number that protects your account so no one else can file with your number, and it changes every year. The IRS assigns it to identity theft victims, and other people can request it voluntarily' },
          { text: 'Be careful with messages that claim to be from the IRS: the IRS almost always starts contact by letter, not by text, email or social media' },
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
          { text: 'You do the verification yourself: it is your identity, and the IRS needs you to be the one who responds.' },
          { text: 'We cannot speed up the process or the payment of your refund: the timing is up to the IRS.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Visit with your letter', body: 'Walk-ins welcome, first come, first served, including evenings and Saturdays. Bring the complete letter and your ID.' },
      { title: 'We explain what they ask', body: 'We read the letter with you, in English or Spanish, and tell you what needs to be done and what to bring.' },
      { title: 'We guide you while you verify', body: 'We guide you in the office while you follow the IRS steps, so you understand every screen or question.' },
      { title: 'We tell you what to expect', body: 'We explain what happens to your tax return and your refund after you verify, and how to follow up.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'IRS letter help', body: 'If your letter is of another type, we explain it and tell you what to do.', href: '/en/irs/irs-letters', image: { src: imgAyudaIrs, alt: 'Hands holding a letter, with other envelopes, glasses and a wine-colored mug on a kitchen counter' } },
      { title: 'Tax refund tracking', body: "If your refund still hasn't arrived, we help you track it with the IRS.", href: '/en/taxes/refund-tracking', image: { src: imgPersonales, alt: 'Tax forms, calculator and a wine-colored folder on a wooden desk' } },
      { title: 'Personal taxes', body: "If you haven't filed yet, we prepare your tax return with your correct information.", href: '/en/taxes/personal-tax-return', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'Why is the IRS asking me to verify my identity?', a: 'Because something in your tax return triggered a security review: a duplicate tax return, data that does not match or a suspicion that someone used your number. Until you verify, the IRS does not process your tax return or send your refund.' },
      { q: 'Can you verify my identity for me?', a: 'No. You do the verification yourself, online, by phone or at an IRS office, because it is your identity. We guide you step by step, in English or Spanish, so you know what to gather and what to expect.' },
      { q: 'What is ID.me and is it safe?', a: "ID.me is the service the IRS uses to verify people online. It asks for a photo of your ID and a photo of your face, and it is used from the web address your letter lists. Before giving your information, confirm that the address is the one in your letter or the IRS's, and be wary of messages that arrive by text or email." },
      { q: 'What do I do if I think someone used my Social Security number or ITIN?', a: 'Notify the IRS with Form 14039, the identity theft affidavit. We help you fill it out. After that, the IRS may assign you an IP PIN, a 6-digit number that protects your future tax returns.' },
      { q: 'How long does my refund take after I verify my identity?', a: 'The IRS decides, and we cannot promise a timeframe. It generally takes several weeks after you complete the verification. If a lot of time passes, we help you follow up.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
