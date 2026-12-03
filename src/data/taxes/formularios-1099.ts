import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/taxes/datamultiservices-taxes-formularios-1099-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-negocio.webp';
import imgPersonales from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';
import imgItin from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';

const es: ServicePageContent = {
  title: "Formularios 1099-NEC para Contratistas | Las Vegas",
  description:
    "Preparamos y presentamos tus formularios 1099-NEC y te explicamos el 1099-MISC y el 1099-K. En español, con precio fijo según tu situación. Ven sin cita.",
  breadcrumbLabel: "Formularios 1099-NEC para Contratistas en Las Vegas",
  service: { name: 'Formularios 1099-NEC para contratistas', serviceType: 'Form 1099 preparation' },
  hero: {
    eyebrow: "Formularios 1099",
    heading: "Formularios 1099-NEC para Contratistas",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Mano de una repartidora sobre la bolsa térmica, con recibos y un sobre en el asiento del auto' },
    paragraphs: [
      'Si contratas a personas o empresas para trabajar para ti, el IRS te pide enviarles un formulario 1099-NEC, y entregarlo a tiempo. Si trabajas por contrato, tú recibes esos formularios y tienes que declarar ese ingreso. En los dos casos, saber cuál es cuál evita multas y dolores de cabeza.',
      'Te explicamos las diferencias entre el 1099-NEC, el 1099-MISC y el 1099-K, y preparamos y presentamos los formularios que te corresponden, en español.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tus",
    headingAccent: "formularios 1099",
    intro: 'Los formularios 1099 tienen fechas y reglas estrictas. Los preparamos contigo para que lleguen bien y a tiempo.',
    image: { src: featureImg, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" },
    items: [
      { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'clock', title: 'Te avisamos las fechas límite', body: 'El 1099-NEC vence el 31 de enero. Te decimos cuándo y a quién enviarlo para que no pagues multas.' },
      { icon: 'support', title: 'Te explicamos cada formulario', body: '1099-NEC, 1099-MISC o 1099-K: te decimos cuál usar según el tipo de pago.' },
      { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y respondemos tus dudas sin tecnicismos, desde que llegas hasta que terminamos.' },
      { icon: 'afsp', title: 'Revisión humana', body: 'Una persona revisa los datos de cada formulario antes de presentarlo. No es solo un software automático.' },
      { icon: 'idcard', title: 'Con SSN, ITIN o EIN', body: 'Trabajamos con contratistas que tienen Social Security, ITIN o EIN. Si necesitas un EIN, te ayudamos.' },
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
          { text: 'Preparación y presentación de formularios 1099-NEC para los contratistas que pagaste' },
          { text: 'Orientación sobre cuándo corresponde el 1099-MISC y cuándo recibes un 1099-K' },
          { text: 'Entrega de la copia del formulario a cada contratista y presentación al IRS' },
          { text: 'Declaración del ingreso de contratista para quienes reciben 1099' },
          { text: 'Orientación sobre pagos estimados trimestrales y deducciones de contratista' },
          { text: 'Tu declaración de negocio', href: '/taxes/declaracion-negocio', description: 'Si tienes un negocio o LLC, declaramos tus impuestos de negocio por separado.' },
          { text: 'Tu declaración personal', href: '/taxes/declaracion-personal', description: 'Si eres contratista, tus ingresos 1099 también pasan por tu declaración personal.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Nombre, dirección y número de identificación de cada contratista (Social Security, ITIN o EIN), por lo general el Formulario W-9' },
          { text: 'Total pagado a cada contratista durante el año' },
          { text: 'Tu propio EIN o Social Security Number, y los datos de tu negocio' },
          { text: 'Si recibiste 1099: los formularios 1099-NEC, 1099-MISC o 1099-K que te llegaron' },
          { text: 'Comprobantes de gastos del negocio, si quieres revisar deducciones' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Dueños de un negocio o LLC que pagaron a contratistas independientes' },
          { text: 'Contratistas que reciben formularios 1099 y quieren declararlos bien' },
          { text: 'Quienes no saben si les corresponde emitir un 1099' },
          { text: 'Personas con ITIN, Social Security o EIN' },
        ],
      },
      {
        id: 'tipos', nav: 'NEC, MISC y K', title: '1099-NEC, 1099-MISC y 1099-K',
        intro: 'Tres formularios parecidos que se usan en situaciones distintas:',
        items: [
          { text: '1099-NEC: pagos a contratistas independientes por su trabajo. Vence el 31 de enero' },
          { text: '1099-MISC: otros pagos, como rentas o premios. Aplican reglas y fechas propias' },
          { text: '1099-K: lo emiten las plataformas de pago y las apps por las ventas o cobros que procesaron' },
          { text: 'Quién debe emitirlos: por lo general, un negocio que pagó a un contratista por servicios, que no sea su empleado, por encima de un monto mínimo que fija el IRS' },
        ],
      },
      {
        id: 'trimestrales', nav: 'Pagos trimestrales', title: 'Si trabajas por contrato: pagos trimestrales',
        intro: 'Quien trabaja por cuenta propia no tiene retención de impuestos, así que paga durante el año.',
        items: [
          { text: 'Pagos estimados trimestrales en abril, junio, septiembre y enero' },
          { text: 'Impuesto de autoempleo (Seguro Social y Medicare) sobre tus ganancias' },
          { text: 'Deducciones de contratista: herramientas, vehículo, celular, seguros y más, según aplique' },
          { text: 'Multa por no pagar durante el año: te ayudamos a calcular para evitarla' },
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
          { text: 'No decidimos por ti si una persona es contratista o empleado: esa clasificación depende de cada caso y de las reglas del IRS.' },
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
      { title: 'Trae los datos de tus contratistas', body: 'Nombres, números de identificación y lo que pagaste a cada uno. Si no tienes el Formulario W-9, te decimos cómo conseguirlo.' },
      { title: 'Preparamos y revisamos contigo', body: 'Preparamos los formularios y los revisamos contigo, en español, antes de presentarlos.' },
      { title: 'Los presentamos a tiempo', body: 'Enviamos los formularios al IRS y te entregamos las copias para cada contratista, antes de la fecha límite.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Taxes de negocio', body: 'Declaración para tu negocio o LLC, con atención aparte de tus impuestos personales.', href: '/taxes/declaracion-negocio', image: { src: imgNegocio, alt: 'Cliente pagando con tarjeta en el mostrador de una tienda pequeña' } },
      { title: 'Taxes personales', body: 'Para individuos y familias: W-2, contratistas 1099 o con ITIN.', href: '/taxes/declaracion-personal', image: { src: imgPersonales, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' } },
      { title: 'Solicitar tu EIN', body: 'Te ayudamos a preparar tu solicitud de EIN para tu negocio o LLC.', href: '/itin-ein/solicitar-ein', image: { src: imgItin, alt: 'Persona llenando un formulario junto a una libreta azul, unas llaves y una mochila vino' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuál es la diferencia entre el 1099-NEC, el 1099-MISC y el 1099-K?', a: 'El 1099-NEC se usa para pagos a contratistas por su trabajo. El 1099-MISC es para otros tipos de pago, como rentas. El 1099-K lo emiten las plataformas de pago por las ventas o cobros que procesaron. Te ayudamos a saber cuál te toca.' },
      { q: '¿Cuándo vence el formulario 1099-NEC?', a: 'El 31 de enero del año siguiente al que pagaste. Tienes que enviar la copia al contratista y presentarla al IRS. Si esa fecha cae en fin de semana o feriado, se pasa al siguiente día hábil.' },
      { q: '¿Qué pasa si no envío un 1099 a mi contratista?', a: 'El IRS puede cobrar una multa por cada formulario que no se presente o que se presente tarde, y aumenta cuanto más se tarda. Si te pasó, llámanos y revisamos qué se puede hacer.' },
      { q: 'Soy contratista y no tengo retención. ¿Debo pagar impuestos durante el año?', a: 'Por lo general sí. Quien trabaja por cuenta propia hace pagos estimados trimestrales, y paga además el impuesto de autoempleo. Te explicamos cuánto y cuándo, según tus ingresos.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "1099-NEC Forms for Contractors | Las Vegas",
  description:
    "We prepare and file your 1099-NEC forms and explain the 1099-MISC and 1099-K in Las Vegas. Flat price based on your situation. No appointment needed.",
  breadcrumbLabel: "1099-NEC Forms for Contractors in Las Vegas",
  service: { name: '1099-NEC forms for contractors', serviceType: 'Form 1099 preparation' },
  hero: {
    eyebrow: "1099 forms",
    heading: "1099-NEC Forms for Contractors",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: "Delivery driver's hand on an insulated bag, with receipts and an envelope on the car seat" },
    paragraphs: [
      'If you hire people or companies to work for you, the IRS requires you to send them a 1099-NEC form, and to deliver it on time. If you work as a contractor, you receive those forms and have to report that income. In both cases, knowing which is which avoids penalties and headaches.',
      'We explain the differences between the 1099-NEC, the 1099-MISC and the 1099-K, and we prepare and file the forms that apply to you, in English or Spanish.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "1099 forms",
    intro: '1099 forms have strict dates and rules. We prepare them with you so they arrive correct and on time.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" },
    items: [
      { icon: 'price', title: 'Flat price based on your situation', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'clock', title: 'We tell you the deadlines', body: 'The 1099-NEC is due January 31. We tell you when and to whom to send it so you do not pay penalties.' },
      { icon: 'support', title: 'We explain each form', body: '1099-NEC, 1099-MISC or 1099-K: we tell you which one to use depending on the type of payment.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We speak your language, English or Spanish, and answer your questions without jargon, from the moment you walk in until we are done.' },
      { icon: 'afsp', title: 'Reviewed by a real person', body: "A person reviews the data on each form before it is filed. It's not just automatic software." },
      { icon: 'idcard', title: 'With SSN, ITIN or EIN', body: 'We work with contractors who have a Social Security number, ITIN or EIN. If you need an EIN, we help you.' },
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
          { text: 'Preparing and filing 1099-NEC forms for the contractors you paid' },
          { text: 'Guidance on when the 1099-MISC applies and when you receive a 1099-K' },
          { text: 'Delivery of the form copy to each contractor and filing with the IRS' },
          { text: 'Reporting contractor income for those who receive 1099s' },
          { text: 'Guidance on quarterly estimated payments and contractor deductions' },
          { text: 'Your business tax return', href: '/en/taxes/business-tax-return', description: 'If you have a business or LLC, we file your business taxes separately.' },
          { text: 'Your personal tax return', href: '/en/taxes/personal-tax-return', description: 'If you are a contractor, your 1099 income also goes through your personal tax return.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: "Name, address and identification number of each contractor (Social Security number, ITIN or EIN), generally Form W-9" },
          { text: 'Total paid to each contractor during the year' },
          { text: 'Your own EIN or Social Security number, and your business information' },
          { text: 'If you received 1099s: the 1099-NEC, 1099-MISC or 1099-K forms that came to you' },
          { text: 'Business expense receipts, if you want to review deductions' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who this service is for',
        items: [
          { text: 'Owners of a business or LLC who paid independent contractors' },
          { text: 'Contractors who receive 1099 forms and want to report them correctly' },
          { text: "People who aren't sure whether they need to issue a 1099" },
          { text: 'People with an ITIN, Social Security number or EIN' },
        ],
      },
      {
        id: 'tipos', nav: 'NEC, MISC and K', title: '1099-NEC, 1099-MISC and 1099-K',
        intro: 'Three similar forms used in different situations:',
        items: [
          { text: '1099-NEC: payments to independent contractors for their work. Due January 31' },
          { text: '1099-MISC: other payments, such as rents or prizes. Their own rules and dates apply' },
          { text: '1099-K: issued by payment platforms and apps for the sales or payments they processed' },
          { text: 'Who must issue them: generally, a business that paid a contractor for services, who is not its employee, above a minimum amount set by the IRS' },
        ],
      },
      {
        id: 'trimestrales', nav: 'Quarterly payments', title: 'If you work as a contractor: quarterly payments',
        intro: 'People who are self-employed have no tax withholding, so they pay during the year.',
        items: [
          { text: 'Quarterly estimated payments in April, June, September and January' },
          { text: 'Self-employment tax (Social Security and Medicare) on your earnings' },
          { text: 'Contractor deductions: tools, vehicle, cell phone, insurance and more, as they apply' },
          { text: 'Penalty for not paying during the year: we help you calculate to avoid it' },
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
          { text: 'We do not decide for you whether a person is a contractor or an employee: that classification depends on each case and on IRS rules.' },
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
      { title: 'Bring your contractors\' information', body: "Names, identification numbers and what you paid each one. If you don't have Form W-9, we tell you how to get it." },
      { title: 'We prepare and review with you', body: 'We prepare the forms and review them with you, in English or Spanish, before filing them.' },
      { title: 'We file them on time', body: 'We send the forms to the IRS and give you the copies for each contractor, before the deadline.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Business taxes', body: 'Tax return for your business or LLC, handled separately from your personal taxes.', href: '/en/taxes/business-tax-return', image: { src: imgNegocio, alt: 'Customer paying by card at the counter of a small shop' } },
      { title: 'Personal taxes', body: 'For individuals and families: W-2, 1099 contractors or with an ITIN.', href: '/en/taxes/personal-tax-return', image: { src: imgPersonales, alt: 'Tax forms, calculator and a wine-colored folder on a wooden desk' } },
      { title: 'Apply for your EIN', body: 'We help you prepare your EIN application for your business or LLC.', href: '/itin-ein/solicitar-ein', /* TODO EN: /en/itin-ein/ein-application */ image: { src: imgItin, alt: 'Person filling out a form next to a blue notebook, some keys and a wine-colored backpack' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: "What's the difference between a 1099-NEC, a 1099-MISC and a 1099-K?", a: 'The 1099-NEC is used for payments to contractors for their work. The 1099-MISC is for other types of payments, such as rents. The 1099-K is issued by payment platforms for the sales or payments they processed. We help you know which one applies to you.' },
      { q: 'When is the 1099-NEC due?', a: 'January 31 of the year after the one in which you paid. You have to send the copy to the contractor and file it with the IRS. If that date falls on a weekend or holiday, it moves to the next business day.' },
      { q: "What happens if I don't send a 1099 to my contractor?", a: 'The IRS can charge a penalty for each form that is not filed or is filed late, and it increases the longer it takes. If this happened to you, call us and we will review what can be done.' },
      { q: "I'm a contractor and have no withholding. Do I have to pay taxes during the year?", a: 'Generally yes. People who are self-employed make quarterly estimated payments, and also pay self-employment tax. We explain how much and when, based on your income.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
