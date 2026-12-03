import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/taxes/datamultiservices-taxes-seguimiento-reembolso-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgPersonales from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: "Seguimiento de Reembolso de Taxes | Las Vegas",
  description:
    "¿Tu reembolso de taxes no ha llegado? Te ayudamos a rastrearlo con el IRS: pendiente, atrasado o cheque perdido. Atención en español en Las Vegas.",
  breadcrumbLabel: "Seguimiento de tu Reembolso de Taxes que No Ha Llegado",
  service: { name: 'Seguimiento de reembolso de taxes', serviceType: 'Tax refund tracking assistance' },
  hero: {
    eyebrow: "Seguimiento de reembolso",
    heading: "Seguimiento de tu Reembolso de Taxes",
    headingAccent: "que No Ha Llegado",
    image: { src: heroImg, alt: 'Hombre en el sofá mirando una notificación en su celular' },
    paragraphs: [
      'Esperar un reembolso que no llega genera mucha ansiedad, y la mayoría de las veces hay una razón concreta: el IRS lo está revisando, está retenido por una ley o ya se envió y se perdió en el camino. Te ayudamos a averiguar en qué punto está y qué hacer, sin darte vueltas.',
      'Atendemos los tres casos más comunes: reembolso pendiente, atrasado y no cobrado. Revisamos tu estatus con las herramientas del IRS y, si hace falta, te ayudamos a preparar la solicitud correspondiente.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para el seguimiento de tu",
    headingAccent: "reembolso",
    intro: 'No necesitas adivinar por qué tarda tu reembolso. Revisamos tu caso contigo y te explicamos qué sigue.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'support', title: 'Te explicamos el estatus', body: 'Revisamos qué dice el IRS sobre tu reembolso y te lo traducimos a palabras claras.' },
      { icon: 'clock', title: 'Te decimos cuánto esperar', body: 'Distinguimos entre una espera normal y un retraso real, para que sepas cuándo preocuparte.' },
      { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y respondemos tus dudas sin tecnicismos, desde que llegas hasta que terminamos.' },
      { icon: 'afsp', title: 'Revisión humana de tu caso', body: 'Una persona revisa tus documentos y la situación de tu reembolso. No es solo una consulta en línea.' },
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
          { text: 'Consulta de tu reembolso en la herramienta "Where\'s My Refund" del IRS' },
          { text: 'Explicación del estatus y de las causas de retención más comunes' },
          { text: 'Reembolso pendiente: te decimos si el tiempo que llevas esperando es normal' },
          { text: 'Reembolso atrasado: identificamos por qué se retrasó y qué hacer' },
          { text: 'Reembolso no cobrado: te ayudamos a preparar el Formulario 3911 si tu cheque se perdió, llegó dañado o nunca llegó' },
          { text: 'Reembolsos no reclamados de años sin declarar', href: '/taxes/declaracion-personal', description: 'Si no declaraste en años anteriores, quizá el IRS te debe dinero. Hay un plazo de 3 años para reclamarlo.' },
          { text: 'Verificación de identidad del IRS', href: '/irs/verificacion-identidad', description: 'Si el IRS retuvo tu reembolso para verificar tu identidad, te guiamos paso a paso.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Identificación oficial y Social Security Number o ITIN Number' },
          { text: 'Copia de la declaración que presentaste, o los datos de la declaración' },
          { text: 'La fecha en que presentaste tu declaración y si fue en línea o en papel' },
          { text: 'El monto exacto de reembolso que aparece en tu declaración' },
          { text: 'Cualquier carta o aviso que hayas recibido del IRS' },
          { text: 'Información de cuenta bancaria, o el cheque si ya recibiste uno que no pudiste cobrar' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que ya presentaron su declaración y esperan un reembolso' },
          { text: 'Quienes recibieron una carta del IRS sobre su reembolso' },
          { text: 'Quienes perdieron el cheque de su reembolso o les llegó dañado' },
          { text: 'Quienes tienen años sin declarar y creen que el IRS les debe dinero' },
          { text: 'Personas con ITIN o con Social Security' },
        ],
      },
      {
        id: 'pendiente', nav: 'Pendiente', title: 'Reembolso pendiente',
        intro: 'Todavía no pasó el tiempo normal. Qué esperar:',
        items: [
          { text: 'En declaraciones presentadas en línea, el IRS suele emitir el reembolso en menos de 21 días' },
          { text: 'En declaraciones en papel, el proceso es más lento: calcula unas 6 semanas o más' },
          { text: 'Puedes revisar el estatus en la herramienta "Where\'s My Refund" del IRS con tu número de Social Security o ITIN, tu estado civil y el monto exacto del reembolso' },
          { text: 'Si te dice que están revisando tu declaración, no la vuelvas a enviar: duplicarla puede retrasar todo' },
        ],
      },
      {
        id: 'atrasado', nav: 'Atrasado', title: 'Reembolso atrasado',
        intro: 'Pasó más tiempo del normal. Las causas más comunes:',
        items: [
          { text: 'Revisión del IRS: el IRS pide confirmar un dato o revisa tu declaración antes de pagar' },
          { text: 'La PATH Act: si reclamaste el Earned Income Credit o el Additional Child Tax Credit, el IRS no puede emitir tu reembolso antes de mediados de febrero' },
          { text: 'Compensación (offset): el IRS puede usar tu reembolso para pagar otra deuda, como impuestos atrasados, manutención infantil o deudas estatales' },
          { text: 'Verificación de identidad: el IRS retiene el reembolso hasta confirmar que eres tú', href: '/irs/verificacion-identidad', description: 'Te guiamos paso a paso, pero la verificación la haces tú.' },
          { text: 'Datos que no coinciden: un nombre, un número o un monto distinto al de los registros del IRS' },
        ],
      },
      {
        id: 'no-cobrado', nav: 'No cobrado', title: 'Reembolso no cobrado',
        intro: 'El IRS dice que lo envió, pero no lo recibiste o no lo pudiste cobrar.',
        items: [
          { text: 'Cheque perdido, robado o dañado: se pide con el Formulario 3911, la solicitud de rastreo de reembolso' },
          { text: 'Depósito directo que no llegó: confirmamos que la cuenta y el número de ruta estén bien escritos en tu declaración' },
          { text: 'Te ayudamos a preparar el Formulario 3911 con los datos correctos' },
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
          { text: 'No podemos acelerar el pago de tu reembolso: el tiempo lo decide el IRS.' },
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
      { title: 'Cuéntanos qué pasó', body: 'Trae los datos de tu declaración y cualquier carta del IRS. Si no tienes todo, llámanos antes y te decimos qué llevar.' },
      { title: 'Revisamos el estatus contigo', body: 'Consultamos el estado de tu reembolso y te explicamos en español qué significa y qué falta.' },
      { title: 'Te decimos el siguiente paso', body: 'Esperar, responder una carta, preparar el Formulario 3911 o declarar un año pendiente: tú decides con toda la información.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Taxes personales', body: 'Para individuos y familias: W-2, contratistas 1099 o con ITIN.', href: '/taxes/declaracion-personal', image: { src: imgPersonales, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' } },
      { title: 'Enmiendas de impuestos', body: 'Si una declaración anterior tuvo un error, la corregimos.', href: '/taxes/enmiendas', image: { src: imgNegocio, alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' } },
      { title: 'Verificación de identidad del IRS', body: 'Si el IRS te pidió confirmar tu identidad, te guiamos paso a paso.', href: '/irs/verificacion-identidad', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuánto tarda normalmente un reembolso de taxes?', a: 'Si presentaste en línea, el IRS suele emitirlo en menos de 21 días. Si fue en papel, calcula unas 6 semanas o más. Son tiempos generales, no una promesa, y el IRS puede tardar más en algunos casos.' },
      { q: '¿Por qué mi reembolso sigue retenido?', a: 'Las causas más comunes son una revisión del IRS, la PATH Act (que retiene los reembolsos con Earned Income Credit o Additional Child Tax Credit hasta mediados de febrero), una compensación por otra deuda o una verificación de identidad.' },
      { q: '¿Qué hago si mi cheque de reembolso se perdió o llegó dañado?', a: 'Se solicita un rastreo con el Formulario 3911. Te ayudamos a prepararlo con los datos correctos para que el IRS pueda investigar y, si corresponde, emitir un cheque nuevo.' },
      { q: '¿Qué pasa si no declaré en años anteriores y el IRS me debe dinero?', a: 'Para cobrar ese reembolso hay que presentar la declaración de ese año, y solo tienes 3 años para hacerlo. Pasado ese plazo, el dinero ya no se puede reclamar. Podemos preparar esas declaraciones atrasadas.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Tax Refund Tracking | Las Vegas",
  description:
    "Tax refund not here yet? We help you track it with the IRS in Las Vegas: pending, delayed or lost check. Service in English and Spanish.",
  breadcrumbLabel: "Track Your Tax Refund That Hasn't Arrived",
  service: { name: 'Tax refund tracking', serviceType: 'Tax refund tracking assistance' },
  hero: {
    eyebrow: "Refund tracking",
    heading: "Track Your Tax Refund",
    headingAccent: "That Hasn't Arrived",
    image: { src: heroImg, alt: 'Man on the couch looking at a notification on his phone' },
    paragraphs: [
      "Waiting for a refund that doesn't arrive causes a lot of anxiety, and most of the time there is a specific reason: the IRS is reviewing it, it is held by a law, or it was already sent and got lost along the way. We help you find out where it stands and what to do, straight to the point.",
      'We handle the three most common cases: pending, delayed and uncashed refunds. We check your status with the IRS tools and, if needed, help you prepare the corresponding request.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us to track your",
    headingAccent: "refund",
    intro: "You don't need to guess why your refund is taking so long. We review your case with you and explain what comes next.",
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'price', title: 'Flat price based on your situation', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'support', title: 'We explain your status', body: 'We check what the IRS says about your refund and put it into plain words.' },
      { icon: 'clock', title: 'We tell you how long to wait', body: 'We tell a normal wait from a real delay, so you know when to worry.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We speak your language, English or Spanish, and answer your questions without jargon, from the moment you walk in until we are done.' },
      { icon: 'afsp', title: 'Your case reviewed by a real person', body: "A person reviews your documents and the status of your refund. It's not just an online lookup." },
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
          { text: 'Checking your refund with the IRS "Where\'s My Refund?" tool' },
          { text: 'An explanation of your status and the most common reasons for a hold' },
          { text: 'Pending refund: we tell you whether the time you have been waiting is normal' },
          { text: 'Delayed refund: we identify why it was delayed and what to do' },
          { text: 'Uncashed refund: we help you prepare Form 3911 if your check was lost, arrived damaged or never arrived' },
          { text: 'Unclaimed refunds from years you did not file', href: '/en/taxes/personal-tax-return', description: "If you didn't file in previous years, the IRS may owe you money. There is a 3-year deadline to claim it." },
          { text: 'IRS identity verification', href: '/irs/verificacion-identidad', /* TODO EN: /en/irs/identity-verification */ description: 'If the IRS held your refund to verify your identity, we guide you step by step.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Official ID and Social Security number or ITIN' },
          { text: 'A copy of the tax return you filed, or the information from it' },
          { text: 'The date you filed your tax return and whether it was online or on paper' },
          { text: 'The exact refund amount shown on your tax return' },
          { text: 'Any letter or notice you received from the IRS' },
          { text: "Bank account information, or the check if you already received one you couldn't cash" },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who this service is for',
        items: [
          { text: 'People who already filed their tax return and are waiting for a refund' },
          { text: 'People who received an IRS letter about their refund' },
          { text: 'People who lost their refund check or received it damaged' },
          { text: 'People who have years without filing and believe the IRS owes them money' },
          { text: 'People with an ITIN or a Social Security number' },
        ],
      },
      {
        id: 'pendiente', nav: 'Pending', title: 'Pending refund',
        intro: 'The normal time has not passed yet. What to expect:',
        items: [
          { text: 'For tax returns filed online, the IRS usually issues the refund in less than 21 days' },
          { text: 'For paper tax returns, the process is slower: expect about 6 weeks or more' },
          { text: 'You can check your status in the IRS "Where\'s My Refund?" tool with your Social Security number or ITIN, your filing status and the exact refund amount' },
          { text: 'If it says they are reviewing your tax return, do not send it again: duplicating it can delay everything' },
        ],
      },
      {
        id: 'atrasado', nav: 'Delayed', title: 'Delayed refund',
        intro: 'More time than normal has passed. The most common causes:',
        items: [
          { text: 'IRS review: the IRS asks you to confirm some information or reviews your tax return before paying' },
          { text: 'The PATH Act: if you claimed the Earned Income Credit or the Additional Child Tax Credit, the IRS cannot issue your refund before mid-February' },
          { text: 'Offset: the IRS can use your refund to pay another debt, such as back taxes, child support or state debts' },
          { text: 'Identity verification: the IRS holds the refund until it confirms it is you', href: '/irs/verificacion-identidad', /* TODO EN: /en/irs/identity-verification */ description: 'We guide you step by step, but you are the one who completes the verification.' },
          { text: 'Mismatched information: a name, a number or an amount that differs from IRS records' },
        ],
      },
      {
        id: 'no-cobrado', nav: 'Uncashed', title: 'Uncashed refund',
        intro: 'The IRS says it sent it, but you did not receive it or could not cash it.',
        items: [
          { text: 'Lost, stolen or damaged check: it is requested with Form 3911, the refund trace request' },
          { text: 'Direct deposit that did not arrive: we confirm that the account and routing number were entered correctly on your tax return' },
          { text: 'We help you prepare Form 3911 with the right information' },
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
          { text: 'We cannot speed up the payment of your refund: the timing is up to the IRS.' },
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
      { title: 'Tell us what happened', body: "Bring your tax return information and any IRS letter. If you don't have everything, call us first and we will tell you what to bring." },
      { title: 'We check the status with you', body: 'We look up the status of your refund and explain in plain language, in English or Spanish, what it means and what is missing.' },
      { title: 'We tell you the next step', body: 'Wait, answer a letter, prepare Form 3911 or file a pending year: you decide with all the information.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Personal taxes', body: 'For individuals and families: W-2, 1099 contractors or with an ITIN.', href: '/en/taxes/personal-tax-return', image: { src: imgPersonales, alt: 'Tax forms, calculator and a wine-colored folder on a wooden desk' } },
      { title: 'Amended tax returns', body: 'If a previous tax return had an error, we correct it.', href: '/en/taxes/amended-returns', image: { src: imgNegocio, alt: 'Receipt, tablet with charts and papers on a workshop workbench' } },
      { title: 'IRS identity verification', body: 'If the IRS asked you to confirm your identity, we guide you step by step.', href: '/irs/verificacion-identidad', /* TODO EN: /en/irs/identity-verification */ image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'How long does a tax refund normally take?', a: 'If you filed online, the IRS usually issues it in less than 21 days. If it was on paper, expect about 6 weeks or more. These are general timeframes, not a promise, and the IRS can take longer in some cases.' },
      { q: 'Why is my refund still on hold?', a: 'The most common causes are an IRS review, the PATH Act (which holds refunds with the Earned Income Credit or Additional Child Tax Credit until mid-February), an offset for another debt or an identity verification.' },
      { q: 'What do I do if my refund check was lost or arrived damaged?', a: 'A trace is requested with Form 3911. We help you prepare it with the right information so the IRS can investigate and, if appropriate, issue a new check.' },
      { q: 'What if I did not file in previous years and the IRS owes me money?', a: 'To collect that refund you have to file the tax return for that year, and you only have 3 years to do it. After that, the money can no longer be claimed. We can prepare those past-due tax returns.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
