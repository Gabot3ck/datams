import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/notary-public/datamultiservices-notary-public-contrato-pago-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import imgTaxes from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';
import imgAsesor from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: "Contrato de Acuerdo de Pago | Las Vegas",
  description:
    "Firma ante notary public tu contrato de acuerdo de pago o préstamo entre personas, en español, en Las Vegas. No somos abogados ni damos asesoría legal.",
  breadcrumbLabel: "Contrato de Acuerdo de Pago en Las Vegas",
  service: { name: 'Contrato de acuerdo de pago entre personas', serviceType: 'Notary Public payment agreement signing' },
  hero: {
    eyebrow: "Acuerdo de pago entre personas",
    heading: "Contrato de Acuerdo de Pago",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Dos hombres firmando un acuerdo de pago sobre la compuerta de una camioneta' },
    paragraphs: [
      'Esta página es para un acuerdo de pago entre personas: dos particulares que acuerdan cómo y cuándo se va a pagar una cantidad, por ejemplo un préstamo entre familiares o amigos, y quieren dejarlo firmado. ¿Buscas un acuerdo de pago con el IRS? Eso es otro trámite: mira Acuerdos de pago con el IRS.',
      'Si ya tienen el contrato, tráiganlo sin firmar. Si no, te ayudamos a llenar un formato con lo que ustedes acordaron. No decidimos las condiciones ni les decimos cuáles les convienen. Los dos vienen con su ID y firman ante notary public, en español, por orden de llegada.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "acuerdo de pago entre personas",
    intro: 'Dejar un acuerdo de pago por escrito y firmado ayuda a que las dos partes sepan qué acordaron. Lo firman en una sola visita.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Te atendemos en español', body: 'Te explicamos cómo es la firma ante notary public antes de empezar.' },
      { icon: 'idcard', title: 'Identidad confirmada', body: 'El Notary Public revisa la ID vigente con foto de cada firmante y comprueba que firman por voluntad propia.' },
      { icon: 'support', title: 'Ustedes deciden el acuerdo', body: 'No decidimos montos, fechas ni condiciones, ni si les conviene firmarlo. Eso lo acuerdan las partes.' },
      { icon: 'clock', title: 'Sin cita, por orden de llegada', body: 'Lleguen juntos con el contrato sin firmar y los atendemos en la misma visita.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina y firmen frente al Notary Public. Si hay dudas antes de venir, llámanos.' },
      { icon: 'pin', title: 'Fácil de ubicar', body: 'Usa "Cómo llegar" para ver la ruta desde donde estés.' },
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
          { text: 'Firma ante notary public de un contrato de acuerdo de pago o de préstamo entre personas' },
          { text: 'Si no tienen contrato, te ayudamos a llenar un formato con lo que ustedes acordaron' },
          { text: 'Verificación de la identidad de cada firmante con una ID vigente con foto' },
          { text: 'Revisión de que el contrato esté completo y sin firmar antes de empezar' },
          { text: 'Certificación de las firmas por el Notary Public' },
          { text: 'Pagaré o contrato a plazos entre particulares: lo firman aquí ante notary public' },
          { text: 'Acuerdos de pago con el IRS', href: '/irs/acuerdos-pago', description: 'Si lo que buscas es un acuerdo con el IRS por impuestos que debes, es otro trámite y tiene su propia página.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'El contrato de acuerdo de pago, sin firmar y con todas las páginas, si ya lo tienen' },
          { text: 'ID vigente con foto de cada persona que firma' },
          { text: 'Las dos partes presentes en persona' },
          { text: 'Los datos del acuerdo a la mano: nombres completos, montos y fechas que ustedes acordaron' },
          { text: 'Una copia del contrato para cada parte, si la quieren' },
          { text: 'No firmen antes de venir: la firma se hace delante del Notary Public' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Dos personas que acuerdan cómo y cuándo se va a pagar una cantidad entre ellas' },
          { text: 'Familiares, amigos o conocidos que quieren dejar un préstamo firmado' },
          { text: 'Personas que pueden firmar en persona, con ID vigente con foto y entendiendo lo que firman' },
          { text: 'Quienes ya tienen su contrato, o ya acordaron las condiciones y quieren ponerlas en un formato' },
        ],
      },
      {
        id: 'entre-personas', nav: 'Entre personas', title: 'Un acuerdo de pago entre personas, no con el IRS',
        items: [
          { text: 'Aquí hablamos de un acuerdo entre dos particulares, sin ninguna oficina de gobierno de por medio' },
          { text: 'Si debes impuestos al IRS y quieres pagar en partes, ese es un acuerdo con el IRS', href: '/irs/acuerdos-pago', description: 'Lo explicamos en la página de Acuerdos de pago con el IRS.' },
          { text: 'No cobramos deudas ni hablamos con acreedores en tu nombre' },
          { text: 'No ayudamos a reparar el crédito ni a presionar a nadie para que pague' },
          { text: 'El Notary Public no decide intereses, montos ni qué pasa si alguien no paga' },
        ],
      },
      {
        id: 'firma', nav: 'Cómo es la firma', title: 'Cómo es la firma ante notary public',
        items: [
          { text: 'Llegan con sus ID y el contrato sin firmar' },
          { text: 'El Notary Public confirma quién es cada uno y que firman por voluntad propia' },
          { text: 'Cada parte firma delante de él' },
          { text: 'El Notary Public certifica las firmas con su sello' },
          { text: 'Si uno de los firmantes no puede venir, no podemos firmar por él ni con un documento ya firmado' },
        ],
      },
      {
        id: 'no-cubre', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No decidimos qué debe decir tu documento ni si te conviene firmarlo.' },
          { text: 'No emitimos apostillas ni actas: las emiten oficinas del gobierno.' },
          { text: 'No prometemos que una institución, consulado o país acepte tu documento.' },
          { text: 'No hacemos ninguna firma sin la presencia de quien firma ni sin una identificación vigente.' },
          { text: 'No cobramos deudas, no hablamos con acreedores en tu nombre y no te asesoramos sobre intereses ni consecuencias de no pagar.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Vengan con el contrato y sus ID', body: 'Los atendemos sin cita, por orden de llegada. Traigan el contrato sin firmar, o las condiciones que acordaron, y la ID vigente con foto de cada firmante.' },
      { title: 'Revisamos que esté completo', body: 'Si no traen contrato, te ayudamos a llenar un formato con lo que acordaron. Vemos que tenga todas las páginas, los nombres y las fechas, y que nadie lo haya firmado todavía.' },
      { title: 'Confirmamos la identidad', body: 'El Notary Public revisa las ID y comprueba que cada persona firma por voluntad propia.' },
      { title: 'Firman ante notary public', body: 'Cada parte firma delante del Notary Public y él certifica las firmas.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Acuerdos de pago con el IRS', body: '¿Debes impuestos y quieres pagar en partes? Eso es un acuerdo con el IRS, no entre personas.', href: '/irs/acuerdos-pago', image: { src: imgTaxes, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' } },
      { title: 'Contrato de renta con firma ante notary public', body: 'Si quieren firmar un contrato de renta entre propietario e inquilino.', href: '/notary-public/contrato-renta', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" } },
      { title: 'Affidavit o declaración jurada', body: 'Si te pidieron una declaración jurada, se firma ante notary public con juramento.', href: '/notary-public/affidavit', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Es lo mismo que un acuerdo de pago con el IRS?', a: 'No. Esta página es para acuerdos entre dos personas, por ejemplo un préstamo entre familiares. Si debes impuestos y quieres pagar en partes al IRS, ese trámite está en la página de Acuerdos de pago con el IRS.' },
      { q: '¿Pueden redactar nuestro contrato?', a: 'Te ayudamos a llenar un formato con lo que ustedes acordaron. No decidimos las cláusulas ni les decimos cuáles les convienen. Si necesitan ayuda para saber qué incluir, consulten con un abogado de Nevada.' },
      { q: '¿Tienen que venir los dos?', a: 'Sí. Todos los que firman deben estar presentes, cada uno con su ID vigente con foto. No firmamos por otra persona ni un contrato que ya venga firmado.' },
      { q: '¿Con esto puedo cobrar si la otra persona no paga?', a: 'No podemos decir eso. El Notary Public certifica las firmas, pero no verifica el contenido ni decide qué efecto tendrá el contrato. Para saber qué hacer si alguien no paga, consulta con un abogado de Nevada.' },
      { q: '¿Necesito cita?', a: 'No. Te atendemos por orden de llegada. Lleguen todos los firmantes juntos, con su ID y el contrato sin firmar.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Payment Agreement Signing | Notary Public Las Vegas",
  description:
    "Sign your payment agreement or personal loan contract before a Notary Public in Las Vegas, in English or Spanish. We are not attorneys or legal advisors.",
  breadcrumbLabel: "Payment Agreement Signing in Las Vegas",
  service: { name: 'Payment agreement between individuals', serviceType: 'Notary Public payment agreement signing' },
  hero: {
    eyebrow: "Payment agreement between individuals",
    heading: "Payment Agreement Signing",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Two men signing a payment agreement on the tailgate of a pickup truck' },
    paragraphs: [
      'This page is for a payment agreement between individuals: two private parties who agree on how and when an amount will be paid, for example a loan between relatives or friends, and want to sign it. Looking for a payment plan with the IRS? That is a different process: see IRS payment plans.',
      'If you already have the contract, bring it unsigned. If not, we help you fill out a form with what you both agreed on. We do not decide the terms or tell you which ones suit you. Both of you come with your ID and sign before a Notary Public, in English or Spanish, first come, first served.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "payment agreement between individuals",
    intro: 'Having a payment agreement in writing and signed helps both parties know what they agreed to. You sign it in a single visit.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'In English or Spanish', body: 'We explain how signing before a Notary Public works before we begin.' },
      { icon: 'idcard', title: 'Identity confirmed', body: "The Notary Public checks each signer's valid photo ID and confirms they are signing willingly." },
      { icon: 'support', title: 'You decide the agreement', body: 'We do not decide amounts, dates or terms, or whether you should sign it. The parties agree on that.' },
      { icon: 'clock', title: 'No appointment, first come, first served', body: 'Arrive together with the unsigned contract and we help you in the same visit.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come to the office and sign in front of the Notary Public. If you have questions before you come, call us.' },
      { icon: 'pin', title: 'Easy to find', body: 'Use "Get directions" to see the route from wherever you are.' },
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
          { text: 'Signing before a Notary Public of a payment agreement or loan contract between individuals' },
          { text: 'If you do not have a contract, we help you fill out a form with what you both agreed on' },
          { text: 'Identity check of each signer with a valid photo ID' },
          { text: 'A check that the contract is complete and unsigned before we begin' },
          { text: 'Notarization of the signatures by the Notary Public' },
          { text: 'Promissory note or installment contract between individuals: you sign it here before a Notary Public' },
          { text: 'IRS payment plans', href: '/en/irs/payment-plans', description: 'If you are looking for an agreement with the IRS for taxes you owe, that is a different process and has its own page.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something on this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'The payment agreement, unsigned and with all pages, if you already have it' },
          { text: 'Valid photo ID for each person who signs' },
          { text: 'Both parties present in person' },
          { text: 'The details of the agreement at hand: full names, amounts and dates that you agreed on' },
          { text: 'A copy of the contract for each party, if you want one' },
          { text: 'Do not sign before you come: signing happens in front of the Notary Public' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'Two people who agree on how and when an amount will be paid between them' },
          { text: 'Relatives, friends or acquaintances who want to sign a loan' },
          { text: 'People who can sign in person, with a valid photo ID and who understand what they are signing' },
          { text: 'People who already have their contract, or already agreed on the terms and want to put them on a form' },
        ],
      },
      {
        id: 'entre-personas', nav: 'Between individuals', title: 'A payment agreement between individuals, not with the IRS',
        items: [
          { text: 'Here we mean an agreement between two private parties, with no government office involved' },
          { text: 'If you owe taxes to the IRS and want to pay in installments, that is an agreement with the IRS', href: '/en/irs/payment-plans', description: 'We explain it on the IRS payment plans page.' },
          { text: 'We do not collect debts or speak with creditors on your behalf' },
          { text: 'We do not help repair credit or pressure anyone to pay' },
          { text: 'The Notary Public does not decide interest, amounts or what happens if someone does not pay' },
        ],
      },
      {
        id: 'firma', nav: 'How signing works', title: 'How signing before a Notary Public works',
        items: [
          { text: 'You arrive with your IDs and the unsigned contract' },
          { text: 'The Notary Public confirms who each person is and that you are signing willingly' },
          { text: 'Each party signs in front of the Notary Public' },
          { text: 'The Notary Public notarizes the signatures with their seal' },
          { text: 'If one of the signers cannot come, we cannot sign for them or accept an already signed document' },
        ],
      },
      {
        id: 'no-cubre', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We prefer that you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not decide what your document should say or whether you should sign it.' },
          { text: 'We do not issue apostilles or vital records: government offices issue them.' },
          { text: 'We do not promise that an institution, consulate or country will accept your document.' },
          { text: 'We do not notarize any signature without the signer present and a current ID.' },
          { text: 'We do not collect debts, do not speak with creditors on your behalf and do not advise you on interest or the consequences of not paying.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with the contract and your IDs', body: 'Walk-ins welcome, no appointment needed, first come, first served. Bring the unsigned contract, or the terms you agreed on, and a valid photo ID for each signer.' },
      { title: 'We check that it is complete', body: 'If you do not bring a contract, we help you fill out a form with what you agreed on. We check that it has all its pages, names and dates, and that no one has signed it yet.' },
      { title: 'We confirm identity', body: 'The Notary Public checks the IDs and confirms that each person is signing willingly.' },
      { title: 'You sign before a Notary Public', body: 'Each party signs in front of the Notary Public, who notarizes the signatures.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'IRS payment plans', body: 'Do you owe taxes and want to pay in installments? That is an agreement with the IRS, not between individuals.', href: '/en/irs/payment-plans', image: { src: imgTaxes, alt: 'Tax forms, calculator and a wine-colored folder on a wooden desk' } },
      { title: 'Rental agreement signed before a Notary Public', body: 'If you want to sign a rental agreement between landlord and tenant.', href: '/en/notary-public/rental-agreement', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a gray suit seated at his desk in the office" } },
      { title: 'Affidavit or sworn statement', body: 'If you were asked for a sworn statement, it is signed before a Notary Public under oath.', href: '/en/notary-public/affidavit', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    items: [
      { q: 'Is this the same as a payment plan with the IRS?', a: 'No. This page is for agreements between two people, for example a loan between relatives. If you owe taxes and want to pay the IRS in installments, that process is on the IRS payment plans page.' },
      { q: 'Can you draft our contract?', a: 'We help you fill out a form with what you both agreed on. We do not decide the clauses or tell you which ones suit you. If you need help knowing what to include, consult a Nevada attorney.' },
      { q: 'Do both of us have to come?', a: 'Yes. Everyone who signs must be present, each with a valid photo ID. We do not sign for another person or accept a contract that is already signed.' },
      { q: 'Can I collect with this if the other person does not pay?', a: 'We cannot say that. The Notary Public notarizes the signatures, but does not verify the content or decide what effect the contract will have. To know what to do if someone does not pay, consult a Nevada attorney.' },
      { q: 'Do I need an appointment?', a: 'No. We help you first come, first served. Come together with all signers, with your IDs and the unsigned contract.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
