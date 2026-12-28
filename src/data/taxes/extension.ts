import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/taxes/datamultiservices-taxes-extension-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgIrs from '../../assets/images/megamenu/datamultiservices-ayuda-irs.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';

const es: ServicePageContent = {
  title: "Extensión de Taxes (Formulario 4868) | Las Vegas",
  description:
    "Te ayudamos a pedir la extensión de taxes (Formulario 4868) para tener más tiempo de declarar. Recuerda: da más tiempo para declarar, no para pagar.",
  breadcrumbLabel: "Extensión de Taxes en Las Vegas",
  service: { name: 'Extensión de taxes personales y de negocio', serviceType: 'Tax extension filing' },
  hero: {
    eyebrow: "Extensión de taxes",
    heading: "Extensión de Taxes",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Mano con un bolígrafo sobre una agenda abierta, junto a sobres y una taza de café, de noche' },
    paragraphs: [
      'Si no vas a llegar a tiempo con tu declaración, la extensión te da seis meses más para presentarla y evita la multa por declarar tarde si la presentas dentro del nuevo plazo. Se pide con el Formulario 4868 del IRS, y la presentamos por ti.',
      'Pero hay algo importante que casi todos confunden: la extensión te da más tiempo para declarar, no para pagar. Si debes impuestos, tienes que pagar antes de la fecha límite de abril. Por eso, además de pedir la extensión, te entregamos un estimado de cuánto pagar.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "extensión de taxes",
    intro: 'Una extensión bien hecha te da tiempo con claridad. Te explicamos qué cubre y qué no, antes de presentarla.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'clock', title: 'Más tiempo para declarar', body: 'Presentamos tu Formulario 4868 para que tengas hasta octubre para entregar tu declaración.' },
      { icon: 'support', title: 'Un estimado de cuánto pagar', body: 'Te entregamos un estimado de lo que debes para que el pago llegue a tiempo y evites multas e intereses innecesarios. El monto final sale al preparar tu declaración.' },
      { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y respondemos tus dudas sin tecnicismos, desde que llegas hasta que terminamos.' },
      { icon: 'afsp', title: 'Revisión humana', body: 'Una persona revisa tus datos antes de enviar la extensión. No es solo un software automático.' },
      { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Presentamos la extensión tengas Social Security o ITIN Number.' },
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
          { text: 'Preparación y presentación del Formulario 4868 (solicitud de extensión para personas)' },
          { text: 'Preparación y presentación del Formulario 7004 (extensión para S-Corp, LLC con socios y corporaciones)' },
          { text: 'Un estimado por escrito de cuánto pagar antes de la fecha límite de abril. Es aproximado: el monto final sale al preparar tu declaración' },
          { text: 'Explicación de cuándo vence la extensión y qué pasa si no declaras a tiempo' },
          { text: 'Tu declaración completa cuando tengas todos tus documentos', href: '/taxes/declaracion-personal', description: 'Cuando estés listo, preparamos tu declaración personal federal y estatal.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Identificación oficial (tuya y de tu cónyuge si declaran juntos)' },
          { text: 'Social Security Number o ITIN Number (tuyo y de tu cónyuge)' },
          { text: 'Los W-2 y 1099 que ya tengas, para calcular un pago aproximado' },
          { text: 'Declaración del año anterior, si la tienes' },
          { text: 'Información de cuenta bancaria, si quieres pagar por débito directo' },
          { text: 'Para la extensión de tu negocio: el EIN, el nombre legal y la declaración del año anterior, si la tienes' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que no alcanzan a declarar antes de la fecha límite de abril' },
          { text: 'Personas a quienes les falta un documento, como un W-2, un 1099 o un estado de cuenta' },
          { text: 'Quienes tienen una situación complicada y necesitan más tiempo para revisarla' },
          { text: 'Personas con ITIN o con Social Security' },
          { text: 'Negocios que declaran aparte de su dueño: S-Corp, LLC con socios y corporaciones' },
        ],
      },
      {
        id: 'pagar', nav: 'Declarar no es pagar', title: 'La extensión no alarga el plazo para pagar',
        intro: 'La extensión te da más tiempo para declarar, no para pagar.',
        items: [
          { text: 'Si debes impuestos, el pago vence en la fecha límite de abril, aunque tengas extensión' },
          { text: 'Si pagas después, el IRS cobra intereses y una multa por pagar tarde, aunque hayas pedido la extensión' },
          { text: 'La extensión sí evita la multa por declarar tarde, que es la más alta, si presentas tu declaración dentro del nuevo plazo' },
          { text: '¿No puedes pagar todo? Revisa los acuerdos de pago con el IRS', href: '/irs/acuerdos-pago', description: 'Si no puedes pagar de una vez, te ayudamos a preparar tu solicitud de acuerdo de pago.' },
        ],
      },
      {
        id: 'negocio', nav: 'Para tu negocio', title: 'Extensión para tu negocio (Formulario 7004)',
        intro: 'Da seis meses más para declarar, no para pagar. Estas son las fechas si tu negocio usa el año calendario:',
        items: [
          { text: 'S-Corp y sociedades (LLC con socios): se pide hasta el 15 de marzo y da plazo hasta el 15 de septiembre' },
          { text: 'Corporaciones (Formulario 1120): se pide hasta el 15 de abril y da plazo hasta el 15 de octubre' },
          { text: 'Sole Proprietor y LLC de un solo dueño: por lo general, tu negocio va en tu declaración personal, así que usas el Formulario 4868' },
          { text: 'La declaración de tu negocio', href: '/taxes/declaracion-negocio', description: 'Cuando tengas tus números listos, preparamos la declaración dentro del nuevo plazo.' },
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
      { title: 'Trae lo que tengas', body: 'No necesitas todos tus documentos. Con tus datos y los formularios que ya te llegaron, podemos estimar tu pago.' },
      { title: 'Presentamos tu extensión', body: 'Preparamos y enviamos el Formulario 4868, o el 7004 si es para tu negocio, y te entregamos el estimado de cuánto pagar antes de la fecha límite.' },
      { title: 'Declaramos cuando estés listo', body: 'Cuando tengas todos tus documentos, preparamos tu declaración dentro del nuevo plazo.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Taxes personales', body: 'Para individuos y familias: W-2, contratistas 1099 o con ITIN.', href: '/taxes/declaracion-personal', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Acuerdos de pago con el IRS', body: 'Si debes y no puedes pagar de una vez, te ayudamos a preparar tu solicitud.', href: '/irs/acuerdos-pago', image: { src: imgIrs, alt: 'Persona leyendo una carta con otros sobres sobre el mesón de una cocina' } },
      { title: 'Enmiendas de impuestos', body: 'Si una declaración anterior tuvo un error, la corregimos.', href: '/taxes/enmiendas', image: { src: imgNegocio, alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿La extensión me da más tiempo para pagar mis impuestos?', a: 'No. La extensión te da más tiempo para declarar, no para pagar. Si debes impuestos, el pago vence en la fecha límite de abril. Pagar después genera intereses y una multa por pago tardío.' },
      { q: '¿Cuánto tiempo me da la extensión?', a: 'Seis meses más para presentar tu declaración, es decir, hasta mediados de octubre. Es tiempo para declarar, no para pagar.' },
      { q: '¿Qué pasa si no puedo pagar lo que debo?', a: 'Igual conviene pedir la extensión para evitar la multa por declarar tarde (si presentas tu declaración dentro del nuevo plazo), y pagar lo que puedas. Para el resto, te ayudamos a preparar tu solicitud de acuerdo de pago con el IRS.' },
      { q: '¿También pueden pedir extensión para mi negocio?', a: 'Sí. Para una S-Corp, una LLC con socios o una corporación presentamos el Formulario 7004, que da seis meses más para declarar, no para pagar. Si eres Sole Proprietor o tienes una LLC de un solo dueño, por lo general te sirve la extensión personal, con el Formulario 4868.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Tax Extension (Form 4868) | Las Vegas",
  description:
    "We help you file a tax extension (Form 4868) in Las Vegas for more time to file. Remember: it gives more time to file, not more time to pay.",
  breadcrumbLabel: "Tax Extension in Las Vegas",
  service: { name: 'Personal and business tax extension', serviceType: 'Tax extension filing' },
  hero: {
    eyebrow: "Tax extension",
    heading: "Tax Extension",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Hand holding a pen over an open planner, next to envelopes and a cup of coffee, at night' },
    paragraphs: [
      "If you won't get your tax return done on time, an extension gives you six more months to file it and avoids the late filing penalty as long as you file within the new deadline. It is requested with IRS Form 4868, and we file it for you.",
      'But there is something important that almost everyone mixes up: the extension gives you more time to file, not more time to pay. If you owe taxes, you have to pay before the April deadline. That is why, besides requesting the extension, we give you an estimate of how much to pay.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "tax extension",
    intro: 'A well-done extension gives you time with clarity. We explain what it covers and what it does not, before we file it.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'price', title: 'Flat price based on your situation', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'clock', title: 'More time to file', body: 'We file your Form 4868 so you have until October to submit your tax return.' },
      { icon: 'support', title: 'An estimate of how much to pay', body: 'We give you an estimate of what you owe so your payment arrives on time and you avoid unnecessary penalties and interest. The final amount comes when we prepare your tax return.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We speak your language, English or Spanish, and answer your questions without jargon, from the moment you walk in until we are done.' },
      { icon: 'afsp', title: 'Reviewed by a real person', body: "A person reviews your information before the extension is sent. It's not just automatic software." },
      { icon: 'idcard', title: 'With SSN or ITIN', body: 'We file your extension whether you have a Social Security number or an ITIN.' },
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
          { text: 'Preparing and filing Form 4868 (extension request for individuals)' },
          { text: 'Preparing and filing Form 7004 (extension for S-Corps, multi-member LLCs and corporations)' },
          { text: 'A written estimate of how much to pay before the April deadline. It is approximate: the final amount comes when we prepare your tax return' },
          { text: 'An explanation of when the extension ends and what happens if you do not file on time' },
          { text: 'Your complete tax return when you have all your documents', href: '/en/taxes/personal-tax-return', description: 'When you are ready, we prepare your federal and state personal tax return.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Official ID (yours and your spouse\'s if you file jointly)' },
          { text: "Social Security number or ITIN (yours and your spouse's)" },
          { text: 'The W-2s and 1099s you already have, to estimate an approximate payment' },
          { text: 'Last year\'s tax return, if you have it' },
          { text: 'Bank account information, if you want to pay by direct debit' },
          { text: 'For your business extension: the EIN, the legal name and last year\'s tax return, if you have it' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who this service is for',
        items: [
          { text: "People who can't file before the April deadline" },
          { text: 'People who are missing a document, such as a W-2, a 1099 or a bank statement' },
          { text: 'People with a complicated situation who need more time to review it' },
          { text: 'People with an ITIN or a Social Security number' },
          { text: 'Businesses that file separately from their owner: S-Corps, multi-member LLCs and corporations' },
        ],
      },
      {
        id: 'pagar', nav: 'Filing is not paying', title: 'The extension does not extend the deadline to pay',
        intro: 'The extension gives you more time to file, not more time to pay.',
        items: [
          { text: 'If you owe taxes, payment is due on the April deadline, even with an extension' },
          { text: 'If you pay later, the IRS charges interest and a late payment penalty, even if you requested the extension' },
          { text: 'The extension does avoid the late filing penalty, which is the higher one, if you file your tax return within the new deadline' },
          { text: "Can't pay everything? Look at IRS payment plans", href: '/en/irs/payment-plans', description: "If you can't pay all at once, we help you prepare your payment plan request." },
        ],
      },
      {
        id: 'negocio', nav: 'For your business', title: 'Extension for your business (Form 7004)',
        intro: 'It gives you six more months to file, not to pay. These are the dates if your business uses the calendar year:',
        items: [
          { text: 'S-Corps and partnerships (multi-member LLCs): request it by March 15 and file by September 15' },
          { text: 'Corporations (Form 1120): request it by April 15 and file by October 15' },
          { text: 'Sole Proprietors and single-owner LLCs: your business generally goes on your personal return, so you use Form 4868' },
          { text: 'Your business tax return', href: '/en/taxes/business-tax-return', description: 'When your numbers are ready, we prepare the return within the new deadline.' },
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
      { title: 'Bring what you have', body: "You don't need all your documents. With your information and the forms you already received, we can estimate your payment." },
      { title: 'We file your extension', body: 'We prepare and send Form 4868, or Form 7004 for your business, and give you the estimate of how much to pay before the deadline.' },
      { title: 'We file when you are ready', body: 'When you have all your documents, we prepare your tax return within the new deadline.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Personal taxes', body: 'For individuals and families: W-2, 1099 contractors or with an ITIN.', href: '/en/taxes/personal-tax-return', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'IRS payment plans', body: "If you owe and can't pay all at once, we help you prepare your request.", href: '/en/irs/payment-plans', image: { src: imgIrs, alt: 'Person reading a letter with other envelopes on a kitchen counter' } },
      { title: 'Amended tax returns', body: 'If a previous tax return had an error, we correct it.', href: '/en/taxes/amended-returns', image: { src: imgNegocio, alt: 'Receipt, tablet with charts and papers on a workshop workbench' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    items: [
      { q: 'Does a tax extension give me more time to pay my taxes?', a: 'No. The extension gives you more time to file, not more time to pay. If you owe taxes, payment is due on the April deadline. Paying later adds interest and a late payment penalty.' },
      { q: 'How long does a tax extension last?', a: 'Six more months to file your tax return, which means until mid-October. It is time to file, not time to pay.' },
      { q: "What if I can't pay what I owe?", a: 'It still makes sense to request the extension to avoid the late filing penalty (if you file your tax return within the new deadline), and to pay what you can. For the rest, we help you prepare your IRS payment plan request.' },
      { q: 'Can you also file an extension for my business?', a: 'Yes. For an S-Corp, a multi-member LLC or a corporation we file Form 7004, which gives you six more months to file, not to pay. If you are a Sole Proprietor or have a single-owner LLC, the personal extension with Form 4868 generally covers you.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
