import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/notary-public/datamultiservices-notary-public-testamentos-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgApostillas from '../../assets/images/megamenu/datamultiservices-notary-apostillas.webp';

const es: ServicePageContent = {
  title: "Testamento en Las Vegas | Notary Public",
  description:
    "Firma tu testamento ya redactado ante notary public en Las Vegas, con atención en español. No redactamos testamentos ni damos asesoría legal.",
  breadcrumbLabel: "Firma de Testamento ante Notary Public en Las Vegas",
  service: { name: 'Firma de testamento ante notary public', serviceType: 'Notary Public will signing' },
  hero: {
    eyebrow: "Testamentos",
    heading: "Firma de Testamento ante Notary Public",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos de una pareja mayor juntas sobre un documento en la sala de su casa' },
    paragraphs: [
      'Un testamento dice quién recibe tus bienes cuando ya no estés. Redactarlo es trabajo de un abogado de Nevada. Aquí no lo redactamos: si ya tienes tu testamento redactado, te atendemos para la firma ante notary public. Preferimos que lo sepas desde el inicio, para que no pierdas el viaje.',
      'Un Notary Public de Nevada confirma tu identidad y certifica tu firma. No decide qué dice tu testamento, no te dice a quién dejar qué y no verifica que sea válido. Esa parte es de tu abogado. Si ya lo tienes, ven con tu documento sin firmar y tu ID, sin cita.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para la firma de tu",
    headingAccent: "testamento",
    intro: 'Si tu testamento ya está redactado, la firma ante notary public se hace en una visita. Lo demás lo ve tu abogado.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Te atendemos en español', body: 'Te explicamos cómo es la firma ante notary public antes de empezar.' },
      { icon: 'idcard', title: 'Identidad confirmada', body: 'El Notary Public revisa tu ID vigente con foto y comprueba que firmas por voluntad propia.' },
      { icon: 'support', title: 'Te decimos qué hacemos y qué no', body: 'Hacemos la firma ante notary public. No redactamos testamentos ni damos asesoría legal.' },
      { icon: 'clock', title: 'Sin cita, por orden de llegada', body: 'Llega con tu testamento sin firmar y te atendemos en la misma visita.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu documento y tu identificación. Si tienes dudas antes de venir, llámanos.' },
      { icon: 'pin', title: 'Fácil de ubicar', body: 'Usa "Cómo llegar" para ver la ruta desde donde estés.' },
    ],
  },
  includes: {
    eyebrow: "Antes de venir",
    heading: "Todo lo que incluye",
    headingAccent: "este servicio",
    groups: [
      {
        id: 'incluye', nav: 'Qué hacemos y qué no', title: 'Qué hacemos y qué no hacemos con tu testamento',
        items: [
          { text: 'Sí: firma ante notary public de un testamento que ya está redactado' },
          { text: 'Sí: verificación de tu identidad con una ID vigente con foto' },
          { text: 'Sí: certificación de tu firma por el Notary Public' },
          { text: 'No: redactar tu testamento. Eso lo hace un abogado de Nevada' },
          { text: 'No: decirte a quién dejar qué ni cuál es la mejor forma de repartir tus bienes' },
          { text: 'No: asegurar que tu testamento sea válido ni que evite trámites de sucesión' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Tu testamento ya redactado, completo y sin firmar' },
          { text: 'Tu ID vigente con foto (licencia, pasaporte o identificación consular)' },
          { text: 'Las instrucciones de tu abogado sobre la firma, si te las dio: por ejemplo, si piden testigos' },
          { text: 'Los testigos que pida tu abogado o el estado, en persona y con su ID' },
          { text: 'No firmes el testamento antes de venir: la firma se hace delante del Notary Public' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que ya tienen su testamento redactado y quieren firmarlo ante notary public' },
          { text: 'Quienes pueden firmar en persona, con ID vigente con foto y entendiendo lo que firman' },
          { text: 'Quienes buscan a alguien independiente: un Notary Public no puede firmar si está nombrado en el documento o es pariente de quien firma' },
        ],
      },
      {
        id: 'redactado', nav: 'Dónde conseguir tu testamento', title: 'Si todavía no tienes tu testamento redactado',
        items: [
          { text: 'Redactar un testamento es trabajo de un abogado de Nevada' },
          { text: 'Si no tienes abogado, te pasamos el contacto de un abogado de confianza' },
          { text: 'Un abogado te puede explicar qué incluir, a quién dejar qué y qué otras opciones existen, como un living trust' },
          { text: 'Cuando tu abogado te entregue el testamento, ven y firmas ante notary public' },
          { text: 'Lo que pida el estado para la firma, como testigos, lo confirma tu abogado' },
          { text: 'Trámites de sucesión y planificación de bienes también son de un abogado' },
        ],
      },
      {
        id: 'firma', nav: 'Cómo es la firma', title: 'Cómo es la firma ante notary public',
        items: [
          { text: 'Llegas con tu ID y tu testamento sin firmar' },
          { text: 'El Notary Public confirma quién eres y que firmas por voluntad propia' },
          { text: 'Firmas delante del Notary Public, con los testigos presentes si tu documento los pide' },
          { text: 'El Notary Public certifica tu firma con su sello' },
          { text: 'No podemos firmar por otra persona ni un testamento que ya venga firmado' },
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
          { text: 'No redactamos testamentos ni trusts.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu testamento y tu ID', body: 'Te atendemos sin cita, por orden de llegada. Trae el testamento ya redactado y sin firmar, y tu ID vigente con foto.' },
      { title: 'Revisamos que esté completo', body: 'Vemos que el documento tenga todas las páginas y que no esté firmado. Si falta algo, te decimos qué.' },
      { title: 'Confirmamos tu identidad', body: 'El Notary Public revisa tu ID y comprueba que firmas por voluntad propia.' },
      { title: 'Firmas ante notary public', body: 'Firmas delante del Notary Public, con los testigos si tu documento los pide, y el Notary Public certifica tu firma.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Power of Attorney', body: 'Si quieres que otra persona pueda actuar por ti en Estados Unidos, firma un poder ante notary public.', href: '/notary-public/power-of-attorney', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
      { title: 'Quit Claim Deed', body: 'Si quieres pasar una propiedad a otra persona, la escritura se firma ante notary public.', href: '/notary-public/quit-claim-deed', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
      { title: 'Affidavit o declaración jurada', body: 'Si te pidieron una declaración jurada, se firma ante notary public con juramento.', href: '/notary-public/affidavit', image: { src: imgApostillas, alt: 'Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Pueden redactar mi testamento?', a: 'No. Redactar un testamento es trabajo de un abogado de Nevada. Nosotros hacemos la firma ante notary public de un testamento que ya está redactado. Si no tienes abogado, te pasamos el contacto de uno de confianza.' },
      { q: '¿Qué hace un Notary Public aquí?', a: 'En tu país de origen, quien autentica documentos suele ser un abogado. Aquí no: un Notary Public de Nevada confirma tu identidad y certifica tu firma. No redacta documentos legales ni da asesoría.' },
      { q: '¿Necesito testigos para firmar?', a: 'Eso depende de lo que pida el estado y de lo que te indique tu abogado, y puede cambiar. Pregúntale a quien redactó tu testamento qué necesitas, y si te pide testigos, tráelos en persona y con su ID.' },
      { q: '¿Mi testamento será válido si lo firmo aquí?', a: 'No lo podemos asegurar. El Notary Public certifica tu firma, pero no verifica el contenido ni decide si el testamento es válido o qué efecto tendrá. Eso es una pregunta para tu abogado.' },
      { q: '¿Necesito cita?', a: 'No. Te atendemos por orden de llegada. Trae tu testamento sin firmar y tu ID vigente con foto.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Will Signing in Las Vegas | Notary Public",
  description:
    "Sign your already-drafted will before a Notary Public in Las Vegas, in English or Spanish. We do not draft wills or give legal advice.",
  breadcrumbLabel: "Will Signing Before a Notary Public in Las Vegas",
  service: { name: 'Will signing before a Notary Public', serviceType: 'Notary Public will signing' },
  hero: {
    eyebrow: "Wills",
    heading: "Will Signing Before a Notary Public",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'An elderly couple holding hands over a document in their living room' },
    paragraphs: [
      "A will says who receives your property when you are gone. Drafting it is the work of a Nevada attorney. We do not draft it here: if you already have your will drafted, we help you with signing before a Notary Public. We prefer that you know this from the start, so you don't make the trip for nothing.",
      "A Nevada Notary Public confirms your identity and notarizes your signature. They do not decide what your will says, do not tell you who to leave what to and do not verify that it is valid. That part is for your attorney. If you already have it, come with your unsigned document and your ID, no appointment needed.",
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for signing your",
    headingAccent: "will",
    intro: 'If your will is already drafted, signing before a Notary Public happens in one visit. Everything else is for your attorney.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'In English or Spanish', body: 'We explain how signing before a Notary Public works before we begin.' },
      { icon: 'idcard', title: 'Identity confirmed', body: 'The Notary Public checks your valid photo ID and confirms you are signing willingly.' },
      { icon: 'support', title: 'We tell you what we do and what we do not', body: 'We handle the signing before a Notary Public. We do not draft wills or give legal advice.' },
      { icon: 'clock', title: 'No appointment, first come, first served', body: 'Arrive with your unsigned will and we help you in the same visit.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come to the office with your document and your ID. If you have questions before you come, call us.' },
      { icon: 'pin', title: 'Easy to find', body: 'Use "Get directions" to see the route from wherever you are.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "in this service",
    groups: [
      {
        id: 'incluye', nav: 'What we do and what we do not', title: 'What we do and what we do not do with your will',
        items: [
          { text: 'Yes: signing before a Notary Public of a will that is already drafted' },
          { text: 'Yes: verifying your identity with a valid photo ID' },
          { text: 'Yes: notarization of your signature by the Notary Public' },
          { text: 'No: drafting your will. A Nevada attorney does that' },
          { text: 'No: telling you who to leave what to or the best way to divide your property' },
          { text: 'No: making sure your will is valid or that it avoids probate' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something on this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Your will, already drafted, complete and unsigned' },
          { text: 'Your valid photo ID (driver license, passport or consular ID)' },
          { text: "Your attorney's instructions about signing, if they gave you any: for example, if they require witnesses" },
          { text: 'The witnesses your attorney or the state requires, in person and with their ID' },
          { text: 'Do not sign your will before you come: signing happens in front of the Notary Public' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who already have their will drafted and want to sign it before a Notary Public' },
          { text: 'People who can sign in person, with a valid photo ID and who understand what they are signing' },
          { text: 'People looking for an impartial signer: a Notary Public cannot sign if they are named in the document or are related to the person signing' },
        ],
      },
      {
        id: 'redactado', nav: 'Where to get your will', title: 'If you do not have your will drafted yet',
        items: [
          { text: 'Drafting a will is the work of a Nevada attorney' },
          { text: 'If you do not have an attorney, we can give you the contact of one we trust' },
          { text: 'An attorney can explain what to include, who to leave what to and what other options exist, such as a living trust' },
          { text: 'When your attorney gives you the will, come in and sign before a Notary Public' },
          { text: 'What the state requires for signing, such as witnesses, is confirmed by your attorney' },
          { text: 'Probate and estate planning are also for an attorney' },
        ],
      },
      {
        id: 'firma', nav: 'How signing works', title: 'How signing before a Notary Public works',
        items: [
          { text: 'You arrive with your ID and your unsigned will' },
          { text: 'The Notary Public confirms who you are and that you are signing willingly' },
          { text: 'You sign in front of the Notary Public, with witnesses present if your document requires them' },
          { text: 'The Notary Public notarizes your signature with their seal' },
          { text: 'We cannot sign for another person or accept a will that is already signed' },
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
          { text: 'We do not draft wills or trusts.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your will and your ID', body: 'Walk-ins welcome, no appointment needed, first come, first served. Bring the will already drafted and unsigned, and your valid photo ID.' },
      { title: 'We check that it is complete', body: 'We check that the document has all its pages and is not signed. If something is missing, we tell you what.' },
      { title: 'We confirm your identity', body: 'The Notary Public checks your ID and confirms you are signing willingly.' },
      { title: 'You sign before a Notary Public', body: 'You sign in front of the Notary Public, with witnesses if your document requires them, and the Notary Public notarizes your signature.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Power of Attorney', body: 'If you want another person to be able to act for you in the United States, sign a power of attorney before a Notary Public.', href: '/en/notary-public/power-of-attorney', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
      { title: 'Quitclaim Deed', body: 'If you want to transfer a property to another person, the deed is signed before a Notary Public.', href: '/en/notary-public/quit-claim-deed', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
      { title: 'Affidavit or sworn statement', body: 'If you were asked for a sworn statement, it is signed before a Notary Public under oath.', href: '/en/notary-public/affidavit', image: { src: imgApostillas, alt: 'Official document with a gold seal and wine-colored ribbons on a desk, with a globe in the background' } },
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    items: [
      { q: 'Can you draft my will?', a: 'No. Drafting a will is the work of a Nevada attorney. We handle the signing before a Notary Public of a will that is already drafted. If you do not have an attorney, we can give you the contact of one we trust.' },
      { q: 'What does a Notary Public do here?', a: 'In many countries, documents are authenticated by an attorney. Here that is not the case: a Nevada Notary Public confirms your identity and notarizes your signature. They do not draft legal documents or give advice.' },
      { q: 'Do I need witnesses to sign?', a: 'That depends on what the state requires and on what your attorney tells you, and it can change. Ask whoever drafted your will what you need, and if they ask for witnesses, bring them in person and with their ID.' },
      { q: 'Will my will be valid if I sign it here?', a: 'We cannot assure that. The Notary Public notarizes your signature, but does not verify the content or decide whether the will is valid or what effect it will have. That is a question for your attorney.' },
      { q: 'Do I need an appointment?', a: 'No. We help you first come, first served. Bring your unsigned will and your valid photo ID.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
