import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import imgApostillas from '../../assets/images/megamenu/datamultiservices-notary-apostillas.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: "Power of Attorney en Español | Las Vegas",
  description:
    "Firma tu power of attorney ante notary public en Las Vegas, con atención en español. Te explicamos cómo es el trámite y qué traer. No somos abogados.",
  breadcrumbLabel: "Power of Attorney en Español en Las Vegas",
  service: { name: 'Power of Attorney', serviceType: 'Power of attorney notary signing' },
  hero: {
    eyebrow: "Power of Attorney",
    heading: "Power of Attorney en Español",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' },
    paragraphs: [
      'Un power of attorney es un documento en el que tú autorizas a otra persona a actuar en tu nombre en Estados Unidos: con tu banco, con una propiedad o en otros trámites. Tú decides qué poderes le das y a quién. Nosotros no opinamos sobre eso.',
      'Te explicamos cómo es el trámite, en español, te ayudamos a llenar el formato con los datos que tú decides y firmas ante notary public. Si lo que necesitas es un trámite puntual o que se use en otro país, mira la carta poder.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "power of attorney",
    intro: 'Dar poder a otra persona es una decisión importante. Aquí te explicamos el trámite con calma y tú decides todo lo demás.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué es el documento, cómo es la firma y qué debes traer, sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides los poderes', body: 'Te ayudamos a llenar el formato con los datos que tú decides: qué autorizas y a quién.' },
      { icon: 'idcard', title: 'Revisamos tu identificación', body: 'Confirmamos tu identidad con una ID vigente con foto antes de la firma.' },
      { icon: 'price', title: 'Precio claro antes de firmar', body: 'Te decimos cuánto cuesta antes de empezar.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu identificación y los datos de la persona que vas a autorizar.' },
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
          { text: 'Explicación general de qué es un power of attorney y cómo es la firma' },
          { text: 'Te ayudamos a llenar el formato con los datos que tú decides: quién te representa y qué puede hacer' },
          { text: 'Si tu banco o la institución te dio su propio formato, lo revisamos contigo para que esté completo y sin firmar' },
          { text: 'Confirmación de tu identidad y firma ante notary public' },
          { text: 'Carta poder', href: '/notary-public/carta-poder', description: 'Si necesitas un trámite puntual o que se use en otro país, mira esta página.' },
          { text: 'Apostilla de carta poder', href: '/notary-public/apostilla-carta-poder', description: 'Si lo vas a usar fuera de Estados Unidos y te piden apostilla, te ayudamos a tramitarla.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Qué necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Una identificación vigente con foto de quien va a firmar' },
          { text: 'El nombre completo y la dirección de la persona que vas a autorizar' },
          { text: 'Lo que quieres que esa persona pueda hacer, escrito o claro en tu cabeza: lo decides tú' },
          { text: 'El formato del banco o de la institución, si te pidieron uno, sin firmar' },
          { text: 'Los datos de las cuentas o propiedades, si el poder se refiere a alguna' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que necesitan que alguien actúe por ellas en Estados Unidos' },
          { text: 'Quienes entienden lo que firman y lo firman por voluntad propia' },
          { text: 'Quienes pueden venir en persona a la oficina, porque no firmamos por otra persona' },
          { text: 'Por lo general solo debe venir quien firma; confirma con la institución si pide algo más' },
        ],
      },
      {
        id: 'tipos', nav: 'Qué es y qué tipos hay', title: 'Qué es y qué tipos hay',
        intro: 'Una explicación general, sin recomendaciones:',
        items: [
          { text: 'Es un documento en el que una persona autoriza a otra a actuar en su nombre' },
          { text: 'Hay poderes amplios, poderes limitados a un trámite y poderes que siguen vigentes si la persona ya no puede decidir por sí misma' },
          { text: 'Cuál necesitas y qué poderes conviene dar lo decides tú, o lo consultas con un abogado de Nevada' },
          { text: 'La persona que firma debe entender lo que firma' },
        ],
      },
      {
        id: 'antes-firmar', nav: 'Antes de firmar', title: 'Antes de firmar',
        items: [
          { text: 'A quién nombras y qué poderes le das lo decides tú: nosotros no opinamos' },
          { text: 'Pregunta a tu banco o a la institución si aceptan el poder y si piden un formato propio' },
          { text: 'Un Notary Public no puede certificar una firma en un documento donde él mismo está nombrado, ni la de un pariente' },
          { text: 'Si el poder se va a usar fuera de Estados Unidos, pregunta allá qué piden y si hace falta apostilla' },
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
          { text: 'No te decimos qué tipo de poder darle, qué poderes incluir ni a quién nombrar.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu ID y tus datos', body: 'Sin cita: te atendemos por orden de llegada. Trae tu identificación y los datos de la persona que vas a autorizar.' },
      { title: 'Llenamos el formato contigo', body: 'Con los datos que tú decides, te ayudamos a llenar el formato. Si ya traes uno, lo revisamos para que esté completo y sin firmar.' },
      { title: 'Revisas todo antes de firmar', body: 'Lees el documento con calma y preguntas lo que no entiendas. Tú decides si firmas.' },
      { title: 'Firmas ante notary public', body: 'Confirmamos tu identidad, firmas frente a nosotros y tu firma queda con el sello del Notary Public.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Carta poder', body: 'Para un trámite puntual, dentro o fuera de EE.UU.', href: '/notary-public/carta-poder', image: { src: imgDocumentos, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' } },
      { title: 'Apostilla de carta poder', body: 'Si lo vas a usar en otro país del Convenio de La Haya.', href: '/notary-public/apostilla-carta-poder', image: { src: imgApostillas, alt: 'Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo' } },
      { title: 'Testamentos', body: 'Firma de un testamento que ya está redactado.', href: '/notary-public/testamentos', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuál es la diferencia entre un power of attorney y una carta poder?', a: 'El power of attorney es el documento formal para que alguien actúe por ti en Estados Unidos, por ejemplo con tu banco o una propiedad. La carta poder se usa más para un trámite puntual, muchas veces en México u otro país. Si no sabes cuál te piden, pregúntalo a la institución antes de firmar.' },
      { q: '¿Qué tipo de poder me conviene?', a: 'Eso no te lo podemos decir: no somos abogados ni damos asesoría. Qué poderes das y a quién los das lo decides tú. Si tienes dudas sobre qué te conviene, consulta a un abogado de Nevada.' },
      { q: '¿Mi banco lo va a aceptar?', a: 'No lo podemos prometer. Cada banco o institución decide qué documento acepta, y algunos piden su propio formato. Pregunta antes qué piden y, si te dan un formato, tráelo sin firmar.' },
      { q: '¿Quién tiene que venir a la oficina?', a: 'Quien firma el poder debe venir en persona, con una identificación vigente con foto. Por lo general no hace falta que venga la persona que autorizas, salvo que la institución pida otra cosa. No firmamos por otra persona.' },
      { q: '¿Tengo que traer el documento ya escrito?', a: 'Si te lo dio tu banco o un abogado, tráelo sin firmar. Si no tienes uno, te ayudamos a llenar un formato con los datos que tú decides. Si necesitas un documento redactado a la medida de tu caso, hay que acudir a un abogado de Nevada.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Power of Attorney in Las Vegas | Notary Public",
  description:
    "Sign your power of attorney before a notary public in Las Vegas, in English or Spanish. We explain the process and what to bring. We are not attorneys.",
  breadcrumbLabel: "Power of Attorney in Las Vegas",
  service: { name: 'Power of Attorney', serviceType: 'Power of attorney notary signing' },
  hero: {
    eyebrow: "Power of Attorney",
    heading: "Power of Attorney",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' },
    paragraphs: [
      'A power of attorney is a document in which you authorize another person to act on your behalf in the United States: with your bank, with a property or in other matters. You decide which powers you give and to whom. We do not weigh in on that.',
      'We explain how the process works, in English or Spanish, help you fill out the form with the details you decide, and you sign before a notary public. If what you need is a one-time errand or something to be used in another country, see the letter of attorney (carta poder).',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "power of attorney",
    intro: 'Giving power to another person is an important decision. Here we explain the process calmly and you decide everything else.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what the document is, what the signing is like and what to bring, without jargon.' },
      { icon: 'support', title: 'You decide the powers', body: 'We help you fill out the form with the details you decide: what you authorize and to whom.' },
      { icon: 'idcard', title: 'We check your ID', body: 'We confirm your identity with a valid photo ID before you sign.' },
      { icon: 'price', title: 'Clear price before you sign', body: 'We tell you the cost before we start.' },
      { icon: 'clock', title: 'No appointment needed', body: 'We see you first come, first served. If it is urgent, call us before you come.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come to the office with your ID and the details of the person you will authorize.' },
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
          { text: 'A general explanation of what a power of attorney is and what the signing is like' },
          { text: 'We help you fill out the form with the details you decide: who represents you and what they can do' },
          { text: 'If your bank or the institution gave you its own form, we go over it with you to make sure it is complete and unsigned' },
          { text: 'Confirmation of your identity and signature before a notary public' },
          { text: 'Letter of attorney (carta poder)', href: '/en/notary-public/letter-of-attorney', description: 'If you need a one-time errand or something to be used in another country, see this page.' },
          { text: 'Letter of attorney apostille', href: '/en/notary-public/apostille-letter-of-attorney', description: 'If you will use it outside the United States and an apostille is requested, we help you process it.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'What you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'A valid photo ID for the person who will sign' },
          { text: 'The full name and address of the person you will authorize' },
          { text: 'What you want that person to be able to do, written down or clear in your mind: you decide' },
          { text: "The bank's or institution's form, if they asked for one, unsigned" },
          { text: 'Account or property details, if the power refers to any' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requirements', title: 'Who can use this service',
        items: [
          { text: 'People who need someone to act for them in the United States' },
          { text: 'People who understand what they are signing and sign of their own free will' },
          { text: 'People who can come to the office in person, because we do not sign for another person' },
          { text: 'Usually only the person signing needs to come; check with the institution in case it asks for more' },
        ],
      },
      {
        id: 'tipos', nav: 'What it is and types', title: 'What it is and what types there are',
        intro: 'A general explanation, with no recommendations:',
        items: [
          { text: 'It is a document in which one person authorizes another to act on their behalf' },
          { text: 'There are broad powers, powers limited to one matter, and powers that remain in effect if the person can no longer make decisions for themselves' },
          { text: 'Which one you need and which powers make sense to give is your decision, or something to discuss with a Nevada attorney' },
          { text: 'The person signing must understand what they are signing' },
        ],
      },
      {
        id: 'antes-firmar', nav: 'Before you sign', title: 'Before you sign',
        items: [
          { text: 'Who you name and which powers you give them is your decision: we do not weigh in' },
          { text: 'Ask your bank or the institution whether they accept the power and whether they require their own form' },
          { text: "A Notary Public cannot notarize a signature on a document in which they are named themselves, or a relative's" },
          { text: 'If the power will be used outside the United States, ask there what they require and whether an apostille is needed' },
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
          { text: 'We do not tell you what type of power to give, which powers to include or whom to name.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your ID and your details', body: 'No appointment needed: we see you first come, first served. Bring your ID and the details of the person you will authorize.' },
      { title: 'We fill out the form with you', body: 'With the details you decide, we help you fill out the form. If you already have one, we go over it to make sure it is complete and unsigned.' },
      { title: 'You review everything before signing', body: 'You read the document calmly and ask about anything you do not understand. You decide whether to sign.' },
      { title: 'You sign before a notary public', body: "We confirm your identity, you sign in front of us and your signature is notarized with the Notary Public's seal." },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Letter of attorney (carta poder)', body: 'For a one-time errand, inside or outside the U.S.', href: '/en/notary-public/letter-of-attorney', image: { src: imgDocumentos, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored binder' } },
      { title: 'Letter of attorney apostille', body: 'If you will use it in another country that is party to the Hague Apostille Convention.', href: '/en/notary-public/apostille-letter-of-attorney', image: { src: imgApostillas, alt: 'Official document with a gold seal and wine-colored ribbons on a desk, with a globe in the background' } },
      { title: 'Wills', body: 'Signing of a will that is already drafted.', href: '/en/notary-public/wills', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'What is the difference between a power of attorney and a carta poder?', a: 'A power of attorney is the formal document for someone to act for you in the United States, for example with your bank or a property. A carta poder (letter of attorney) is used more for a one-time errand, often in Mexico or another country. If you do not know which one you are being asked for, ask the institution before signing.' },
      { q: 'What type of power is right for me?', a: 'We cannot tell you that: we are not attorneys and do not give advice. Which powers you give and to whom is your decision. If you have doubts about what is right for you, consult a Nevada attorney.' },
      { q: 'Will my bank accept it?', a: 'We cannot promise that. Each bank or institution decides which document it accepts, and some require their own form. Ask first what they require and, if they give you a form, bring it unsigned.' },
      { q: 'Who has to come to the office?', a: 'The person signing the power must come in person, with a valid photo ID. Usually the person you authorize does not need to come, unless the institution asks for something else. We do not sign for another person.' },
      { q: 'Do I have to bring the document already written?', a: 'If your bank or an attorney gave it to you, bring it unsigned. If you do not have one, we help you fill out a form with the details you decide. If you need a document drafted for your specific case, you need to see a Nevada attorney.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
