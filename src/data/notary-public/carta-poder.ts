import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import imgApostillas from '../../assets/images/megamenu/datamultiservices-notary-apostillas.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: "Carta Poder en Español | Las Vegas",
  description:
    "Carta poder para trámites en Las Vegas, en México y otros países: firma ante notary public en español y, si hace falta, apostilla. No somos abogados.",
  breadcrumbLabel: "Carta Poder en Español en Las Vegas",
  service: { name: 'Carta poder', serviceType: 'Carta poder notary signing' },
  hero: {
    eyebrow: "Carta Poder",
    heading: "Carta Poder en Español",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' },
    paragraphs: [
      'Una carta poder es un documento en el que autorizas a otra persona a hacer un trámite por ti: cobrar algo, recoger un documento, representarte en una oficina. Sirve para trámites dentro y fuera de EE.UU., según lo que acepte cada oficina. Tú decides qué autorizas y a quién.',
      'La firmas ante notary public, en español, y te ayudamos a llenar el formato con los datos que tú decides. Si la vas a usar en otro país, pregunta allá qué piden; si piden apostilla, te ayudamos a tramitarla.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "carta poder",
    intro: 'Una carta poder mal llenada puede hacerte perder un viaje a la oficina. La revisamos contigo antes de firmar.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada parte de la carta y cómo es la firma, sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides qué autorizas', body: 'Te ayudamos a llenar el formato con tus datos, el trámite y la persona que tú decides.' },
      { icon: 'idcard', title: 'Revisamos tu identificación', body: 'Confirmamos tu identidad con una ID vigente con foto antes de la firma.' },
      { icon: 'price', title: 'Precio claro antes de firmar', body: 'Te decimos cuánto cuesta antes de empezar.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu identificación y los datos del trámite.' },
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
          { text: 'Explicación de qué es una carta poder y cómo es la firma' },
          { text: 'Te ayudamos a llenar el formato con tus datos, el trámite que quieres autorizar y la persona que tú decides' },
          { text: 'Revisión de que la carta esté completa y sin firmar antes de la firma' },
          { text: 'Confirmación de tu identidad y firma ante notary public' },
          { text: 'Apostilla de carta poder', href: '/notary-public/apostilla-carta-poder', description: 'Si la vas a usar en otro país y te piden apostilla, te ayudamos a tramitarla.' },
          { text: 'Power of Attorney', href: '/notary-public/power-of-attorney', description: 'Si necesitas el documento formal para que alguien actúe por ti en Estados Unidos.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Qué necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Una identificación vigente con foto de quien va a firmar' },
          { text: 'El nombre completo de la persona que vas a autorizar' },
          { text: 'Qué trámite va a hacer esa persona y dónde (la oficina, el banco o la institución)' },
          { text: 'Los datos del trámite: número de documento, de cuenta o de expediente, si aplica' },
          { text: 'Lo que te pidió la institución o la oficina, por escrito, si te dieron un formato o instrucciones' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que no pueden hacer un trámite en persona y quieren que otra lo haga por ellas' },
          { text: 'Quienes necesitan una carta para usar en México u otro país' },
          { text: 'Quienes entienden lo que firman y lo firman por voluntad propia' },
          { text: 'Quienes pueden venir en persona a firmar: no firmamos por otra persona' },
        ],
      },
      {
        id: 'usos', nav: 'Para qué se usa', title: 'Para qué se usa una carta poder',
        intro: 'Algunos ejemplos comunes. Lo que autorices lo decides tú:',
        items: [
          { text: 'Cobrar o recoger algo a tu nombre, como un pago o un documento' },
          { text: 'Hacer un trámite en una oficina, un banco o una institución cuando tú no puedes ir' },
          { text: 'Representarte en una gestión puntual en México u otro país' },
          { text: 'Qué puede y qué no puede hacer la persona lo marca el texto de la carta, y lo defines tú' },
        ],
      },
      {
        id: 'otro-pais', nav: 'En México u otro país', title: 'Si la vas a usar en México u otro país',
        items: [
          { text: 'Pregunta allá qué piden: instituciones y consulados pueden pedir su propio formato o más requisitos' },
          { text: 'Si piden apostilla, primero se firma la carta y después se tramita la apostilla' },
          { text: 'Algunos países piden además traducción: pregúntalo antes' },
          { text: 'Un Notary Public no puede certificar una firma en un documento donde él mismo está nombrado, ni la de un pariente' },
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
      { title: 'Ven con tu ID y los datos del trámite', body: 'Sin cita: te atendemos por orden de llegada. Trae tu identificación y el nombre de la persona que vas a autorizar.' },
      { title: 'Llenamos la carta contigo', body: 'Con los datos que tú decides, te ayudamos a llenar el formato. Si ya traes una carta o un formato, lo revisamos sin firmar.' },
      { title: 'Revisas todo antes de firmar', body: 'Lees la carta con calma y preguntas lo que no entiendas. Tú decides si firmas.' },
      { title: 'Firmas ante notary public', body: 'Confirmamos tu identidad, firmas frente a nosotros y tu firma queda con el sello del Notary Public.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Apostilla de carta poder', body: 'Si la carta debe usarse en otro país del Convenio de La Haya.', href: '/notary-public/apostilla-carta-poder', image: { src: imgApostillas, alt: 'Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo' } },
      { title: 'Power of Attorney', body: 'El documento formal para que alguien actúe por ti en Estados Unidos.', href: '/notary-public/power-of-attorney', image: { src: imgDocumentos, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' } },
      { title: 'Affidavit o declaración jurada', body: 'Una declaración escrita que firmas bajo juramento.', href: '/notary-public/affidavit', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuál es la diferencia entre carta poder y power of attorney?', a: 'La carta poder se usa para un trámite puntual, muchas veces en México u otro país. El power of attorney es el documento formal para que alguien actúe por ti en Estados Unidos, por ejemplo con un banco o una propiedad. Si no sabes cuál te piden, pregúntalo a quien te lo pidió.' },
      { q: '¿Sirve en México?', a: 'Depende de la oficina o institución donde la vayas a usar. Cada una decide qué pide: algunas piden su propio formato, apostilla o traducción. Pregunta allá antes de firmar. Si piden apostilla, te ayudamos a tramitarla.' },
      { q: '¿A quién puedo autorizar?', a: 'A quien tú decidas. Nosotros no opinamos sobre eso. Lo único que debes saber es que un Notary Public no puede certificar la firma en un documento donde él mismo está nombrado ni la de un pariente.' },
      { q: '¿La persona autorizada tiene que venir?', a: 'Por lo general no. Quien debe venir es quien firma la carta, con una identificación vigente con foto. Si la institución donde la vas a usar pide algo más, te lo dirá ella.' },
      { q: '¿Qué traigo para hacer la carta?', a: 'Tu identificación, el nombre completo de la persona que autorizas y los datos del trámite. Si una oficina te dio un formato o instrucciones por escrito, tráelos también.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Carta Poder / Letter of Attorney | Las Vegas",
  description:
    "Carta poder for errands in Las Vegas, Mexico and abroad: sign before a notary public in English or Spanish, plus an apostille if needed. Not attorneys.",
  breadcrumbLabel: "Carta Poder (Letter of Attorney) in Las Vegas",
  service: { name: 'Letter of attorney (carta poder)', serviceType: 'Letter of attorney notary signing' },
  hero: {
    eyebrow: "Letter of Attorney",
    heading: "Carta Poder (Letter of Attorney)",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' },
    paragraphs: [
      'A carta poder, or letter of attorney, is a document in which you authorize another person to handle an errand for you: collect something, pick up a document, act for you at an office. It works for errands inside and outside the U.S., depending on what each office accepts. You decide what you authorize and to whom.',
      'You sign it before a notary public, in English or Spanish, and we help you fill out the form with the details you decide. If you will use it in another country, ask there what they require; if they ask for an apostille, we help you process it.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "carta poder",
    intro: 'A poorly filled-out carta poder can cost you a trip to the office. We go over it with you before you sign.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain each part of the letter and what the signing is like, without jargon.' },
      { icon: 'support', title: 'You decide what you authorize', body: 'We help you fill out the form with your details, the errand and the person you decide.' },
      { icon: 'idcard', title: 'We check your ID', body: 'We confirm your identity with a valid photo ID before you sign.' },
      { icon: 'price', title: 'Clear price before you sign', body: 'We tell you the cost before we start.' },
      { icon: 'clock', title: 'No appointment needed', body: 'We see you first come, first served. If it is urgent, call us before you come.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come to the office with your ID and the details of the errand.' },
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
          { text: 'An explanation of what a carta poder is and what the signing is like' },
          { text: 'We help you fill out the form with your details, the errand you want to authorize and the person you decide' },
          { text: 'A check that the letter is complete and unsigned before the signing' },
          { text: 'Confirmation of your identity and signature before a notary public' },
          { text: 'Letter of attorney apostille', href: '/en/notary-public/apostille-letter-of-attorney', description: 'If you will use it in another country and an apostille is requested, we help you process it.' },
          { text: 'Power of Attorney', href: '/en/notary-public/power-of-attorney', description: 'If you need the formal document for someone to act for you in the United States.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'What you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'A valid photo ID for the person who will sign' },
          { text: 'The full name of the person you will authorize' },
          { text: 'What errand that person will handle and where (the office, the bank or the institution)' },
          { text: 'The details of the errand: document, account or case number, if applicable' },
          { text: 'What the institution or office asked of you, in writing, if they gave you a form or instructions' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requirements', title: 'Who can use this service',
        items: [
          { text: 'People who cannot handle an errand in person and want someone else to do it for them' },
          { text: 'People who need a letter to use in Mexico or another country' },
          { text: 'People who understand what they are signing and sign of their own free will' },
          { text: 'People who can come in person to sign: we do not sign for another person' },
        ],
      },
      {
        id: 'usos', nav: 'What it is used for', title: 'What a carta poder is used for',
        intro: 'Some common examples. What you authorize is your decision:',
        items: [
          { text: 'Collecting or picking up something in your name, such as a payment or a document' },
          { text: 'Handling an errand at an office, a bank or an institution when you cannot go' },
          { text: 'Acting for you in a one-time matter in Mexico or another country' },
          { text: 'What the person can and cannot do is set by the text of the letter, and you define it' },
        ],
      },
      {
        id: 'otro-pais', nav: 'In Mexico or another country', title: 'If you will use it in Mexico or another country',
        items: [
          { text: 'Ask there what they require: institutions and consulates may ask for their own form or additional requirements' },
          { text: 'If an apostille is requested, the letter is signed first and the apostille is processed afterward' },
          { text: 'Some countries also ask for a translation: ask before you come' },
          { text: "A Notary Public cannot notarize a signature on a document in which they are named themselves, or a relative's" },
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
          { text: 'We do not decide which form or requirements each office or consulate asks for: ask before you sign.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your ID and the errand details', body: 'No appointment needed: we see you first come, first served. Bring your ID and the name of the person you will authorize.' },
      { title: 'We fill out the letter with you', body: 'With the details you decide, we help you fill out the form. If you already have a letter or a form, we go over it unsigned.' },
      { title: 'You review everything before signing', body: 'You read the letter calmly and ask about anything you do not understand. You decide whether to sign.' },
      { title: 'You sign before a notary public', body: "We confirm your identity, you sign in front of us and your signature is notarized with the Notary Public's seal." },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Letter of attorney apostille', body: 'If the letter must be used in another country that is party to the Hague Apostille Convention.', href: '/en/notary-public/apostille-letter-of-attorney', image: { src: imgApostillas, alt: 'Official document with a gold seal and wine-colored ribbons on a desk, with a globe in the background' } },
      { title: 'Power of Attorney', body: 'The formal document for someone to act for you in the United States.', href: '/en/notary-public/power-of-attorney', image: { src: imgDocumentos, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored binder' } },
      { title: 'Affidavit (sworn statement)', body: 'A written statement that you sign under oath.', href: '/en/notary-public/affidavit', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'What is the difference between a carta poder and a power of attorney?', a: 'A carta poder is used for a one-time errand, often in Mexico or another country. A power of attorney is the formal document for someone to act for you in the United States, for example with a bank or a property. If you do not know which one you are being asked for, ask whoever requested it.' },
      { q: 'Does it work in Mexico?', a: 'It depends on the office or institution where you will use it. Each one decides what it requires: some ask for their own form, an apostille or a translation. Ask there before you sign. If they ask for an apostille, we help you process it.' },
      { q: 'Whom can I authorize?', a: "Whoever you decide. We do not weigh in on that. The only thing to know is that a Notary Public cannot notarize a signature on a document in which they are named themselves, or a relative's." },
      { q: 'Does the authorized person have to come?', a: 'Usually not. The person who must come is the one signing the letter, with a valid photo ID. If the institution where you will use it asks for something more, it will tell you.' },
      { q: 'What do I bring to make the letter?', a: 'Your ID, the full name of the person you authorize and the details of the errand. If an office gave you a form or written instructions, bring those too.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
