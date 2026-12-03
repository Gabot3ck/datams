import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/itin-ein/datamultiservices-itin-ein-renovar-itin-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgItin from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';

const es: ServicePageContent = {
  title: "Renovar ITIN Number en Español | Las Vegas",
  description:
    "¿Venció tu ITIN Number? Te ayudamos a renovarlo con el Formulario W-7 y a reunir tus documentos, antes de declarar. En español, en Las Vegas.",
  breadcrumbLabel: "Renovar tu ITIN Number en Las Vegas",
  service: { name: 'Renovación de ITIN Number', serviceType: 'ITIN renewal assistance' },
  hero: {
    eyebrow: "Renovación de ITIN",
    heading: "Renovar tu ITIN Number",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos sosteniendo una carta antigua junto a los papeles de impuestos de este año y una mochila escolar' },
    paragraphs: [
      'Un ITIN no dura para siempre. Si no lo usas en una declaración de impuestos durante tres años seguidos, vence. Y si intentas declarar con un ITIN vencido, el IRS puede retrasar tu reembolso y negar ciertos créditos hasta que lo renueves.',
      'Te ayudamos a revisar si tu ITIN está vigente, a completar el Formulario W-7 para renovarlo y a reunir tus documentos, en español. Lo ideal es renovar antes de declarar, para que tu declaración no se detenga.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para renovar tu",
    headingAccent: "ITIN",
    intro: 'Renovar a tiempo evita retrasos en tu reembolso. Revisamos tu caso contigo antes de enviar nada.',
    image: { src: featureImg, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" },
    items: [
      { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'clock', title: 'Revisamos si tu ITIN sigue vigente', body: 'Te ayudamos a saber si tu ITIN venció y qué pasa si declaras con él vencido.' },
      { icon: 'idcard', title: 'Te ayudamos con el W-7', body: 'Completamos el formulario de renovación contigo, con tus datos escritos como los pide el IRS.' },
      { icon: 'support', title: 'Te ayudamos a reunir tus documentos', body: 'Te decimos qué documentos de identidad aceptan y cómo se entregan.' },
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos el formulario y cada paso, sin tecnicismos.' },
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
          { text: 'Revisión de si tu ITIN venció, por falta de uso o por el calendario de vencimientos del IRS' },
          { text: 'Te ayudamos a completar el Formulario W-7, marcado como renovación' },
          { text: 'Te ayudamos a reunir tus documentos de identidad y de extranjería, y revisamos que sean los que el IRS acepta' },
          { text: 'Renovación para tu cónyuge y tus dependientes, si también tienen ITIN vencido' },
          { text: 'Tu declaración de impuestos, si necesitas declarar este año', href: '/taxes/declaracion-personal', description: 'Si ya tienes tu ITIN renovado o lo estás renovando, preparamos tu declaración.' },
          { text: 'Explicación de cómo se entregan los documentos al IRS y de cuánto suele tardar' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Tu carta del IRS con el número de ITIN, o cualquier documento donde aparezca tu ITIN' },
          { text: 'Pasaporte vigente, o una combinación de al menos dos documentos de identidad que el IRS acepta' },
          { text: 'Declaraciones de años anteriores donde usaste tu ITIN, si las tienes' },
          { text: 'Los documentos de tu cónyuge y de tus dependientes, si también renuevan' },
          { text: 'Tus W-2, 1099 y otros documentos de ingresos del año que vas a declarar' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas con un ITIN que no se usó en una declaración durante tres años seguidos' },
          { text: 'Quienes tienen un ITIN que el IRS venció por el calendario de dígitos' },
          { text: 'Quienes quieren declarar este año con un ITIN vencido' },
          { text: 'Familias con varios ITIN vencidos que quieren renovarlos juntos' },
        ],
      },
      {
        id: 'vencimiento', nav: 'Cuándo vence', title: 'Cuándo vence un ITIN y cuándo renovarlo',
        items: [
          { text: 'Por falta de uso: si no lo usas en una declaración federal durante tres años consecutivos, el ITIN vence' },
          { text: 'Por calendario: el IRS también ha vencido ITIN según los dígitos del medio del número, en grupos. Si tienes dudas, revisamos tu número' },
          { text: 'Qué pasa si declaras con un ITIN vencido: el IRS procesa la declaración, pero puede retrasar tu reembolso y negar ciertos créditos hasta que renueves' },
          { text: 'Cuándo renovar: lo mejor es hacerlo antes de declarar, o junto con tu declaración, para que el IRS no te escriba por el número vencido' },
          { text: 'Si tu ITIN sigue vigente, no hace falta renovarlo' },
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
          { text: 'El ITIN no es un trámite de inmigración: no te da estatus ni permiso de trabajo, y no tramitamos Social Security.' },
          { text: 'No prometemos cuánto tardará el IRS en renovar tu número: lo decide el IRS.' },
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
      { title: 'Revisamos tu ITIN', body: 'Vemos si venció y por qué, y qué conviene hacer antes de tu próxima declaración.' },
      { title: 'Completamos el W-7 de renovación', body: 'Llenamos el formulario y revisamos tus documentos contigo antes de enviarlo.' },
      { title: 'Te decimos qué esperar', body: 'Te explicamos cómo se entregan los documentos al IRS y cuánto suele tardar, y cuándo puedes declarar.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Solicitar tu ITIN Number', body: 'Si todavía no tienes un ITIN, te ayudamos a pedirlo.', href: '/itin-ein/solicitar-itin', image: { src: imgItin, alt: 'Persona llenando un formulario de solicitud junto a un pasaporte azul, unas llaves y una mochila vino' } },
      { title: 'Taxes personales', body: 'Preparamos tu declaración con tu ITIN, vigente o en renovación.', href: '/taxes/declaracion-personal', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Seguimiento de tu reembolso', body: 'Si tu reembolso se retrasó, te ayudamos a rastrearlo con el IRS.', href: '/taxes/seguimiento-reembolso', image: { src: imgNegocio, alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuándo vence un ITIN?', a: 'Vence si no lo usas en una declaración de impuestos federal durante 3 años seguidos. El IRS también ha vencido ITIN según los dígitos del medio del número. Si no sabes si el tuyo sigue vigente, lo revisamos.' },
      { q: '¿Qué pasa si declaro con un ITIN vencido?', a: 'El IRS procesa tu declaración, pero puede retrasar tu reembolso y negar ciertos créditos hasta que renueves. Por eso conviene renovar antes de declarar o junto con tu declaración.' },
      { q: '¿Tengo que declarar para renovar mi ITIN?', a: 'No siempre. Si solo renuevas, el trámite puede hacerse sin la declaración. Pero si este año necesitas declarar, lo más práctico es hacer las dos cosas juntas. Revisamos tu caso para decirte qué te conviene.' },
      { q: '¿Qué documentos necesito?', a: 'Los mismos que para un ITIN nuevo: un pasaporte vigente, o una combinación de al menos dos documentos de identidad que el IRS acepta. También conviene traer la carta del IRS donde aparece tu número.' },
      { q: '¿Puedo renovar el ITIN de mi familia al mismo tiempo?', a: 'Sí. Si tu cónyuge y tus dependientes también tienen un ITIN vencido y los vas a incluir en tu declaración para un beneficio permitido, pueden renovarse en la misma visita. Cada persona necesita sus propios documentos.' },
    ],
  },
};


const en: ServicePageContent = {
  title: "Renew Your ITIN Number in Las Vegas | W-7 Help",
  description:
    "Did your ITIN number expire? We help you renew it with Form W-7 and gather your documents before you file. In English or Spanish, in Las Vegas.",
  breadcrumbLabel: "Renew Your ITIN Number in Las Vegas",
  service: { name: 'ITIN number renewal', serviceType: 'ITIN renewal assistance' },
  hero: {
    eyebrow: "ITIN renewal",
    heading: "Renew Your ITIN Number",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: "Hands holding an old letter next to this year's tax papers and a school backpack" },
    paragraphs: [
      'An ITIN does not last forever. If you do not use it on a tax return for three years in a row, it expires. And if you try to file with an expired ITIN, the IRS may delay your refund and deny certain credits until you renew it.',
      'We help you check whether your ITIN is still valid, complete Form W-7 to renew it and gather your documents, in English or Spanish. The best time to renew is before you file, so your return is not held up.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us to renew your",
    headingAccent: "ITIN",
    intro: 'Renewing on time avoids delays in your refund. We review your case with you before sending anything.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor in a dark blazer, smiling in the office" },
    items: [
      { icon: 'price', title: 'Fixed price based on your situation', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'clock', title: 'We check whether your ITIN is still valid', body: 'We help you find out whether your ITIN has expired and what happens if you file with an expired one.' },
      { icon: 'idcard', title: 'We help you with Form W-7', body: 'We complete the renewal form with you, with your information written the way the IRS requires.' },
      { icon: 'support', title: 'We help you gather your documents', body: 'We tell you which identity documents they accept and how they are submitted.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain the form and every step, without jargon.' },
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
          { text: 'A check of whether your ITIN has expired, due to lack of use or the IRS expiration schedule' },
          { text: 'We help you complete Form W-7, marked as a renewal' },
          { text: 'We help you gather your identity and foreign-status documents, and we check that they are the ones the IRS accepts' },
          { text: 'Renewal for your spouse and your dependents, if they also have an expired ITIN' },
          { text: 'Your tax return, if you need to file this year', href: '/en/taxes/personal-tax-return', description: 'Whether your ITIN is already renewed or being renewed, we prepare your return.' },
          { text: 'An explanation of how documents are submitted to the IRS and how long it usually takes' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Your IRS letter with your ITIN, or any document that shows your ITIN' },
          { text: 'A valid passport, or a combination of at least two identity documents that the IRS accepts' },
          { text: 'Returns from earlier years where you used your ITIN, if you have them' },
          { text: "Your spouse's and dependents' documents, if they are also renewing" },
          { text: 'Your W-2s, 1099s and other income documents for the year you are filing' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People with an ITIN that was not used on a tax return for three years in a row' },
          { text: 'People whose ITIN was expired by the IRS under the middle-digits schedule' },
          { text: 'People who want to file this year with an expired ITIN' },
          { text: 'Families with several expired ITINs who want to renew them together' },
        ],
      },
      {
        id: 'vencimiento', nav: 'When it expires', title: 'When an ITIN expires and when to renew it',
        items: [
          { text: 'From lack of use: if you do not use it on a federal tax return for three consecutive years, the ITIN expires' },
          { text: 'By schedule: the IRS has also expired ITINs in groups, based on the middle digits of the number. If you have doubts, we check your number' },
          { text: 'What happens if you file with an expired ITIN: the IRS processes the return, but it may delay your refund and deny certain credits until you renew' },
          { text: "When to renew: it's best to do it before you file, or together with your return, so the IRS doesn't write to you about the expired number" },
          { text: 'If your ITIN is still valid, you do not need to renew it' },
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
          { text: 'An ITIN is not an immigration process: it does not give you status or work authorization, and we do not handle Social Security.' },
          { text: 'We do not promise how long the IRS will take to renew your number: the IRS decides.' },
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
      { title: 'We check your ITIN', body: 'We see whether it has expired and why, and what to do before your next return.' },
      { title: 'We complete the renewal Form W-7', body: 'We fill out the form and review your documents with you before it is sent.' },
      { title: 'We tell you what to expect', body: 'We explain how documents are submitted to the IRS and how long it usually takes, and when you can file.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Apply for your ITIN number', body: "If you don't have an ITIN yet, we help you apply for one.", href: '/en/itin-ein/itin-application', image: { src: imgItin, alt: 'Person filling out an application form next to a blue passport, a set of keys and a wine-colored backpack' } },
      { title: 'Personal taxes', body: 'We prepare your return with your ITIN, valid or being renewed.', href: '/en/taxes/personal-tax-return', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'Refund tracking', body: 'If your refund is delayed, we help you track it with the IRS.', href: '/en/taxes/refund-tracking', image: { src: imgNegocio, alt: "Receipt, tablet with charts and papers on a workshop's workbench" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'When does an ITIN expire?', a: 'It expires if you do not use it on a federal tax return for 3 years in a row. The IRS has also expired ITINs based on the middle digits of the number. If you are not sure whether yours is still valid, we check it.' },
      { q: 'What happens if I file with an expired ITIN?', a: 'The IRS processes your return, but it may delay your refund and deny certain credits until you renew. That is why it is best to renew before you file or together with your return.' },
      { q: 'Do I have to file a tax return to renew my ITIN?', a: "Not always. If you are only renewing, the process can be done without the return. But if you need to file this year, the most practical thing is to do both together. We review your case to tell you what makes sense for you." },
      { q: 'What documents do I need to renew an ITIN?', a: 'The same as for a new ITIN: a valid passport, or a combination of at least two identity documents that the IRS accepts. It also helps to bring the IRS letter that shows your number.' },
      { q: "Can I renew my family's ITINs at the same time?", a: 'Yes. If your spouse and dependents also have an expired ITIN and you are going to include them on your return for an allowed benefit, they can be renewed in the same visit. Each person needs their own documents.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
