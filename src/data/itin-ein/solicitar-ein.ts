import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/itin-ein/datamultiservices-itin-ein-solicitar-ein-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgTaxesNegocio from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';
import imgPersonales from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';
import imgItin from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';

const es: ServicePageContent = {
  title: "Solicitar EIN para tu Negocio | Las Vegas",
  description:
    "Te ayudamos a preparar tu solicitud de EIN (Formulario SS-4) para tu negocio o LLC, con o sin Social Security o ITIN. En español, en Las Vegas.",
  breadcrumbLabel: "Solicitar un EIN para tu Negocio en Las Vegas",
  service: { name: 'Solicitud de EIN', serviceType: 'EIN application assistance' },
  hero: {
    eyebrow: "Solicitud de EIN",
    heading: "Solicitar un EIN para tu Negocio",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Pintora firmando un contrato sobre un tarro de pintura en una casa vacía' },
    paragraphs: [
      'El EIN es el número de identificación de tu negocio, como el Social Security de una persona. Lo necesitas para abrir una cuenta bancaria del negocio, contratar empleados, declarar los impuestos de una LLC con socios o de una corporación, y para que tus clientes no tengan que usar tu número personal.',
      'Se pide con el Formulario SS-4, y el IRS no cobra por darlo. Te ayudamos a preparar tu solicitud con los datos de tu negocio, en español, tengas o no Social Security o ITIN.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "solicitud de EIN",
    intro: 'Un error en los datos de tu negocio puede retrasar tu EIN. Los revisamos contigo antes de enviar nada.',
    image: { src: featureImg, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" },
    items: [
      { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'support', title: 'Preparamos tu solicitud', body: 'Completamos el Formulario SS-4 contigo, con los datos de tu negocio escritos como los pide el IRS.' },
      { icon: 'idcard', title: 'Con o sin SSN o ITIN', body: 'Te ayudamos tengas o no Social Security o ITIN Number. Te decimos qué camino sigue cada caso.' },
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada pregunta del formulario, sin tecnicismos.' },
      { icon: 'clock', title: 'Te decimos qué esperar', body: 'En línea el número puede darse en el mismo trámite. Por fax o correo tarda más. Te explicamos cuál aplica a ti.' },
      { icon: 'afsp', title: 'Revisión humana', body: 'Una persona revisa tu solicitud antes de enviarla. No es solo un software automático.' },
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
          { text: 'Te ayudamos a preparar tu solicitud de EIN con el Formulario SS-4' },
          { text: 'Te ayudamos a indicar en el formulario el tipo de entidad que ya tiene tu negocio: Sole Proprietor, LLC, sociedad o corporación' },
          { text: 'Solicitud en línea cuando el responsable del negocio tiene Social Security o ITIN' },
          { text: 'Solicitud por fax o por correo cuando el responsable no tiene Social Security ni ITIN' },
          { text: 'Explicación de para qué sirve tu EIN y de cómo usarlo con tu banco y con tus clientes' },
          { text: 'Tus impuestos de negocio, cuando llegue el momento', href: '/taxes/declaracion-negocio', description: 'Con tu EIN preparamos la declaración de tu negocio o LLC.' },
          { text: 'Formularios 1099-NEC, si vas a pagar a contratistas', href: '/taxes/formularios-1099', description: 'Los contratistas necesitan que tu negocio tenga su número para recibir sus formularios.' },
        ],
      },
      {
        id: 'documentos', nav: 'Datos que traer', title: 'Datos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Nombre legal del negocio, tal como está registrado, y nombre comercial si usas otro' },
          { text: 'Dirección del negocio, y dirección postal si es distinta' },
          { text: 'Tipo de negocio: Sole Proprietor, LLC, sociedad o corporación, y a qué se dedica' },
          { text: 'Fecha en que empezó o va a empezar el negocio, y cuántos empleados esperas tener' },
          { text: 'Social Security o ITIN del dueño o del responsable, si lo tiene, y su identificación oficial' },
          { text: 'Si es una LLC: los documentos de registro de la LLC y los nombres de los miembros' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Dueños de un negocio nuevo, o de uno que todavía no tiene EIN' },
          { text: 'Dueños de una LLC ya registrada, que necesitan su EIN para el banco o los impuestos' },
          { text: 'Quienes van a contratar empleados' },
          { text: 'Quienes pagan a contratistas y necesitan declarar los formularios 1099' },
          { text: 'Dueños con Social Security, con ITIN o sin ninguno de los dos' },
        ],
      },
      {
        id: 'para-que', nav: 'Para qué sirve', title: 'Para qué sirve el EIN y cuándo lo necesitas',
        items: [
          { text: 'Abrir una cuenta bancaria del negocio, que separa tu dinero personal del del negocio' },
          { text: 'Contratar empleados y presentar sus impuestos de nómina' },
          { text: 'Declarar impuestos de una LLC con socios o de una corporación' },
          { text: 'No dar tu Social Security o tu ITIN a tus clientes cuando te piden un formulario W-9' },
          { text: 'No siempre es obligatorio: un Sole Proprietor sin empleados puede usar su propio número. Te explicamos si tu caso lo requiere' },
        ],
      },
      {
        id: 'como', nav: 'En línea o por fax', title: 'En línea o por fax y correo',
        items: [
          { text: 'En línea: si el responsable del negocio tiene Social Security o ITIN, el IRS puede dar el EIN al terminar el trámite. Es la forma más rápida' },
          { text: 'Por fax o correo: si el responsable no tiene Social Security ni ITIN, se envía el Formulario SS-4 por fax o por correo. Tarda más' },
          { text: 'El EIN no vence, y el IRS no cobra por darlo. Desconfía de sitios que cobran como si el IRS lo hiciera' },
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
          { text: 'No decidimos si te conviene una LLC. El EIN se pide después de que tu negocio ya está registrado.', href: '/negocio/creacion-licencia', description: 'Si aún no registras tu LLC, mira cómo te ayudamos a preparar tu registro con tus datos.' },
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
      { title: 'Trae los datos de tu negocio', body: 'Nombre, dirección, tipo de negocio y tu identificación. Si no sabes bien qué traer, llámanos antes y te lo confirmamos.' },
      { title: 'Preparamos tu solicitud contigo', body: 'Completamos el Formulario SS-4 y lo revisamos contigo, explicándote cada pregunta, antes de enviarlo.' },
      { title: 'Te decimos qué esperar', body: 'Te explicamos cuándo llega tu número y cómo guardar la carta del IRS que lo confirma.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Taxes de negocio', body: 'Con tu EIN, declaramos los impuestos de tu negocio o LLC.', href: '/taxes/declaracion-negocio', image: { src: imgTaxesNegocio, alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' } },
      { title: 'Formularios 1099-NEC', body: 'Si pagas a contratistas, preparamos los formularios que el IRS exige.', href: '/taxes/formularios-1099', image: { src: imgPersonales, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' } },
      { title: 'Solicitar tu ITIN Number', body: 'Si no tienes Social Security y necesitas declarar tus impuestos personales.', href: '/itin-ein/solicitar-itin', image: { src: imgItin, alt: 'Persona llenando un formulario de solicitud junto a un pasaporte azul, unas llaves y una mochila vino' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuánto cuesta un EIN?', a: 'El IRS no cobra por dar un EIN. Nuestro servicio tiene un precio fijo según tu situación, y te lo decimos antes de empezar. Desconfía de sitios que cobran como si fueran el IRS.' },
      { q: '¿Puedo pedir un EIN si no tengo Social Security ni ITIN?', a: 'Sí. En ese caso no se puede pedir en línea: se envía el Formulario SS-4 por fax o por correo, y tarda más. Te ayudamos a prepararlo y te explicamos cómo se llena la parte del número de identificación.' },
      { q: '¿Necesito un EIN para mi LLC?', a: 'Si tu LLC tiene socios o empleados, sí. Si es de un solo dueño, no tiene empleados y no eligió tributar como corporación, por lo general el IRS no lo exige, pero casi todos los bancos lo piden para abrir una cuenta del negocio. Eso sí: la LLC debe estar registrada antes de pedir el EIN.' },
      { q: '¿Cuánto tarda en llegar el EIN?', a: 'En línea, el número se puede dar al terminar el trámite. Por fax o por correo tarda más. El tiempo lo decide el IRS, y no podemos prometerte un plazo.' },
      { q: '¿El EIN vence?', a: 'No. Una vez que el IRS te lo da, es el número de tu negocio mientras exista. Guarda bien la carta del IRS que lo confirma.' },
    ],
  },
};


const en: ServicePageContent = {
  title: "EIN Application for Your Business | Las Vegas",
  description:
    "We help you prepare your EIN application (Form SS-4) for your business or LLC, with or without an SSN or ITIN. In English or Spanish, in Las Vegas.",
  breadcrumbLabel: "Apply for an EIN for Your Business in Las Vegas",
  service: { name: 'EIN application', serviceType: 'EIN application assistance' },
  hero: {
    eyebrow: "EIN application",
    heading: "Apply for an EIN for Your Business",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Painter signing a contract on top of a paint can in an empty house' },
    paragraphs: [
      "An EIN is your business's identification number, like a Social Security number for a person. You need it to open a business bank account, hire employees, file taxes for an LLC with partners or for a corporation, and so your clients do not have to use your personal number.",
      'It is requested with Form SS-4, and the IRS does not charge for it. We help you prepare your application with your business information, in English or Spanish, whether or not you have a Social Security number or ITIN.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "EIN application",
    intro: 'A mistake in your business information can delay your EIN. We review it with you before sending anything.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor in a dark blazer, smiling in the office" },
    items: [
      { icon: 'price', title: 'Fixed price based on your situation', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'support', title: 'We prepare your application', body: 'We complete Form SS-4 with you, with your business information written the way the IRS requires.' },
      { icon: 'idcard', title: 'With or without an SSN or ITIN', body: 'We help you whether or not you have a Social Security number or ITIN number. We tell you which path applies in each case.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain every question on the form, without jargon.' },
      { icon: 'clock', title: 'We tell you what to expect', body: 'Online, the number can be issued in the same session. By fax or mail it takes longer. We explain which one applies to you.' },
      { icon: 'afsp', title: 'Reviewed by a person', body: 'A person reviews your application before it is sent. It is not just automated software.' },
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
          { text: 'We help you prepare your EIN application with Form SS-4' },
          { text: 'We help you indicate on the form the type of entity your business already is: Sole Proprietor, LLC, partnership or corporation' },
          { text: 'Online application when the responsible party of the business has a Social Security number or ITIN' },
          { text: 'Application by fax or mail when the responsible party has neither a Social Security number nor an ITIN' },
          { text: 'An explanation of what your EIN is for and how to use it with your bank and your clients' },
          { text: 'Your business taxes, when the time comes', href: '/en/taxes/business-tax-return', description: 'With your EIN we prepare the tax return for your business or LLC.' },
          { text: 'Forms 1099-NEC, if you will pay contractors', href: '/en/taxes/1099-forms', description: 'Contractors need your business to have its number to receive their forms.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Information you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Legal name of the business, as it is registered, and trade name if you use a different one' },
          { text: 'Business address, and mailing address if it is different' },
          { text: 'Type of business: Sole Proprietor, LLC, partnership or corporation, and what it does' },
          { text: 'Date the business started or will start, and how many employees you expect to have' },
          { text: "The owner's or responsible party's Social Security number or ITIN, if they have one, and their official ID" },
          { text: 'If it is an LLC: the LLC registration documents and the names of the members' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: "Owners of a new business, or one that doesn't have an EIN yet" },
          { text: 'Owners of an LLC that is already registered and who need an EIN for the bank or for taxes' },
          { text: 'People who are going to hire employees' },
          { text: 'People who pay contractors and need to file 1099 forms' },
          { text: 'Owners with a Social Security number, with an ITIN or with neither' },
        ],
      },
      {
        id: 'para-que', nav: "What it's for", title: 'What an EIN is for and when you need it',
        items: [
          { text: 'Opening a business bank account, which keeps your personal money separate from the business' },
          { text: 'Hiring employees and filing their payroll taxes' },
          { text: 'Filing taxes for an LLC with partners or for a corporation' },
          { text: 'Not giving your Social Security number or your ITIN to your clients when they ask you for a W-9 form' },
          { text: 'It is not always required: a Sole Proprietor with no employees can use their own number. We explain whether your case requires it' },
        ],
      },
      {
        id: 'como', nav: 'Online or by fax', title: 'Online or by fax and mail',
        items: [
          { text: 'Online: if the responsible party of the business has a Social Security number or ITIN, the IRS can issue the EIN when the process is finished. It is the fastest way' },
          { text: 'By fax or mail: if the responsible party has neither a Social Security number nor an ITIN, Form SS-4 is sent by fax or by mail. It takes longer' },
          { text: 'An EIN does not expire, and the IRS does not charge for it. Be wary of sites that charge as if they were the IRS' },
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
          { text: 'We do not decide whether an LLC suits you. The EIN is requested after your business is already registered.', href: '/en/business/llc-formation', description: 'If you have not registered your LLC yet, see how we help you prepare your registration with your information.' },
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
      { title: 'Bring your business information', body: "Name, address, type of business and your ID. If you're not sure what to bring, call us first and we will confirm it." },
      { title: 'We prepare your application with you', body: 'We complete Form SS-4 and review it with you, explaining each question, before it is sent.' },
      { title: 'We tell you what to expect', body: 'We explain when your number arrives and how to keep the IRS letter that confirms it.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Business taxes', body: 'With your EIN, we file the taxes for your business or LLC.', href: '/en/taxes/business-tax-return', image: { src: imgTaxesNegocio, alt: "Receipt, tablet with charts and papers on a workshop's workbench" } },
      { title: 'Forms 1099-NEC', body: 'If you pay contractors, we prepare the forms the IRS requires.', href: '/en/taxes/1099-forms', image: { src: imgPersonales, alt: 'Tax forms, calculator and a wine-colored folder on a wooden desk' } },
      { title: 'Apply for your ITIN number', body: "If you don't have a Social Security number and need to file your personal taxes.", href: '/en/itin-ein/itin-application', image: { src: imgItin, alt: 'Person filling out an application form next to a blue passport, a set of keys and a wine-colored backpack' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'How much does an EIN cost?', a: 'The IRS does not charge for an EIN. Our service has a fixed price based on your situation, and we tell you before we start. Be wary of sites that charge as if they were the IRS.' },
      { q: "Can I get an EIN if I don't have a Social Security number or ITIN?", a: 'Yes. In that case it cannot be requested online: Form SS-4 is sent by fax or by mail, and it takes longer. We help you prepare it and explain how to fill in the identification number section.' },
      { q: 'Do I need an EIN for my LLC?', a: "If your LLC has partners or employees, yes. If it has a single owner, has no employees and did not elect to be taxed as a corporation, the IRS generally does not require it, but almost every bank asks for it to open a business account. Keep in mind that the LLC must be registered before you request the EIN." },
      { q: 'How long does it take to get an EIN?', a: 'Online, the number can be issued when you finish the process. By fax or mail it takes longer. The IRS decides the timing, and we cannot promise you a timeline.' },
      { q: 'Does an EIN expire?', a: 'No. Once the IRS gives it to you, it is your business number for as long as the business exists. Keep the IRS letter that confirms it in a safe place.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
