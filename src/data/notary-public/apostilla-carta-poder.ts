import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-notary-apostillas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: "Apostilla de Carta Poder | Las Vegas",
  description:
    "¿Tu carta poder debe valer en México u otro país del Convenio de La Haya? Te ayudamos a tramitar la apostilla en Nevada, en español.",
  breadcrumbLabel: "Apostilla de Carta Poder en Las Vegas",
  service: { name: 'Apostilla de carta poder', serviceType: 'Power of attorney apostille assistance' },
  hero: {
    eyebrow: "Apostilla de carta poder",
    heading: "Apostilla de Carta Poder",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo' },
    paragraphs: [
      'Si vas a usar tu carta poder en otro país, es posible que te pidan una apostilla. Primero se firma la carta ante notary public de Nevada. Después, la Secretaría de Estado de Nevada apostilla esa firma. Nosotros te ayudamos a tramitarla, en español.',
      'La apostilla certifica la firma y el sello del Notary Public, no lo que dice la carta. Y no todos los destinos la piden: pregunta allá antes de pagar este trámite.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "apostilla de carta poder",
    intro: 'El orden importa: primero la firma y después la apostilla. Te explicamos cada paso para que no repitas trámites.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué es la apostilla, quién la emite y en qué orden se hace.' },
      { icon: 'support', title: 'Te ayudamos a tramitarla', body: 'Revisamos contigo que tu carta esté lista para apostillar y qué falta para el trámite.' },
      { icon: 'idcard', title: 'Revisamos tu identificación', body: 'Te pedimos una ID vigente con foto para el trámite.' },
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta nuestro servicio antes de empezar. La apostilla tiene un costo que fija la oficina.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si tienes dudas sobre qué traer, llámanos antes.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu carta o con los datos para hacerla. Te decimos cómo llegar.' },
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
          { text: 'Explicación de qué es una apostilla y quién la emite' },
          { text: 'Revisión de tu carta poder: que esté completa y firmada ante notary public de Nevada' },
          { text: 'Te ayudamos a tramitar la apostilla ante la Secretaría de Estado de Nevada' },
          { text: 'Orientación sobre el país de destino: si es del Convenio de La Haya o no' },
          { text: 'Carta poder', href: '/notary-public/carta-poder', description: 'Si todavía no tienes la carta, aquí te explicamos cómo la hacemos y la firmas.' },
          { text: 'Power of Attorney', href: '/notary-public/power-of-attorney', description: 'Si lo que necesitas es el documento formal para actuar en Estados Unidos.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Qué necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'La carta poder original, ya firmada ante notary public de Nevada' },
          { text: 'Si todavía no la firmas: tu identificación y los datos de la carta, y la firmas con nosotros primero' },
          { text: 'Una identificación vigente con foto de quien hace el trámite' },
          { text: 'El país de destino y la oficina donde se va a usar' },
          { text: 'Lo que te pidió esa oficina o su consulado, por escrito, si te dieron instrucciones' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quienes van a usar su carta poder en México u otro país del Convenio de La Haya' },
          { text: 'Quienes ya tienen la carta firmada ante notary public de Nevada' },
          { text: 'Quienes todavía no la firman y quieren hacerlo con nosotros antes de apostillar' },
          { text: 'Quienes ya saben que la oficina de destino pide apostilla' },
        ],
      },
      {
        id: 'orden', nav: 'En qué orden se hace', title: 'En qué orden se hace',
        items: [
          { text: 'Primero: la carta poder se firma ante notary public de Nevada' },
          { text: 'Segundo: la Secretaría de Estado de Nevada apostilla esa firma' },
          { text: 'La apostilla certifica la firma y el sello del Notary Public, no el contenido de la carta' },
          { text: 'Si hay un error en la carta, se corrige y se firma de nuevo antes de apostillar' },
        ],
      },
      {
        id: 'destino', nav: 'Según el país', title: 'Según el país de destino',
        items: [
          { text: 'Países del Convenio de La Haya: la apostilla reemplaza la legalización del consulado; la oficina de destino decide qué más pide' },
          { text: 'Países fuera del Convenio: el estado emite una certificación y suele hacer falta además la legalización del consulado' },
          { text: 'El destino puede pedir también traducción: pregúntalo antes' },
          { text: 'Algunas oficinas no piden apostilla: pregunta primero para no pagar de más' },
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
          { text: 'No decidimos qué formato ni qué requisitos pide cada oficina o consulado: pregúntalo antes de firmar.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu carta y tu ID', body: 'Sin cita: te atendemos por orden de llegada. Trae la carta firmada o los datos para hacerla, y tu identificación.' },
      { title: 'Revisamos tu carta y tu destino', body: 'Vemos que la carta esté lista y a qué país irá, para saber si hace falta apostilla.' },
      { title: 'Te ayudamos a tramitar la apostilla', body: 'Preparamos contigo lo que pide la Secretaría de Estado de Nevada y te explicamos cada parte.' },
      { title: 'Recibes tu carta apostillada', body: 'El tiempo y el costo de la apostilla los fija la oficina del gobierno. Te contamos qué esperar sin prometer plazos.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Carta poder', body: 'Si todavía no tienes la carta, aquí la hacemos y la firmas ante notary public.', href: '/notary-public/carta-poder', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
      { title: 'Power of Attorney', body: 'El documento formal para que alguien actúe por ti en Estados Unidos.', href: '/notary-public/power-of-attorney', image: { src: imgDocumentos, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' } },
      { title: 'Apostilla de otros documentos', body: 'Actas de matrimonio, sentencias y otros documentos oficiales de Nevada.', href: '/notary-public/apostillas-documentos', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Qué certifica la apostilla de una carta poder?', a: 'Certifica la firma y el sello del Notary Public que firmó tu carta, no lo que dice la carta. Por eso primero firmas la carta ante notary public y después se apostilla.' },
      { q: '¿Mi carta poder va a valer en México con la apostilla?', a: 'No lo podemos prometer. Cada oficina o institución en México decide qué pide, y algunas piden su propio formato o traducción. Pregunta allá antes de pagar este trámite.' },
      { q: '¿Quién emite la apostilla?', a: 'La Secretaría de Estado de Nevada, no un Notary Public ni nosotros. Te ayudamos a tramitarla. Tiene un costo que fija la oficina.' },
      { q: '¿Ya firmé mi carta con otro Notary Public? ¿Sirve?', a: 'Depende de dónde y ante quién se firmó. Para apostillar en Nevada, la firma debe ser de un Notary Public de Nevada. Llámanos o ven con la carta y la revisamos contigo.' },
      { q: '¿Sirve para países que no son del Convenio de La Haya?', a: 'Para esos países el estado emite una certificación, y suele hacer falta además la legalización del consulado. El país de destino te dice qué pide.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Power of Attorney Apostille | Las Vegas",
  description:
    "Need your letter of attorney to be valid in Mexico or another Hague Convention country? We help you request the apostille in Nevada, in English or Spanish.",
  breadcrumbLabel: "Letter of Attorney Apostille in Las Vegas",
  service: { name: 'Letter of attorney apostille', serviceType: 'Power of attorney apostille assistance' },
  hero: {
    eyebrow: "Letter of attorney apostille",
    heading: "Letter of Attorney Apostille",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Official document with a gold seal and wine-colored ribbons on a desk, with a globe in the background' },
    paragraphs: [
      "If you will use your letter of attorney in another country, you may be asked for an apostille. First the letter is signed before a Nevada Notary Public. Then the Nevada Secretary of State apostilles that signature. We help you request it, in English or Spanish.",
      "The apostille confirms the signature and seal of the Notary Public, not what the letter says. And not every destination asks for it: ask there before you pay for this process.",
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "letter of attorney apostille",
    intro: 'The order matters: signature first, apostille second. We explain each step so you do not repeat any of them.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'In English or Spanish', body: 'We explain what an apostille is, who issues it and in what order it is done.' },
      { icon: 'support', title: 'We help you request it', body: 'We review with you that your letter is ready to apostille and what is still missing.' },
      { icon: 'idcard', title: 'We check your ID', body: 'We ask for a valid photo ID for the process.' },
      { icon: 'price', title: 'Clear price before we start', body: 'We tell you what our service costs before we start. The apostille has a fee set by the issuing office.' },
      { icon: 'clock', title: 'No appointment needed', body: 'Walk-ins are welcome, first come, first served. If you are unsure what to bring, call us first.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come to the office with your letter or with the details to make one. We tell you how to get here.' },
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
          { text: 'An explanation of what an apostille is and who issues it' },
          { text: 'A review of your letter of attorney: that it is complete and signed before a Nevada Notary Public' },
          { text: 'We help you request the apostille from the Nevada Secretary of State' },
          { text: 'Guidance on the destination country: whether it is a Hague Convention country or not' },
          { text: 'Letter of attorney', href: '/en/notary-public/letter-of-attorney', description: "If you don't have the letter yet, here we explain how we prepare it and you sign it." },
          { text: 'Power of Attorney', href: '/en/notary-public/power-of-attorney', description: 'If what you need is the formal document to act in the United States.' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: "If something on this list is missing, call us before you come: there are often alternatives.",
        items: [
          { text: 'The original letter of attorney, already signed before a Nevada Notary Public' },
          { text: "If you haven't signed it yet: your ID and the details for the letter, and you sign it with us first" },
          { text: 'A valid photo ID for the person handling the process' },
          { text: 'The destination country and the office where it will be used' },
          { text: 'What that office or its consulate asked you for, in writing, if they gave you instructions' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who will use their letter of attorney in Mexico or another Hague Convention country' },
          { text: 'People who already have the letter signed before a Nevada Notary Public' },
          { text: "People who haven't signed it yet and want to do it with us before the apostille" },
          { text: 'People who already know the destination office asks for an apostille' },
        ],
      },
      {
        id: 'orden', nav: 'What order it is done in', title: 'What order it is done in',
        items: [
          { text: 'First: the letter of attorney is signed before a Nevada Notary Public' },
          { text: 'Second: the Nevada Secretary of State apostilles that signature' },
          { text: 'The apostille confirms the signature and seal of the Notary Public, not the content of the letter' },
          { text: 'If there is an error in the letter, it is corrected and signed again before it is apostilled' },
        ],
      },
      {
        id: 'destino', nav: 'By country', title: 'Depending on the destination country',
        items: [
          { text: 'Hague Convention countries: the apostille replaces consular legalization; the destination office decides what else it requires' },
          { text: 'Countries outside the Convention: the state issues an authentication instead, and consular legalization is usually needed as well' },
          { text: 'The destination may also ask for a translation: ask before you start' },
          { text: 'Some offices do not ask for an apostille: ask first so you do not overpay' },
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
          { text: 'We do not decide what format or requirements each office or consulate asks for: ask before you sign.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your letter and ID', body: 'No appointment needed: first come, first served. Bring the signed letter or the details to make one, and your ID.' },
      { title: 'We review your letter and destination', body: 'We check that the letter is ready and which country it will go to, to know whether an apostille is needed.' },
      { title: 'We help you request the apostille', body: 'We prepare with you what the Nevada Secretary of State requires and explain each part.' },
      { title: 'You receive your apostilled letter', body: 'The processing time and the fee for the apostille are set by the government office. We tell you what to expect without promising timelines.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Letter of attorney', body: "If you don't have the letter yet, we prepare it here and you sign it before a Notary Public.", href: '/en/notary-public/letter-of-attorney', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
      { title: 'Power of Attorney', body: 'The formal document so someone can act for you in the United States.', href: '/en/notary-public/power-of-attorney', image: { src: imgDocumentos, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored filing cabinet' } },
      { title: 'Apostille for other documents', body: 'Marriage records, court judgments and other official Nevada documents.', href: '/en/notary-public/apostille-documents', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'What does the apostille on a letter of attorney confirm?', a: 'It confirms the signature and seal of the Notary Public who signed your letter, not what the letter says. That is why you first sign the letter before a Notary Public and then it is apostilled.' },
      { q: 'Will my letter of attorney be valid in Mexico with the apostille?', a: 'We cannot promise that. Each office or institution in Mexico decides what it requires, and some ask for their own format or a translation. Ask there before you pay for this process.' },
      { q: 'Who issues the apostille?', a: 'The Nevada Secretary of State, not a Notary Public or us. We help you request it. It has a fee set by the issuing office.' },
      { q: 'I already signed my letter with another Notary Public. Does that work?', a: 'It depends on where and before whom it was signed. To apostille in Nevada, the signature must be from a Nevada Notary Public. Call us or come in with the letter and we review it with you.' },
      { q: 'Does it work for countries outside the Hague Convention?', a: 'For those countries the state issues an authentication instead, and consular legalization is usually needed as well. The destination country tells you what it requires.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
