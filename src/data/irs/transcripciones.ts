import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/irs/datamultiservices-irs-transcripciones-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';
import imgAsesor from '../../assets/images/office/datamultiservices-asesor-oficina.webp';

const es: ServicePageContent = {
  title: "Transcripciones del IRS en Español | Las Vegas",
  description:
    "Te ayudamos a pedir tus transcripciones del IRS (cuenta, declaración, ingresos reportados) para un préstamo, inmigración o ayuda financiera. En Las Vegas.",
  breadcrumbLabel: "Transcripciones del IRS en Las Vegas",
  service: { name: 'Transcripciones del IRS', serviceType: 'IRS transcript request assistance' },
  hero: {
    eyebrow: "Transcripciones del IRS",
    heading: "Transcripciones del IRS",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Mano sacando hojas recién impresas de una impresora en casa' },
    imagePosition: "object-[50%_62%]",
    paragraphs: [
      'Una transcripción es un resumen oficial que el IRS emite de tu información fiscal. Te la piden para un préstamo de casa o de auto, para un trámite de inmigración, para la ayuda financiera para estudiar (FAFSA) o para ponerte al día con declaraciones que perdiste. Hay cinco tipos y cada uno sirve para algo distinto.',
      'Te ayudamos a elegir la que necesitas, a pedirla y a leerla, en español. Sin vueltas y sin pedir de más.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tus",
    headingAccent: "transcripciones del IRS",
    intro: 'Pedir la transcripción equivocada hace perder tiempo. Te decimos cuál necesitas antes de pedirla.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'support', title: 'Te decimos cuál pedir', body: 'Según para qué la necesites, te explicamos cuál de las cinco te sirve y de qué años.' },
      { icon: 'language', title: 'Te la explicamos en español', body: 'Las transcripciones están en inglés y llenas de códigos. Te explicamos qué dicen y qué significan.' },
      { icon: 'clock', title: 'Te decimos cuánto esperar', body: 'En línea suele ser rápido; por correo tarda más. Te explicamos cuál conviene según tu apuro.' },
      { icon: 'afsp', title: 'Revisión humana', body: 'Una persona revisa contigo que los datos de la transcripción coincidan con lo que declaraste.' },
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
          { text: 'Te ayudamos a elegir la transcripción que necesitas y los años que hay que pedir' },
          { text: 'Te ayudamos a pedirla: en línea con tu cuenta del IRS, por correo y, en algunos tipos, por teléfono' },
          { text: 'Explicación de qué dice tu transcripción, en español' },
          { text: 'Revisión de que los datos coincidan con tu declaración y tus documentos' },
          { text: 'Cuando falta un W-2 o un 1099, usamos la transcripción de ingresos reportados para completar tu declaración', href: '/taxes/declaracion-personal', description: 'Con esos datos preparamos tu declaración, incluso de años anteriores.' },
          { text: 'Si hay datos que no coinciden o hay una carta del IRS, te explicamos qué sigue', href: '/irs/resolucion-cartas', description: 'Cuando la transcripción muestra un ajuste o un saldo, te explicamos qué significa.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Identificación oficial y Social Security Number o ITIN Number' },
          { text: 'Los años que necesitas, y para qué la necesitas: préstamo, inmigración, ayuda financiera u otro trámite' },
          { text: 'Tu dirección actual y la que usaste en tu última declaración' },
          { text: 'Un teléfono y un correo electrónico propios, si la vas a pedir en línea desde tu cuenta del IRS' },
          { text: 'Si te la pide un banco o una oficina, lo que te pidan: nombre de la institución o formulario' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que necesitan comprobar sus ingresos para un préstamo' },
          { text: 'Quienes tienen un trámite de inmigración que pide prueba de impuestos' },
          { text: 'Estudiantes y familias que llenan la ayuda financiera para estudiar (FAFSA)' },
          { text: 'Quienes perdieron un W-2 o un 1099 o no tienen sus declaraciones' },
          { text: 'Personas con ITIN o con Social Security' },
        ],
      },
      {
        id: 'tipos', nav: 'Los cinco tipos', title: 'Los cinco tipos de transcripción',
        items: [
          { text: 'Account Transcript (de cuenta): muestra los movimientos de tu cuenta, como pagos, multas, ajustes y saldo. Sirve para ver cuánto debes o qué cambió el IRS' },
          { text: 'Return Transcript (de declaración): la mayor parte de los datos de tu declaración como la presentaste, sin los cambios posteriores. La suelen pedir bancos para préstamos y la ayuda financiera para estudiar' },
          { text: 'Record of Account (de cuenta y declaración): combina las dos anteriores. Sirve cuando necesitas ver la declaración y los cambios en un solo documento' },
          { text: 'Wage & Income Transcript (de ingresos reportados): lo que empleadores, bancos y otras fuentes le reportaron al IRS sobre ti, como W-2 y 1099. Sirve para declarar cuando perdiste un formulario' },
          { text: 'Verification of Non-filing (carta de no declaración): una carta del IRS que dice que no tiene una declaración tuya de ese año. Se pide a veces para ayuda financiera, programas de vivienda o trámites' },
        ],
      },
      {
        id: 'como', nav: 'Cómo se piden', title: 'Cómo se piden y cuánto tardan',
        items: [
          { text: 'En línea: con una cuenta en irs.gov, que se verifica con ID.me (una foto de tu identificación y de tu cara). Suele ser lo más rápido' },
          { text: 'Por correo: con el Formulario 4506-T. Tarda más, y se usa cuando no puedes verificarte en línea' },
          { text: 'Por teléfono: solo se piden así las de cuenta y de declaración, y te las envían por correo a tu dirección en el archivo del IRS. Las demás se piden en línea o con el Formulario 4506-T' },
          { text: 'Los datos del año más reciente pueden tardar en estar completos. Si es para un trámite con fecha, pídela con tiempo' },
          { text: 'Una transcripción no es lo mismo que una copia completa de tu declaración: esa se pide con el Formulario 4506, tarda más y puede tener costo' },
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
          { text: 'No podemos acelerar la entrega: el tiempo lo decide el IRS.' },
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
      { title: 'Cuéntanos para qué la necesitas', body: 'Préstamo, inmigración, ayuda financiera u otro trámite. Con eso te decimos qué transcripción pedir y de qué años.' },
      { title: 'La pedimos contigo', body: 'Te ayudamos a pedirla en línea, por correo o, en algunos tipos, por teléfono, según lo que te convenga.' },
      { title: 'Te explicamos qué dice', body: 'Cuando llega, la revisamos contigo, en español, y te decimos qué hacer con ella.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Taxes personales', body: 'Si perdiste un formulario, preparamos tu declaración con tus ingresos reportados.', href: '/taxes/declaracion-personal', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Enmiendas de impuestos', body: 'Si la transcripción muestra un dato distinto, vemos si hace falta corregir.', href: '/taxes/enmiendas', image: { src: imgNegocio, alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' } },
      { title: 'Auditorías con el IRS', body: 'Si el IRS va a revisar tu declaración, te explicamos qué pide y te ayudamos a ordenar tus documentos.', href: '/irs/auditorias', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuál es la diferencia entre una transcripción y una copia de mi declaración?', a: 'La transcripción es un resumen de los datos que el IRS tiene. Es gratuita y se puede pedir en línea. La copia es la declaración completa tal como la presentaste, se pide con el Formulario 4506, tarda más y puede tener costo. Para un préstamo o un trámite casi siempre alcanza con la transcripción.' },
      { q: '¿Qué transcripción me pide el banco para un préstamo?', a: 'Por lo general, la Return Transcript (de declaración), de los años que te pidan. A veces piden también la de ingresos reportados. Pregúntale al banco cuál y de qué años, y te ayudamos a pedirla.' },
      { q: '¿Para qué sirve la carta de no declaración?', a: 'Es una carta del IRS que dice que no tiene una declaración tuya de ese año. Se pide en algunos casos para ayuda financiera, programas de vivienda u otros trámites que exigen demostrar que no declaraste.' },
      { q: '¿Cómo la pido si no puedo crear la cuenta del IRS en línea?', a: 'Puedes pedirla por correo con el Formulario 4506-T, o por teléfono si es la de cuenta o la de declaración (las demás se piden en línea o con el Formulario 4506-T). Te llega a tu dirección en el archivo del IRS, así que revisa que esté al día. Tarda más que en línea, y por eso conviene pedirla con tiempo.' },
      { q: '¿Las transcripciones tienen todos los años?', a: 'Dependen del tipo. Las de cuenta y de declaración están disponibles por varios años. La de ingresos reportados suele cubrir más años que la de declaración, aunque los datos del año más reciente tardan en aparecer. Te decimos qué años sí puedes pedir según el trámite que tengas.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "IRS Transcripts Help | Las Vegas",
  description:
    "We help you request your IRS transcripts (account, return, wage and income) for a loan, immigration or financial aid. In Las Vegas, English or Spanish.",
  breadcrumbLabel: "IRS Transcripts in Las Vegas",
  service: { name: 'IRS transcripts', serviceType: 'IRS transcript request assistance' },
  hero: {
    eyebrow: "IRS transcripts",
    heading: "IRS Transcripts",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Hand taking freshly printed pages out of a home printer' },
    imagePosition: "object-[50%_62%]",
    paragraphs: [
      'A transcript is an official summary the IRS issues of your tax information. You may be asked for it for a home or car loan, for an immigration process, for student financial aid (FAFSA) or to catch up on tax returns you missed. There are five types and each one is used for something different.',
      'We help you choose the one you need, request it and read it, in English or Spanish. No runaround and no asking for more than needed.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "IRS transcripts",
    intro: 'Requesting the wrong transcript wastes time. We tell you which one you need before you request it.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'price', title: 'Clear price before we start', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'support', title: 'We tell you which one to request', body: 'Depending on what you need it for, we explain which of the five works for you and for which years.' },
      { icon: 'language', title: 'We explain it in plain words', body: 'Transcripts are full of codes. We explain what they say and what they mean, in English or Spanish.' },
      { icon: 'clock', title: 'We tell you how long to wait', body: 'Online is usually fast; by mail takes longer. We explain which one makes sense depending on your rush.' },
      { icon: 'afsp', title: 'Human review', body: 'A person goes over the transcript with you to check that the data matches what you filed.' },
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
          { text: 'We help you choose the transcript you need and the years to request' },
          { text: 'We help you request it: online with your IRS account, by mail and, for some types, by phone' },
          { text: 'An explanation of what your transcript says, in English or Spanish' },
          { text: 'Checking that the data matches your tax return and your documents' },
          { text: 'When a W-2 or 1099 is missing, we use the wage and income transcript to complete your tax return', href: '/en/taxes/personal-tax-return', description: 'With that data we prepare your tax return, even for previous years.' },
          { text: 'If data does not match or there is an IRS letter, we explain what comes next', href: '/en/irs/irs-letters', description: 'When the transcript shows an adjustment or a balance, we explain what it means.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Official ID and Social Security number or ITIN' },
          { text: 'The years you need, and what you need it for: loan, immigration, financial aid or another process' },
          { text: 'Your current address and the one you used on your last tax return' },
          { text: 'Your own phone and email, if you will request it online from your IRS account' },
          { text: 'If a bank or an office is asking for it, whatever they asked for: the name of the institution or the form' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who this service is for',
        items: [
          { text: 'People who need to prove their income for a loan' },
          { text: 'People with an immigration process that requires proof of taxes' },
          { text: 'Students and families filling out student financial aid (FAFSA)' },
          { text: 'People who lost a W-2 or 1099 or do not have their tax returns' },
          { text: 'People with an ITIN or a Social Security number' },
        ],
      },
      {
        id: 'tipos', nav: 'The five types', title: 'The five types of transcript',
        items: [
          { text: 'Account Transcript: shows the activity on your account, such as payments, penalties, adjustments and balance. It helps you see how much you owe or what the IRS changed' },
          { text: 'Return Transcript: most of the data from your tax return as you filed it, without later changes. Banks often ask for it for loans, and so does student financial aid' },
          { text: 'Record of Account: combines the two above. It is useful when you need to see the tax return and the changes in a single document' },
          { text: 'Wage & Income Transcript: what employers, banks and other sources reported to the IRS about you, such as W-2s and 1099s. It is useful for filing when you lost a form' },
          { text: 'Verification of Non-filing: a letter from the IRS saying it has no tax return on file for you for that year. It is sometimes requested for financial aid, housing programs or other processes' },
        ],
      },
      {
        id: 'como', nav: 'How to request', title: 'How to request and how long it takes',
        items: [
          { text: 'Online: with an account on irs.gov, verified with ID.me (a photo of your ID and of your face). It is usually the fastest' },
          { text: 'By mail: with Form 4506-T. It takes longer, and it is used when you cannot verify online' },
          { text: 'By phone: only the account and return transcripts can be requested this way, and they are mailed to the address the IRS has on file. The others are requested online or with Form 4506-T' },
          { text: 'Data for the most recent year may take a while to be complete. If it is for a process with a deadline, request it early' },
          { text: 'A transcript is not the same as a full copy of your tax return: that is requested with Form 4506, takes longer and may have a fee' },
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
          { text: 'We cannot speed up delivery: the timing is up to the IRS.' },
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
      { title: 'Tell us what you need it for', body: 'Loan, immigration, financial aid or another process. With that we tell you which transcript to request and for which years.' },
      { title: 'We request it with you', body: 'We help you request it online, by mail or, for some types, by phone, whichever suits you best.' },
      { title: 'We explain what it says', body: 'When it arrives, we review it with you, in English or Spanish, and tell you what to do with it.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Personal taxes', body: 'If you lost a form, we prepare your tax return with your reported income.', href: '/en/taxes/personal-tax-return', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'Amended tax returns', body: 'If the transcript shows different data, we see whether a correction is needed.', href: '/en/taxes/amended-returns', image: { src: imgNegocio, alt: 'Receipt, tablet with charts and papers on a workshop workbench' } },
      { title: 'IRS audits', body: 'If the IRS is going to review your tax return, we explain what it asks for and help you organize your documents.', href: '/en/irs/audits', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'What is the difference between an IRS transcript and a copy of my tax return?', a: 'A transcript is a summary of the data the IRS has. It is free and can be requested online. A copy is the complete tax return exactly as you filed it, it is requested with Form 4506, takes longer and may have a fee. For a loan or a process, the transcript is almost always enough.' },
      { q: 'Which IRS transcript does the bank need for a loan?', a: 'Usually the Return Transcript, for the years they ask for. Sometimes they also ask for the wage and income one. Ask the bank which one and for which years, and we help you request it.' },
      { q: 'What is a verification of non-filing letter for?', a: 'It is a letter from the IRS saying it has no tax return on file for you for that year. It is requested in some cases for financial aid, housing programs or other processes that require proof that you did not file.' },
      { q: "How do I request a transcript if I can't create the IRS online account?", a: 'You can request it by mail with Form 4506-T, or by phone if it is the account or return transcript (the others are requested online or with Form 4506-T). It is sent to the address the IRS has on file, so check that it is up to date. It takes longer than online, so it is best to request it early.' },
      { q: 'Do IRS transcripts cover every year?', a: 'It depends on the type. Account and return transcripts are available for several years. The wage and income transcript usually covers more years than the return transcript, although data for the most recent year takes a while to appear. We tell you which years you can request depending on your process.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
