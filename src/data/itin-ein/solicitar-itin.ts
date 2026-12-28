import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgPersonales from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-negocio.webp';

const es: ServicePageContent = {
  title: "Solicitar ITIN Number en Español | Las Vegas",
  description:
    "Te ayudamos a completar el Formulario W-7 y a reunir tus documentos para solicitar tu ITIN Number, junto con tu declaración de taxes. En español, en Las Vegas.",
  breadcrumbLabel: "Solicitar tu ITIN Number en Las Vegas",
  service: { name: 'Solicitud de ITIN Number', serviceType: 'ITIN application assistance' },
  hero: {
    eyebrow: "Solicitud de ITIN",
    heading: "Solicitar tu ITIN Number",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Persona llenando un formulario de solicitud junto a un pasaporte azul, unas llaves y una mochila vino' },
    paragraphs: [
      'Si trabajas en Estados Unidos pero no puedes tener Social Security, el IRS te da un ITIN Number para que puedas declarar tus impuestos y cumplir con la ley. Se pide con el Formulario W-7, que va junto con tu declaración de impuestos.',
      'Te ayudamos a completar el W-7 y a reunir tus documentos, en español, y te explicamos cada paso antes de enviar nada al IRS. Un error en la solicitud puede retrasar tu número por meses.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "solicitud de ITIN",
    intro: 'Pedir un ITIN por primera vez se complica con facilidad. Revisamos todo contigo antes de enviarlo.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'idcard', title: 'Te ayudamos con el W-7', body: 'Completamos el formulario contigo, con tus datos escritos como los pide el IRS.' },
      { icon: 'support', title: 'Te ayudamos a reunir tus documentos', body: 'Te decimos cuáles documentos sirven para probar tu identidad y tu país de origen, y cuáles no.' },
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos el formulario y cada paso, sin tecnicismos.' },
      { icon: 'clock', title: 'Te decimos qué esperar', body: 'Te contamos cuánto suele tardar el IRS, sin prometer plazos que decide el IRS.' },
      { icon: 'afsp', title: 'Revisión humana', body: 'Una persona revisa tu formulario y tus documentos antes de enviarlo. No es solo un software automático.' },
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
          { text: 'Te ayudamos a completar el Formulario W-7, la solicitud de ITIN' },
          { text: 'Te ayudamos a reunir tus documentos de identidad y de extranjería, y revisamos que sean los que el IRS acepta' },
          { text: 'Preparación de tu declaración de impuestos, que va junto con la solicitud', href: '/taxes/declaracion-personal', description: 'El ITIN se pide con una declaración federal, y la preparamos contigo.' },
          { text: 'Solicitud de ITIN para tu cónyuge o tus dependientes, cuando también lo necesitan' },
          { text: 'Explicación de cómo se entregan los documentos al IRS y de qué opciones hay' },
          { text: 'Explicación de cuánto suele tardar el IRS y de cómo saber si ya te asignó el número' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Pasaporte vigente: es el único documento que prueba por sí solo tu identidad y tu país de origen' },
          { text: 'Si no tienes pasaporte vigente: una combinación de al menos dos documentos de una lista del IRS, como una identificación nacional con foto, una licencia de manejar extranjera, una visa o un acta de nacimiento' },
          { text: 'Para dependientes: el acta de nacimiento, original o una copia oficial de la oficina que la emitió. Es obligatoria si es menor de 18 años y no presenta pasaporte' },
          { text: 'Para dependientes: prueba de que viven en Estados Unidos, salvo que su pasaporte muestre la fecha de entrada al país. Para los niños, registros médicos o escolares; desde los 18 años, registros escolares, contrato de arriendo, cuentas de servicios o estados de cuenta del banco. El acta de nacimiento no sirve como esta prueba' },
          { text: 'Tus W-2, 1099 y otros documentos de ingresos del año que vas a declarar' },
          { text: 'Datos de tu cónyuge e hijos, si los incluyes en la declaración' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que deben declarar impuestos en Estados Unidos y no pueden tener Social Security' },
          { text: 'Quienes nunca han tenido un ITIN' },
          { text: 'Cónyuges y dependientes de quien declara, que también necesitan un número' },
        ],
      },
      {
        id: 'documentos-irs', nav: 'Cómo se entregan', title: 'Cómo se entregan los documentos al IRS',
        intro: 'El W-7 pide documentos que prueban quién eres. Hay dos caminos, y te explicamos los dos antes de que decidas:',
        items: [
          { text: 'Enviarlos por correo al IRS junto con tu solicitud. El IRS los revisa y los devuelve por correo' },
          { text: 'Llevarlos a una oficina del IRS (Taxpayer Assistance Center) para que los revisen en persona, siguiendo las instrucciones del IRS' },
          { text: 'Según el documento, el IRS acepta el original o una copia oficial sellada por la agencia que lo emitió' },
          { text: 'Elijas la opción que elijas, te ayudamos a hacer el seguimiento de tu solicitud' },
        ],
      },
      {
        id: 'tiempos', nav: 'Cuánto tarda', title: 'Cuánto suele tardar',
        items: [
          { text: 'El ITIN se pide junto con tu declaración, así que el trámite empieza cuando la presentas' },
          { text: 'El IRS suele tardar entre 7 y 11 semanas en asignar el número, y más en temporada alta' },
          { text: 'Cuando el IRS lo asigna, te manda una carta con tu número por correo' },
          { text: 'Si falta algún dato o documento, el IRS te escribe y el trámite se alarga' },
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
          { text: 'El ITIN no es un trámite de inmigración: no te da estatus ni permiso de trabajo, y no tramitamos Social Security.' },
          { text: 'No prometemos cuánto tardará el IRS en asignarte el número: lo decide el IRS.' },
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
      { title: 'Trae tus documentos', body: 'Con tu pasaporte u otros documentos de identidad y tus papeles de ingresos. Si no sabes qué traer, llámanos antes y te lo confirmamos.' },
      { title: 'Completamos el W-7 y tu declaración', body: 'Llenamos la solicitud y preparamos tu declaración contigo, y te explicamos cada parte antes de enviarla.' },
      { title: 'Te decimos qué esperar', body: 'Te explicamos cómo se entregan los documentos al IRS y cuánto suele tardar, y te avisamos qué hacer cuando llegue tu número.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Taxes personales', body: 'El ITIN se pide con tu declaración. La preparamos contigo.', href: '/taxes/declaracion-personal', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Renovar tu ITIN Number', body: 'Si ya tienes un ITIN y venció, te ayudamos a renovarlo.', href: '/itin-ein/renovar-itin', image: { src: imgPersonales, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' } },
      { title: 'Solicitar un EIN para tu negocio', body: 'Si tienes un negocio, te ayudamos a pedir su número de identificación.', href: '/itin-ein/solicitar-ein', image: { src: imgNegocio, alt: 'Cliente pagando con tarjeta en el mostrador de una tienda pequeña' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Qué documentos necesito para solicitar el ITIN?', a: 'Un pasaporte vigente, que por sí solo prueba tu identidad y tu país de origen, o, si no lo tienes, una combinación de al menos dos documentos de una lista del IRS. Te decimos cuáles sirven según tu caso.' },
      { q: '¿Tengo que mandar mis documentos al IRS?', a: 'El IRS necesita ver tus documentos de identidad. Se pueden enviar por correo, y el IRS los devuelve, o llevar a una oficina del IRS. Te explicamos las dos opciones antes de que decidas.' },
      { q: '¿Se puede pedir el ITIN sin hacer la declaración?', a: 'Por lo general, no: el ITIN se pide con una declaración de impuestos federal, y por eso preparamos tu declaración junto con la solicitud del W-7. Hay excepciones, como ciertos casos de intereses de hipoteca, ingresos con retención o beneficios de un tratado. Si tu caso es una de ellas, te ayudamos a preparar la solicitud con los documentos que pide esa excepción.' },
      { q: '¿Qué necesita mi hijo para sacar el ITIN?', a: 'Su acta de nacimiento (original o una copia oficial), si es menor de 18 años y no tiene pasaporte, y una prueba de que vive en Estados Unidos, como registros médicos o escolares. El acta prueba quién es, pero no que vive aquí: se necesitan los dos. Te decimos qué documentos sirven en tu caso.' },
      { q: '¿Cuánto tarda el IRS en dar el ITIN?', a: 'Por lo general, entre 7 y 11 semanas, y puede tardar más en temporada de impuestos. El tiempo lo decide el IRS, y no podemos prometerte un plazo.' },
      { q: '¿El ITIN me da permiso de trabajo o Social Security?', a: 'No. El ITIN sirve solo para declarar impuestos. No da permiso de trabajo, no cambia tu estatus migratorio y no da derecho a beneficios del Seguro Social.' },
    ],
  },
};


const en: ServicePageContent = {
  title: "Apply for an ITIN Number in Las Vegas | W-7 Help",
  description:
    "We help you complete Form W-7 and gather your documents to apply for your ITIN number, along with your tax return. In English or Spanish, in Las Vegas.",
  breadcrumbLabel: "Apply for Your ITIN Number in Las Vegas",
  service: { name: 'ITIN number application', serviceType: 'ITIN application assistance' },
  hero: {
    eyebrow: "ITIN application",
    heading: "Apply for Your ITIN Number",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Person filling out an application form next to a blue passport, a set of keys and a wine-colored backpack' },
    paragraphs: [
      'If you work in the United States but cannot get a Social Security number, the IRS gives you an ITIN number so you can file your taxes and comply with the law. It is requested with Form W-7, which goes together with your tax return.',
      'We help you complete Form W-7 and gather your documents, in English or Spanish, and we explain each step before anything is sent to the IRS. A mistake on the application can delay your number for months.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "ITIN application",
    intro: 'Applying for an ITIN for the first time can easily get complicated. We review everything with you before sending it.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'price', title: 'Fixed price based on your situation', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'idcard', title: 'We help you with Form W-7', body: 'We complete the form with you, with your information written the way the IRS requires.' },
      { icon: 'support', title: 'We help you gather your documents', body: 'We tell you which documents can prove your identity and your foreign status, and which cannot.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain the form and every step, without jargon.' },
      { icon: 'clock', title: 'We tell you what to expect', body: 'We tell you how long the IRS usually takes, without promising timelines that the IRS decides.' },
      { icon: 'afsp', title: 'Reviewed by a person', body: 'A person reviews your form and your documents before they are sent. It is not just automated software.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "in this service",
    groups: [
      {
        id: 'incluye', nav: "What's included", title: "What's included in this service",
        items: [
          { text: 'We help you complete Form W-7, the ITIN application' },
          { text: 'We help you gather your identity and foreign-status documents, and we check that they are the ones the IRS accepts' },
          { text: 'Preparation of your tax return, which goes together with the application', href: '/en/taxes/personal-tax-return', description: 'An ITIN is requested with a federal tax return, and we prepare it with you.' },
          { text: 'ITIN application for your spouse or your dependents, when they also need one' },
          { text: 'An explanation of how documents are submitted to the IRS and what options there are' },
          { text: 'An explanation of how long the IRS usually takes and how to know whether it has already assigned your number' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Valid passport: it is the only document that proves both your identity and your country of origin on its own' },
          { text: "If you don't have a valid passport: a combination of at least two documents from an IRS list, such as a national photo ID, a foreign driver's license, a visa or a birth certificate" },
          { text: 'For dependents: their birth certificate, original or an official copy from the agency that issued it. It is required if they are under 18 and do not submit a passport' },
          { text: 'For dependents: proof that they live in the United States, unless their passport shows their date of entry into the country. For children, medical or school records; from age 18, school records, a rental agreement, utility bills or bank statements. A birth certificate does not count as this proof' },
          { text: 'Your W-2s, 1099s and other income documents for the year you are filing' },
          { text: 'Information about your spouse and children, if you include them on the return' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who must file taxes in the United States and cannot get a Social Security number' },
          { text: 'People who have never had an ITIN' },
          { text: 'Spouses and dependents of the person filing who also need a number' },
        ],
      },
      {
        id: 'documentos-irs', nav: 'How documents are submitted', title: 'How documents are submitted to the IRS',
        intro: 'Form W-7 asks for documents that prove who you are. There are two ways to do it, and we explain both before you decide:',
        items: [
          { text: 'Mail them to the IRS along with your application. The IRS reviews them and mails them back' },
          { text: 'Take them to an IRS office (Taxpayer Assistance Center) to have them reviewed in person, following IRS instructions' },
          { text: 'Depending on the document, the IRS accepts the original or an official copy stamped by the agency that issued it' },
          { text: 'Whichever option you choose, we help you follow up on your application' },
        ],
      },
      {
        id: 'tiempos', nav: 'How long it takes', title: 'How long it usually takes',
        items: [
          { text: 'The ITIN is requested along with your tax return, so the process starts when you file it' },
          { text: 'The IRS usually takes between 7 and 11 weeks to assign the number, and longer during peak season' },
          { text: 'When the IRS assigns it, it mails you a letter with your number' },
          { text: 'If any information or document is missing, the IRS writes to you and the process takes longer' },
        ],
      },
      {
        id: 'no-cubre', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We prefer that you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not represent you before the IRS, including in audits.' },
          { text: 'We do not represent you in collections: tax debts, payment plans or Offer in Compromise.' },
          { text: 'We do not represent you in IRS appeals.' },
          { text: 'An ITIN is not an immigration process: it does not give you status or work authorization, and we do not handle Social Security.' },
          { text: 'We do not promise how long the IRS will take to assign your number: the IRS decides.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come to the office', body: 'Walk-ins welcome, first come, first served, including evenings and Saturdays.' },
      { title: 'Bring your documents', body: "With your passport or other identity documents and your income papers. If you don't know what to bring, call us first and we will confirm it." },
      { title: 'We complete Form W-7 and your return', body: 'We fill out the application and prepare your return with you, and explain each part before it is sent.' },
      { title: 'We tell you what to expect', body: 'We explain how documents are submitted to the IRS and how long it usually takes, and tell you what to do when your number arrives.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Personal taxes', body: 'The ITIN is requested with your return. We prepare it with you.', href: '/en/taxes/personal-tax-return', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'Renew your ITIN number', body: 'If you already have an ITIN and it has expired, we help you renew it.', href: '/en/itin-ein/itin-renewal', image: { src: imgPersonales, alt: 'Tax forms, calculator and a wine-colored folder on a wooden desk' } },
      { title: 'Apply for an EIN for your business', body: 'If you have a business, we help you request its identification number.', href: '/en/itin-ein/ein-application', image: { src: imgNegocio, alt: 'Customer paying by card at the counter of a small shop' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    items: [
      { q: 'What documents do I need to apply for an ITIN?', a: 'A valid passport, which on its own proves your identity and your country of origin, or, if you do not have one, a combination of at least two documents from an IRS list. We tell you which ones work in your case.' },
      { q: 'Do I have to mail my documents to the IRS?', a: 'The IRS needs to see your identity documents. They can be mailed, and the IRS sends them back, or taken to an IRS office. We explain both options before you decide.' },
      { q: 'Can I apply for an ITIN without filing a tax return?', a: 'Generally, no: an ITIN is requested with a federal tax return, which is why we prepare your return together with the Form W-7 application. There are exceptions, such as certain cases involving mortgage interest, income subject to withholding or tax treaty benefits. If your case is one of them, we help you prepare the application with the documents that exception requires.' },
      { q: 'What does my child need to get an ITIN?', a: 'Their birth certificate (original or an official copy), if they are under 18 and do not have a passport, and proof that they live in the United States, such as medical or school records. The birth certificate proves who they are, but not that they live here: both are needed. We tell you which documents work in your case.' },
      { q: 'How long does the IRS take to issue an ITIN?', a: 'Generally between 7 and 11 weeks, and it can take longer during tax season. The IRS decides the timing, and we cannot promise you a timeline.' },
      { q: 'Does an ITIN give me work authorization or a Social Security number?', a: 'No. An ITIN is used only to file taxes. It does not give work authorization, does not change your immigration status and does not entitle you to Social Security benefits.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
