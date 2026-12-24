import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/notary-public/datamultiservices-notary-public-permiso-salida-menores-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import imgApostillas from '../../assets/images/megamenu/datamultiservices-notary-apostillas.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: "Permiso de Salida para Menores | Las Vegas",
  description:
    "Permiso para que tu hijo viaje sin ti: firma ante notary public en Las Vegas, en español. Te decimos qué suelen pedir aerolíneas y consulados.",
  breadcrumbLabel: "Permiso de Salida para Menores en Las Vegas",
  service: { name: 'Permiso de salida para menores', serviceType: 'Minor travel permission Notary Public signing' },
  hero: {
    eyebrow: "Permiso de salida",
    heading: "Permiso de Salida para Menores",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Abuela y niña de la mano con una maleta pequeña en un aeropuerto' },
    paragraphs: [
      'Si tu hijo va a viajar con uno solo de sus padres, con otra persona o solo, aerolíneas y consulados pueden pedir una autorización firmada por quien lo autoriza. Te ayudamos a llenar el formato con tus datos y firmas ante notary public, en español.',
      'Los requisitos cambian según el país, la aerolínea y quién acompaña al menor. Antes de viajar, pregunta a la aerolínea y al consulado qué piden. Aquí te decimos qué suelen pedir, para que llegues preparado.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "permiso de salida",
    intro: 'Que un viaje con tu hijo se complique por un papel es lo último que quieres. Prepara el permiso con tiempo y revisa qué piden antes de viajar.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada parte del permiso y cómo es la firma, sin tecnicismos.' },
      { icon: 'support', title: 'Te damos el formato y lo llenamos contigo', body: 'Usamos nuestro formato, con los datos que tú decides: quién viaja, con quién, adónde y cuándo.' },
      { icon: 'idcard', title: 'Revisamos tu identificación', body: 'Quien autoriza viene con una ID vigente con foto para confirmar su identidad.' },
      { icon: 'price', title: 'Precio claro antes de firmar', body: 'Te decimos cuánto cuesta antes de empezar.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si el viaje está cerca, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu identificación y los datos del viaje.' },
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
          { text: 'Explicación de qué es el permiso y cuándo suelen pedirlo' },
          { text: 'Te entregamos nuestro formato y te ayudamos a llenarlo con los datos del menor, de la persona que lo acompaña y del viaje' },
          { text: 'Revisión de que el permiso esté completo y sin firmar antes de la firma' },
          { text: 'Confirmación de la identidad de quien autoriza y firma ante notary public' },
          { text: 'Apostilla de permiso de viaje para menores', href: '/notary-public/apostilla-permiso-viaje-menores', description: 'Si el consulado, la aerolínea o la autoridad te piden el permiso apostillado, te ayudamos a tramitarla.' },
          { text: 'Carta poder', href: '/notary-public/carta-poder', description: 'Si lo que necesitas es autorizar a alguien para otro trámite, mira esta página.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Qué necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Una identificación vigente con foto de cada padre o madre que firma' },
          { text: 'Nombre completo y fecha de nacimiento del menor' },
          { text: 'Datos del pasaporte del menor, si ya lo tiene' },
          { text: 'Nombre completo de la persona con quien viaja el menor, o indicar que viaja solo' },
          { text: 'Datos del viaje: destino, fechas y aerolínea, si los tienes' },
          { text: 'Lo que te pidió la aerolínea o el consulado, por escrito, si te dieron un formato' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Padres, madres o personas que autorizan el viaje de un menor' },
          { text: 'Quienes quieren que su hijo viaje con un familiar u otra persona de confianza' },
          { text: 'Quienes entienden lo que firman y lo firman por voluntad propia' },
          { text: 'Pedimos la firma de ambos padres: cada uno viene en persona con su ID, y no firmamos por otra persona' },
          { text: 'El menor no tiene que venir a la oficina, y no necesitas traer fotos suyas' },
        ],
      },
      {
        id: 'que-piden', nav: 'Qué suelen pedir', title: 'Qué suelen pedir aerolíneas y consulados',
        intro: 'Esto cambia según el país, la aerolínea y quién acompaña al menor. Son ejemplos, no reglas:',
        items: [
          { text: 'Cuando viaja con uno solo de sus padres, depende del país y de la aerolínea: algunos lo piden y otros no. Pregunta antes' },
          { text: 'Cuando viaja con otra persona o solo, es común que pidan una autorización firmada por quienes lo autorizan, ante notary public' },
          { text: 'A veces piden además apostilla o traducción, según el país' },
          { text: 'Algunos países tienen su propio formato de salida de menores: pregunta en el consulado si te sirve en lugar de este permiso' },
        ],
      },
      {
        id: 'antes-viajar', nav: 'Antes de viajar', title: 'Antes de viajar',
        items: [
          { text: 'Pregunta a la aerolínea y al consulado del país de destino qué piden, y por escrito si puedes' },
          { text: 'Lleva el permiso original, no una foto ni una copia, salvo que te digan otra cosa' },
          { text: 'Si te piden apostilla, mira la página de apostilla de permiso de viaje' },
          { text: 'Pasaporte y visa del menor se tramitan en otras oficinas: no los hacemos aquí' },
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
          { text: 'No decidimos quién puede autorizar el viaje de un menor.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu ID y los datos del viaje', body: 'Sin cita: te atendemos por orden de llegada. Trae tu identificación y los datos del menor y de quien lo acompaña.' },
      { title: 'Llenamos el permiso contigo', body: 'Con los datos que tú decides, te ayudamos a llenar el formato. Si la aerolínea te dio uno, lo revisamos sin firmar.' },
      { title: 'Revisas todo antes de firmar', body: 'Lees el permiso con calma y preguntas lo que no entiendas. Tú decides si firmas.' },
      { title: 'Firmas ante notary public', body: 'Confirmamos tu identidad, firmas frente a nosotros y tu firma queda con el sello del Notary Public.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Apostilla de permiso de viaje para menores', body: 'Si te piden el permiso apostillado, te ayudamos a tramitarla.', href: '/notary-public/apostilla-permiso-viaje-menores', image: { src: imgApostillas, alt: 'Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo' } },
      { title: 'Carta poder', body: 'Para autorizar a alguien a hacer otro trámite por ti.', href: '/notary-public/carta-poder', image: { src: imgDocumentos, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' } },
      { title: 'Apostilla de acta de nacimiento', body: 'Si también necesitas el acta de nacimiento de Nevada apostillada.', href: '/notary-public/apostillas-actas', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Necesito un permiso para viajar con mi hijo?', a: 'Depende del país, de la aerolínea y de quién viaje con el menor. Cuando viaja con uno solo de sus padres, depende del país y de la aerolínea: algunos lo piden y otros no. Pregunta antes. Si viaja con otra persona o solo, es común que pidan una autorización firmada. Verifícalo con la aerolínea y el consulado antes de viajar.' },
      { q: '¿Quién tiene que firmar el permiso?', a: 'Pedimos la firma de ambos padres, y cada uno viene a la oficina con su identificación vigente con foto. Si uno de los dos no puede venir, llámanos antes. El menor no tiene que venir. Quién debe autorizar según tu caso no lo decidimos nosotros: pregúntalo en el consulado o consulta a un abogado de Nevada.' },
      { q: '¿El permiso necesita apostilla?', a: 'No siempre. Depende del país, del consulado o de la aerolínea. Pregunta antes de pagar ese trámite. Si te la piden, te ayudamos a tramitarla en la página de apostilla de permiso de viaje.' },
      { q: '¿Lo van a aceptar en el aeropuerto?', a: 'No lo podemos prometer. La aerolínea y las autoridades del país deciden qué aceptan. Por eso conviene preguntarles qué piden y llevar el permiso original.' },
      { q: '¿Qué traigo para hacer el permiso?', a: 'Tu identificación, los datos del menor (nombre completo, fecha de nacimiento y pasaporte si ya lo tiene), los de la persona con quien viaja y los del viaje. No necesitas traer fotos del menor.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Minor Travel Consent Letter | Las Vegas",
  description:
    "Consent for your child to travel without you: sign before a notary public in Las Vegas, in English or Spanish. We explain what airlines often ask.",
  breadcrumbLabel: "Minor Travel Consent in Las Vegas",
  service: { name: 'Minor travel consent', serviceType: 'Minor travel permission Notary Public signing' },
  hero: {
    eyebrow: "Travel consent",
    heading: "Minor Travel Consent",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Grandmother and girl holding hands with a small suitcase in an airport' },
    paragraphs: [
      'If your child will travel with only one parent, with another person or alone, airlines and consulates may ask for an authorization signed by the person granting it. We help you fill out the form with your details and you sign before a notary public, in English or Spanish.',
      'Requirements vary by country, airline and who accompanies the minor. Before you travel, ask the airline and the consulate what they require. Here we tell you what they often ask for, so you arrive prepared.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "travel consent",
    intro: 'The last thing you want is for a trip with your child to get complicated over a piece of paper. Prepare the consent in advance and check what is required before you travel.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain each part of the consent and what the signing is like, without jargon.' },
      { icon: 'support', title: 'We give you the form and fill it out with you', body: 'We use our own form, with the details you decide: who travels, with whom, where to and when.' },
      { icon: 'idcard', title: 'We check your ID', body: 'The person granting consent comes with a valid photo ID so we can confirm their identity.' },
      { icon: 'price', title: 'Clear price before you sign', body: 'We tell you the cost before we start.' },
      { icon: 'clock', title: 'No appointment needed', body: 'We see you first come, first served. If the trip is soon, call us before you come.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come to the office with your ID and the trip details.' },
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
          { text: 'An explanation of what the consent is and when it is usually requested' },
          { text: "We give you our form and help you fill it out with the minor's details, those of the person accompanying them and the trip" },
          { text: 'A check that the consent is complete and unsigned before the signing' },
          { text: 'Confirmation of the identity of the person granting consent, and signing before a notary public' },
          { text: 'Minor travel consent apostille', href: '/en/notary-public/apostille-minor-travel-permit', description: 'If the consulate, the airline or the authority asks for the consent to be apostilled, we help you process it.' },
          { text: 'Letter of attorney (carta poder)', href: '/en/notary-public/letter-of-attorney', description: 'If what you need is to authorize someone for another errand, see this page.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'What you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'A valid photo ID for each parent who signs' },
          { text: "The minor's full name and date of birth" },
          { text: "The minor's passport details, if they already have one" },
          { text: 'The full name of the person the minor is traveling with, or a note that they travel alone' },
          { text: 'Trip details: destination, dates and airline, if you have them' },
          { text: 'What the airline or the consulate asked of you, in writing, if they gave you a form' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requirements', title: 'Who can use this service',
        items: [
          { text: "Parents or people who authorize a minor's trip" },
          { text: 'People who want their child to travel with a relative or another trusted person' },
          { text: 'People who understand what they are signing and sign of their own free will' },
          { text: 'We ask both parents to sign: each one comes in person with their ID, and we do not sign for another person' },
          { text: "The minor does not need to come to the office, and you don't need to bring photos of them" },
        ],
      },
      {
        id: 'que-piden', nav: 'What they often ask for', title: 'What airlines and consulates often ask for',
        intro: 'This varies by country, airline and who accompanies the minor. These are examples, not rules:',
        items: [
          { text: 'When traveling with only one parent, it depends on the country and the airline: some ask for it and others do not. Ask first' },
          { text: 'When traveling with another person or alone, it is common to be asked for an authorization signed by those granting it, before a notary public' },
          { text: 'Sometimes an apostille or a translation is also requested, depending on the country' },
          { text: 'Some countries have their own minor travel form: ask the consulate whether it works in place of this consent' },
        ],
      },
      {
        id: 'antes-viajar', nav: 'Before you travel', title: 'Before you travel',
        items: [
          { text: 'Ask the airline and the consulate of the destination country what they require, in writing if you can' },
          { text: 'Carry the original consent, not a photo or a copy, unless they tell you otherwise' },
          { text: 'If an apostille is requested, see the minor travel consent apostille page' },
          { text: "The minor's passport and visa are handled at other offices: we do not process them here" },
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
          { text: "We do not decide who can authorize a minor's trip." },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your ID and the trip details', body: "No appointment needed: we see you first come, first served. Bring your ID and the details of the minor and of who accompanies them." },
      { title: 'We fill out the consent with you', body: 'With the details you decide, we help you fill out the form. If the airline gave you one, we go over it unsigned.' },
      { title: 'You review everything before signing', body: 'You read the consent calmly and ask about anything you do not understand. You decide whether to sign.' },
      { title: 'You sign before a notary public', body: "We confirm your identity, you sign in front of us and your signature is notarized with the Notary Public's seal." },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Minor travel consent apostille', body: 'If the consent must be apostilled, we help you process it.', href: '/en/notary-public/apostille-minor-travel-permit', image: { src: imgApostillas, alt: 'Official document with a gold seal and wine-colored ribbons on a desk, with a globe in the background' } },
      { title: 'Letter of attorney (carta poder)', body: 'To authorize someone to handle another errand for you.', href: '/en/notary-public/letter-of-attorney', image: { src: imgDocumentos, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored binder' } },
      { title: 'Birth certificate apostille', body: 'If you also need the Nevada birth certificate apostilled.', href: '/en/notary-public/apostille-birth-certificate', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    items: [
      { q: 'Do I need consent to travel with my child?', a: 'It depends on the country, the airline and who travels with the minor. When traveling with only one parent, it depends on the country and the airline: some ask for it and others do not. Ask first. If the minor travels with another person or alone, it is common to be asked for a signed authorization. Verify with the airline and the consulate before you travel.' },
      { q: 'Who has to sign the consent?', a: 'We ask both parents to sign, and each one comes to the office with a valid photo ID. If one of them cannot come, call us first. The minor does not need to come. Who must authorize in your case is not for us to decide: ask the consulate or consult a Nevada attorney.' },
      { q: 'Does the consent need an apostille?', a: 'Not always. It depends on the country, the consulate or the airline. Ask before you pay for that service. If it is requested, we help you process it on the minor travel consent apostille page.' },
      { q: 'Will it be accepted at the airport?', a: 'We cannot promise that. The airline and the authorities of the country decide what they accept. That is why it is best to ask them what they require and carry the original consent.' },
      { q: 'What do I bring to make the consent?', a: "Your ID, the minor's details (full name, date of birth and passport if they already have one), those of the person they are traveling with and the trip details. You don't need to bring photos of the minor." },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
