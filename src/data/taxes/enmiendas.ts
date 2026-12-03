import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/taxes/datamultiservices-taxes-enmiendas-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';
import imgIrs from '../../assets/images/megamenu/datamultiservices-ayuda-irs.webp';

const es: ServicePageContent = {
  title: "Enmiendas de Impuestos (1040-X) | Las Vegas",
  description:
    "Corregimos tu declaración con el Formulario 1040-X: ingresos omitidos, dependientes, deducciones o estado civil. Te decimos si conviene enmendar o no.",
  breadcrumbLabel: "Enmiendas de Impuestos (Formulario 1040-X) en Las Vegas",
  service: { name: 'Enmiendas de impuestos (Formulario 1040-X)', serviceType: 'Amended tax return preparation' },
  hero: {
    eyebrow: "Enmiendas de impuestos",
    heading: "Enmiendas de Impuestos (Formulario 1040-X)",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Mano sacando un sobre del buzón de un edificio de departamentos' },
    paragraphs: [
      'Todos cometemos errores, y en taxes un error no tiene que quedarse para siempre. Si tu declaración tuvo un dato equivocado o te faltó incluir algo, se corrige con una declaración enmendada, el Formulario 1040-X. Puede ser de este año, de uno anterior, hecha con nosotros o con otra persona.',
      'Antes de enmendar, revisamos contigo si de verdad conviene. A veces el IRS corrige solo un error de cuentas, y a veces enmendar sale más caro que dejar las cosas como están. Te lo decimos con claridad.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "enmienda de impuestos",
    intro: 'Una enmienda mal hecha puede crear más problemas. La revisamos contigo, en español, antes de enviarla.',
    image: { src: featureImg, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" },
    items: [
      { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'support', title: 'Te decimos si conviene enmendar', body: 'Revisamos tu declaración anterior y te explicamos con honestidad si vale la pena corregirla.' },
      { icon: 'afsp', title: 'Revisión humana de cada enmienda', body: 'Una persona la revisa antes de enviarla. No es solo un software automático.' },
      { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y respondemos tus dudas sin tecnicismos, desde que llegas hasta que terminamos.' },
      { icon: 'clock', title: 'Te explicamos los tiempos', body: 'El IRS puede tardar unas 16 semanas en procesar una enmienda. Te decimos qué esperar y cómo darle seguimiento.' },
      { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Preparamos tu enmienda tengas Social Security o ITIN Number.' },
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
          { text: 'Revisión de tu declaración anterior para encontrar el error o lo que faltó' },
          { text: 'Preparación del Formulario 1040-X, para corregir tu declaración federal' },
          { text: 'Enmiendas estatales cuando el cambio afecta también tu declaración del estado' },
          { text: 'Correcciones de ingresos que no se incluyeron, dependientes, estado civil, deducciones o créditos' },
          { text: 'Enmiendas de declaraciones hechas por otra persona o por ti mismo' },
          { text: 'Explicación de los tiempos del IRS y cómo darle seguimiento', href: '/taxes/seguimiento-reembolso', description: 'Si tu reembolso o tu enmienda se retrasa, te ayudamos a rastrearlo.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Identificación oficial y Social Security Number o ITIN Number' },
          { text: 'Copia de la declaración que quieres corregir, la original tal como se presentó' },
          { text: 'Los documentos nuevos o corregidos: un W-2 o 1099 que no se incluyó, comprobantes de gastos, actas de dependientes' },
          { text: 'Cualquier carta o aviso que hayas recibido del IRS sobre esa declaración' },
          { text: 'Información de cuenta bancaria si quieres recibir un reembolso por depósito directo' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que descubrieron un error en una declaración ya presentada' },
          { text: 'Quienes olvidaron incluir un ingreso, un dependiente o una deducción' },
          { text: 'Quienes recibieron un documento corregido después de declarar' },
          { text: 'Quienes declararon con otra persona y quieren una segunda revisión' },
          { text: 'Personas con ITIN o con Social Security' },
        ],
      },
      {
        id: 'cuando', nav: 'Cuándo enmendar', title: 'Cuándo enmendar y cuándo no',
        intro: 'No toda diferencia requiere una enmienda. Revisamos tu caso contigo.',
        items: [
          { text: 'Sí conviene enmendar si omitiste un ingreso, un dependiente o un crédito, o si cambió tu estado civil o tu elegibilidad' },
          { text: 'Normalmente no hace falta si solo hubo un error de cuentas: el IRS lo corrige solo y te avisa por carta' },
          { text: 'Tampoco hace falta enmendar si olvidaste adjuntar un formulario: el IRS por lo general te lo pide por carta' },
          { text: 'Plazo para reclamar un reembolso: 3 años desde que presentaste tu declaración, o 2 años desde que pagaste el impuesto, el que sea más largo' },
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
          { text: 'No prometemos que el IRS apruebe la enmienda ni cuánto tardará: el resultado y el tiempo los decide el IRS.' },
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
      { title: 'Trae la declaración que quieres corregir', body: 'Trae la copia de la declaración y los documentos nuevos. Si no la tienes, llámanos antes y vemos cómo conseguirla.' },
      { title: 'Preparamos y revisamos contigo', body: 'Preparamos el Formulario 1040-X y lo revisamos contigo, explicándote en español qué cambia y por qué.' },
      { title: 'La enviamos y te decimos qué esperar', body: 'Presentamos tu enmienda y te explicamos los tiempos del IRS, que pueden ser de unas 16 semanas, y cómo consultar su estado.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Taxes personales', body: 'Para individuos y familias: W-2, contratistas 1099 o con ITIN.', href: '/taxes/declaracion-personal', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Seguimiento de tu reembolso', body: 'Si tu reembolso no ha llegado, te ayudamos a rastrearlo con el IRS.', href: '/taxes/seguimiento-reembolso', image: { src: imgNegocio, alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' } },
      { title: 'Resolver una carta del IRS', body: 'Te explicamos qué dice tu carta y qué hacer.', href: '/irs/resolucion-cartas', image: { src: imgIrs, alt: 'Persona leyendo una carta con otros sobres sobre el mesón de una cocina' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuánto tiempo tengo para enmendar mi declaración y pedir un reembolso?', a: 'Para reclamar un reembolso tienes 3 años desde que presentaste tu declaración original, o 2 años desde que pagaste el impuesto, lo que sea más largo. Pasado ese plazo, el IRS ya no devuelve el dinero.' },
      { q: '¿Cuánto tarda el IRS en procesar una enmienda?', a: 'Por lo general, hasta unas 16 semanas, y a veces más. Es mucho más lento que una declaración normal, así que conviene tener paciencia y no enviar una segunda enmienda por lo mismo.' },
      { q: '¿Tengo que enmendar si cometí un error de cuentas?', a: 'Normalmente no. El IRS corrige los errores de cuentas por su cuenta y te avisa por carta. Enmendar se hace cuando cambian datos de fondo, como ingresos, dependientes, estado civil, deducciones o créditos.' },
      { q: '¿Pueden enmendar una declaración que hizo otra persona?', a: 'Sí. La revisamos y, si encontramos un error o algo que faltó, preparamos la enmienda correspondiente. No importa quién hizo la declaración original.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Amended Tax Returns (Form 1040-X) | Las Vegas",
  description:
    "We correct your tax return with Form 1040-X in Las Vegas: missed income, dependents, deductions or filing status. We tell you if amending is worth it.",
  breadcrumbLabel: "Amended Tax Returns (Form 1040-X) in Las Vegas",
  service: { name: 'Amended tax returns (Form 1040-X)', serviceType: 'Amended tax return preparation' },
  hero: {
    eyebrow: "Amended tax returns",
    heading: "Amended Tax Returns (Form 1040-X)",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Hand taking an envelope out of the mailbox of an apartment building' },
    paragraphs: [
      "We all make mistakes, and a tax mistake doesn't have to stay forever. If your tax return had a wrong entry or you left something out, it is fixed with an amended return, Form 1040-X. It can be for this year or a previous one, prepared by us or by someone else.",
      'Before amending, we review with you whether it is really worth it. Sometimes the IRS fixes a math error on its own, and sometimes amending costs more than leaving things as they are. We tell you plainly.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "amended return",
    intro: 'A badly done amendment can create more problems. We review it with you, in plain language, in English or Spanish, before sending it.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" },
    items: [
      { icon: 'price', title: 'Flat price based on your situation', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'support', title: 'We tell you if amending is worth it', body: 'We review your previous tax return and honestly explain whether it is worth correcting.' },
      { icon: 'afsp', title: 'Every amendment reviewed by a real person', body: "A person reviews it before it is sent. It's not just automatic software." },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We speak your language, English or Spanish, and answer your questions without jargon, from the moment you walk in until we are done.' },
      { icon: 'clock', title: 'We explain the timelines', body: 'The IRS can take about 16 weeks to process an amended return. We tell you what to expect and how to follow up.' },
      { icon: 'idcard', title: 'With SSN or ITIN', body: 'We prepare your amended return whether you have a Social Security number or an ITIN.' },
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
          { text: 'Review of your previous tax return to find the error or what was missing' },
          { text: 'Preparing Form 1040-X to correct your federal tax return' },
          { text: 'State amended returns when the change also affects your state tax return' },
          { text: 'Corrections for income that was not included, dependents, filing status, deductions or credits' },
          { text: 'Amended returns for tax returns prepared by someone else or by yourself' },
          { text: 'An explanation of IRS timelines and how to follow up', href: '/en/taxes/refund-tracking', description: 'If your refund or your amended return is delayed, we help you track it.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Official ID and Social Security number or ITIN' },
          { text: 'A copy of the tax return you want to correct, the original as it was filed' },
          { text: 'The new or corrected documents: a W-2 or 1099 that was not included, expense receipts, dependents\' records' },
          { text: 'Any letter or notice you received from the IRS about that tax return' },
          { text: 'Bank account information if you want to receive a refund by direct deposit' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who this service is for',
        items: [
          { text: 'People who discovered an error in a tax return they already filed' },
          { text: 'People who forgot to include income, a dependent or a deduction' },
          { text: 'People who received a corrected document after filing' },
          { text: 'People whose return was prepared by someone else and want a second review' },
          { text: 'People with an ITIN or a Social Security number' },
        ],
      },
      {
        id: 'cuando', nav: 'When to amend', title: 'When to amend and when not to',
        intro: 'Not every difference requires an amended return. We review your case with you.',
        items: [
          { text: 'Amending makes sense if you left out income, a dependent or a credit, or if your filing status or eligibility changed' },
          { text: 'It is normally not needed if there was only a math error: the IRS fixes it on its own and notifies you by letter' },
          { text: 'You also do not need to amend if you forgot to attach a form: the IRS generally asks you for it by letter' },
          { text: 'Deadline to claim a refund: 3 years from when you filed your tax return, or 2 years from when you paid the tax, whichever is later' },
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
          { text: 'We do not promise that the IRS will approve the amended return or how long it will take: the result and the timing are up to the IRS.' },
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
      { title: 'Bring the tax return you want to correct', body: "Bring a copy of the tax return and the new documents. If you don't have it, call us first and we will see how to get it." },
      { title: 'We prepare it and review it with you', body: 'We prepare Form 1040-X and review it with you, explaining in plain language, in English or Spanish, what changes and why.' },
      { title: 'We send it and tell you what to expect', body: 'We file your amended return and explain the IRS timelines, which can be about 16 weeks, and how to check its status.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Personal taxes', body: 'For individuals and families: W-2, 1099 contractors or with an ITIN.', href: '/en/taxes/personal-tax-return', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'Refund tracking', body: "If your refund hasn't arrived, we help you track it with the IRS.", href: '/en/taxes/refund-tracking', image: { src: imgNegocio, alt: 'Receipt, tablet with charts and papers on a workshop workbench' } },
      { title: 'Resolve an IRS letter', body: 'We explain what your letter says and what to do.', href: '/irs/resolucion-cartas', /* TODO EN: /en/irs/irs-letters */ image: { src: imgIrs, alt: 'Person reading a letter with other envelopes on a kitchen counter' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'How long do I have to amend my tax return and claim a refund?', a: 'To claim a refund you have 3 years from when you filed your original tax return, or 2 years from when you paid the tax, whichever is later. After that, the IRS no longer returns the money.' },
      { q: 'How long does the IRS take to process an amended return?', a: 'Generally up to about 16 weeks, and sometimes more. It is much slower than a regular tax return, so it pays to be patient and not send a second amended return for the same thing.' },
      { q: 'Do I have to amend my return if I made a math error?', a: 'Normally no. The IRS corrects math errors on its own and notifies you by letter. You amend when underlying information changes, such as income, dependents, filing status, deductions or credits.' },
      { q: 'Can you amend a tax return that someone else prepared?', a: 'Yes. We review it and, if we find an error or something that was missing, we prepare the corresponding amended return. It does not matter who prepared the original tax return.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
