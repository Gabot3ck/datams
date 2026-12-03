import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgContacta from '../../assets/images/cta/contacta-datamultiservices.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: "Quit Claim Deed en Español | Las Vegas",
  description:
    "Firma tu quit claim deed ante notary public en Las Vegas, con atención en español. No somos abogados: no redactamos la escritura ni damos asesoría legal.",
  breadcrumbLabel: "Quit Claim Deed en Español en Las Vegas",
  service: { name: 'Quit claim deed con firma ante notary public', serviceType: 'Notary Public quit claim deed signing' },
  hero: {
    eyebrow: "Quit claim deed",
    heading: "Quit Claim Deed en Español",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' },
    paragraphs: [
      'Un quit claim deed es una escritura con la que pasas tu parte de una propiedad a otra persona, sin garantías. Se usa, por ejemplo, entre familiares. Aquí te atendemos para la firma ante notary public: un Notary Public de Nevada confirma tu identidad y certifica tu firma en la escritura.',
      'La escritura ya debe estar preparada por un abogado o por una compañía de títulos. Nosotros no la redactamos ni la registramos. Antes de firmar, cambiar el nombre en un título puede tener consecuencias que solo un abogado puede explicarte. Tú decides si firmas.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "quit claim deed",
    intro: 'Si tu escritura ya está preparada, la firma ante notary public se hace en una visita. Lo demás lo decides con tu abogado.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Te atendemos en español', body: 'Te explicamos cómo es la firma ante notary public antes de empezar.' },
      { icon: 'idcard', title: 'Identidad confirmada', body: 'El Notary Public revisa tu ID vigente con foto y comprueba que firmas por voluntad propia.' },
      { icon: 'support', title: 'Te decimos qué hacemos y qué no', body: 'Hacemos la firma ante notary public. No redactamos la escritura ni damos asesoría legal.' },
      { icon: 'clock', title: 'Sin cita, por orden de llegada', body: 'Llega con tu escritura sin firmar y te atendemos en la misma visita.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu escritura y tu identificación. Si tienes dudas antes de venir, llámanos.' },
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
          { text: 'Firma de tu quit claim deed ya preparado, ante notary public' },
          { text: 'Verificación de tu identidad con una ID vigente con foto' },
          { text: 'Revisión de que la escritura esté completa y sin firmar antes de empezar' },
          { text: 'Certificación de tu firma por el Notary Public' },
          { text: 'Te explicamos cómo es la firma antes de empezar y qué traer' },
          { text: 'Trámites de título de traila o mobile home', href: '/notary-public/titulos-casas-moviles', description: 'Si lo que quieres traspasar es una traila o mobile home, es otro trámite.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'La escritura (quit claim deed) ya preparada, completa y sin firmar' },
          { text: 'Tu ID vigente con foto (licencia, pasaporte o identificación consular)' },
          { text: 'Todas las personas que deben firmar, presentes en persona y con su ID' },
          { text: 'Los datos de la propiedad que aparecen en la escritura, a la mano' },
          { text: 'No firmes la escritura antes de venir: la firma se hace delante del Notary Public' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Familiares que ya tienen su escritura preparada y quieren firmarla ante notary public' },
          { text: 'Personas que quieren agregar, quitar o cambiar un nombre en una propiedad, con la escritura hecha por su abogado o compañía de títulos' },
          { text: 'Quienes pueden firmar en persona, con ID vigente con foto y entendiendo lo que firman' },
          { text: 'Quienes no son parte de la escritura: un Notary Public no puede firmar si está nombrado en ella o es pariente de quien firma' },
        ],
      },
      {
        id: 'que-es', nav: 'Qué es', title: 'Qué es un quit claim deed',
        items: [
          { text: 'Es una escritura con la que una persona pasa su parte de una propiedad a otra, sin garantías' },
          { text: 'Se usa mucho entre familiares: pasar una casa a un hijo, agregar a un esposo, quitar a alguien' },
          { text: 'Aquí te atendemos con tu escritura ya preparada: no la redactamos' },
          { text: 'Quien la prepara suele ser un abogado o una compañía de títulos' },
          { text: 'Si compras una casa o un terreno, eso es otro trámite y no es esta página' },
        ],
      },
      {
        id: 'despues', nav: 'Después de firmar', title: 'Antes y después de firmar',
        items: [
          { text: 'Después de firmar, la escritura se registra en el Clark County Recorder. Nosotros no la registramos' },
          { text: 'Cambiar un título puede tener consecuencias con la hipoteca, los impuestos y la herencia, y solo un abogado puede explicártelas' },
          { text: 'Consulta con un abogado de Nevada antes de firmar si tienes dudas sobre qué conviene' },
          { text: 'Este aviso es informativo: no es asesoría legal y no te decimos si te conviene hacerlo' },
          { text: 'Quién firma y qué dice la escritura lo decides tú, con tu abogado' },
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
          { text: 'No redactamos ni registramos la escritura.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu escritura y tu ID', body: 'Te atendemos sin cita, por orden de llegada. Trae la escritura ya preparada y sin firmar, y tu ID vigente con foto.' },
      { title: 'Revisamos que esté completa', body: 'Vemos que la escritura tenga todas las páginas y que no esté firmada. Si falta algo, te decimos qué.' },
      { title: 'Confirmamos tu identidad', body: 'El Notary Public revisa tu ID y comprueba que firmas por voluntad propia.' },
      { title: 'Firmas ante notary public', body: 'Firmas delante del Notary Public y él certifica tu firma. El registro de la escritura lo haces después, aparte.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Firma de testamento', body: 'Si ya tienes un testamento redactado, se firma ante notary public.', href: '/notary-public/testamentos', image: { src: imgContacta, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" } },
      { title: 'Trámites de título de traila', body: 'Si lo que quieres traspasar es una traila o mobile home, es otro trámite.', href: '/notary-public/titulos-casas-moviles', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
      { title: 'Power of Attorney', body: 'Si quieres que otra persona pueda actuar por ti en Estados Unidos, firma un poder ante notary public.', href: '/notary-public/power-of-attorney', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Pueden preparar mi quit claim deed?', a: 'No. Preparar una escritura es trabajo de un abogado o de una compañía de títulos. Nosotros hacemos la firma ante notary public de una escritura que ya está preparada.' },
      { q: '¿Ustedes la registran?', a: 'No. Después de firmar, la escritura se registra en el Clark County Recorder. Pregúntale a quien la preparó cómo y cuándo hacerlo.' },
      { q: '¿Me conviene pasar mi casa a nombre de un familiar con este documento?', a: 'No podemos decirte eso. Cambiar un título puede tener consecuencias con la hipoteca, los impuestos y la herencia, y solo un abogado de Nevada puede explicártelas. Nosotros hacemos la firma si tú decides firmar.' },
      { q: '¿Tienen que venir todos los que firman?', a: 'Sí. Todos los que firman deben estar presentes, cada uno con su ID vigente con foto. No firmamos por otra persona ni una escritura que ya venga firmada.' },
      { q: '¿Necesito cita?', a: 'No. Te atendemos por orden de llegada. Trae tu escritura sin firmar y tu ID vigente con foto.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Quitclaim Deed Signing | Las Vegas Notary Public",
  description:
    "Sign your quitclaim deed before a Notary Public in Las Vegas, in English or Spanish. We are not attorneys: we do not draft the deed or give legal advice.",
  breadcrumbLabel: "Quitclaim Deed Signing in Las Vegas",
  service: { name: 'Quitclaim deed signing before a Notary Public', serviceType: 'Notary Public quitclaim deed signing' },
  hero: {
    eyebrow: "Quitclaim deed",
    heading: "Quitclaim Deed Signing",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored folder' },
    paragraphs: [
      'A quitclaim deed is a deed you use to transfer your share of a property to another person, without warranties. It is used, for example, between relatives. We help you here with signing before a Notary Public: a Nevada Notary Public confirms your identity and notarizes your signature on the deed.',
      'The deed must already be prepared by an attorney or a title company. We do not draft or record it. Before you sign, changing a name on a title can have consequences that only an attorney can explain to you. You decide whether you sign.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "quitclaim deed",
    intro: 'If your deed is already prepared, signing before a Notary Public happens in one visit. Everything else you decide with your attorney.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'In English or Spanish', body: 'We explain how signing before a Notary Public works before we begin.' },
      { icon: 'idcard', title: 'Identity confirmed', body: 'The Notary Public checks your valid photo ID and confirms you are signing willingly.' },
      { icon: 'support', title: 'We tell you what we do and what we do not', body: 'We handle the signing before a Notary Public. We do not draft the deed or give legal advice.' },
      { icon: 'clock', title: 'No appointment, first come, first served', body: 'Arrive with your unsigned deed and we help you in the same visit.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come to the office with your deed and your ID. If you have questions before you come, call us.' },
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
          { text: 'Signing of your already prepared quitclaim deed before a Notary Public' },
          { text: 'Verification of your identity with a valid photo ID' },
          { text: 'A check that the deed is complete and unsigned before we begin' },
          { text: 'Notarization of your signature by the Notary Public' },
          { text: 'We explain how signing works before we begin and what to bring' },
          { text: 'Mobile home title procedures', href: '/en/notary-public/mobile-home-titles', description: 'If what you want to transfer is a mobile home, that is a different process.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something on this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'The deed (quitclaim deed) already prepared, complete and unsigned' },
          { text: 'Your valid photo ID (driver license, passport or consular ID)' },
          { text: 'Everyone who must sign, present in person and with their ID' },
          { text: 'The property details that appear on the deed, at hand' },
          { text: 'Do not sign the deed before you come: signing happens in front of the Notary Public' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'Relatives who already have their deed prepared and want to sign it before a Notary Public' },
          { text: 'People who want to add, remove or change a name on a property, with the deed prepared by their attorney or title company' },
          { text: 'People who can sign in person, with a valid photo ID and who understand what they are signing' },
          { text: 'People who are not a party to the deed: a Notary Public cannot sign if they are named in it or are related to the person signing' },
        ],
      },
      {
        id: 'que-es', nav: 'What it is', title: 'What a quitclaim deed is',
        items: [
          { text: 'It is a deed with which one person transfers their share of a property to another, without warranties' },
          { text: 'It is often used between relatives: passing a house to a child, adding a spouse, removing someone' },
          { text: 'Here we help you with your deed already prepared: we do not draft it' },
          { text: 'The person who prepares it is usually an attorney or a title company' },
          { text: 'If you are buying a house or a lot, that is a different process and not this page' },
        ],
      },
      {
        id: 'despues', nav: 'After signing', title: 'Before and after signing',
        items: [
          { text: 'After signing, the deed is recorded with the Clark County Recorder. We do not record it' },
          { text: 'Changing a title can have consequences for the mortgage, taxes and inheritance, and only an attorney can explain them to you' },
          { text: 'Consult a Nevada attorney before signing if you have questions about what makes sense' },
          { text: 'This notice is informational: it is not legal advice and we do not tell you whether you should do it' },
          { text: 'Who signs and what the deed says is for you to decide, with your attorney' },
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
          { text: 'We do not draft or record the deed.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your deed and your ID', body: 'Walk-ins welcome, no appointment needed, first come, first served. Bring the deed already prepared and unsigned, and your valid photo ID.' },
      { title: 'We check that it is complete', body: 'We check that the deed has all its pages and is not signed. If something is missing, we tell you what.' },
      { title: 'We confirm your identity', body: 'The Notary Public checks your ID and confirms you are signing willingly.' },
      { title: 'You sign before a Notary Public', body: 'You sign in front of the Notary Public, who notarizes your signature. Recording the deed is something you do afterward, separately.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Will signing', body: 'If you already have a will drafted, it is signed before a Notary Public.', href: '/en/notary-public/wills', image: { src: imgContacta, alt: "Data's & Multiservices advisor in a gray suit seated at his desk in the office" } },
      { title: 'Mobile home title procedures', body: 'If what you want to transfer is a mobile home, that is a different process.', href: '/en/notary-public/mobile-home-titles', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
      { title: 'Power of Attorney', body: 'If you want another person to be able to act for you in the United States, sign a power of attorney before a Notary Public.', href: '/en/notary-public/power-of-attorney', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'Can you prepare my quitclaim deed?', a: 'No. Preparing a deed is the work of an attorney or a title company. We handle the signing before a Notary Public of a deed that is already prepared.' },
      { q: 'Do you record it?', a: 'No. After signing, the deed is recorded with the Clark County Recorder. Ask whoever prepared it how and when to do it.' },
      { q: 'Is it a good idea to put my house in a relative\'s name with this document?', a: 'We cannot tell you that. Changing a title can have consequences for the mortgage, taxes and inheritance, and only a Nevada attorney can explain them to you. We handle the signing if you decide to sign.' },
      { q: 'Do all the people who sign have to come?', a: 'Yes. Everyone who signs must be present, each with a valid photo ID. We do not sign for another person or accept a deed that is already signed.' },
      { q: 'Do I need an appointment?', a: 'No. We help you first come, first served. Bring your unsigned deed and your valid photo ID.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
