import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/notary-public/datamultiservices-notary-public-correccion-nombre-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgApostillas from '../../assets/images/megamenu/datamultiservices-notary-apostillas.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: "Corrección de Nombre en Acta | Las Vegas",
  description:
    "Te ayudamos a reunir lo necesario para corregir un error en un acta de nacimiento de Nevada, en español. Las actas de México se corrigen en México.",
  breadcrumbLabel: "Corrección de Nombre en Acta de Nacimiento en Las Vegas",
  service: { name: 'Corrección de nombre en acta de nacimiento de Nevada', serviceType: 'Nevada birth certificate correction document assistance' },
  hero: {
    eyebrow: "Corrección de acta",
    heading: "Corrección de Nombre en Acta de Nacimiento",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Mano marcando con lápiz un renglón de un acta en una biblioteca' },
    paragraphs: [
      '¿Tu acta de nacimiento de Nevada tiene un error en el nombre o en el apellido? Suele requerir un affidavit, según lo que pida la Office of Vital Records, y documentos que prueben el dato correcto. La corrección la decide esa oficina. Te ayudamos a reunir lo necesario y a firmar el affidavit ante notary public.',
      'Una corrección es arreglar un error. Cambiar tu nombre porque tú lo decides es otra cosa: eso lo decide una corte. ¿Tu acta es de México? Se corrige en México, y no lo tramitamos desde Las Vegas.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para corregir tu",
    headingAccent: "acta de nacimiento",
    intro: 'Un error en el acta puede frenar un pasaporte, una escuela o un trámite. Mientras antes lo revises, mejor. Te decimos qué reunir.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Te explicamos en español', body: 'Te decimos qué es una corrección, qué documentos se suelen pedir y cómo es la firma del affidavit.' },
      { icon: 'idcard', title: 'Identidad confirmada', body: 'El Notary Public revisa tu ID vigente con foto, comprueba que firmas por voluntad propia y certifica tu firma.' },
      { icon: 'support', title: 'Te ayudamos a reunir los documentos', body: 'Revisamos contigo qué papeles prueban el dato correcto y cuáles te faltan.' },
      { icon: 'clock', title: 'Sin cita, por orden de llegada', body: 'Ven a la oficina con tus documentos y te atendemos en la misma visita.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu acta y tus documentos. Si tienes dudas antes de venir, llámanos.' },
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
          { text: 'Explicación de qué se puede corregir (ortografía, un dato mal escrito) y qué no' },
          { text: 'Te ayudamos a reunir los documentos que prueban el dato correcto' },
          { text: 'Firma del affidavit de corrección ante notary public, según lo que pida la Office of Vital Records' },
          { text: 'Verificación de tu identidad con una ID vigente con foto' },
          { text: 'Orientación sobre a quién se le entrega el paquete: la corrección la decide la Office of Vital Records' },
          { text: 'Apostilla de acta de nacimiento', href: '/notary-public/apostillas-actas', description: 'Si ya corregiste el acta y la necesitas para otro país, esa página explica la apostilla.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Tu acta de nacimiento de Nevada, con el error' },
          { text: 'Tu ID vigente con foto (Real ID, pasaporte o matrícula consular)' },
          { text: 'Documentos que prueben el dato correcto: por ejemplo un registro de vacunas, de escuela, de hospital o una ID' },
          { text: 'Si la corrección es de un menor, el padre, la madre o el tutor presente, con su ID' },
          { text: 'El formato de affidavit de corrección, si ya lo tienes: no lo firmes antes de venir' },
          { text: 'Si no estás seguro de qué documentos prueban tu caso, llámanos antes de venir' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas cuya acta de nacimiento fue emitida en Nevada y tiene un error de ortografía o un dato mal escrito' },
          { text: 'Padres o tutores que ven un error en el acta de su hijo o hija, si la oficina los acepta como solicitantes' },
          { text: 'Quienes tienen documentos que prueban el dato correcto' },
          { text: 'Quienes pueden firmar en persona, con ID vigente con foto y entendiendo lo que firman' },
        ],
      },
      {
        id: 'correccion-vs-cambio', nav: 'Corrección o cambio', title: 'Corrección de un error o cambio de nombre',
        items: [
          { text: 'Corrección: el acta dice algo distinto de lo que debería, por un error al escribirlo' },
          { text: 'Cambio de nombre: tú decides usar otro nombre. Eso lo decide una corte, y un abogado de Nevada te puede orientar' },
          { text: 'Para corregir, la oficina pide pruebas del dato correcto' },
          { text: 'No decidimos qué corrección procede ni si la Office of Vital Records la va a aprobar' },
          { text: 'Si dudas entre una cosa y la otra, consulta con un abogado de Nevada' },
        ],
      },
      {
        id: 'acta-mexicana', nav: '¿Acta de México?', title: '¿Tu acta es de México?',
        items: [
          { text: 'Un acta mexicana se corrige en el Registro Civil del estado donde te registraron' },
          { text: 'No tramitamos correcciones de actas mexicanas desde Las Vegas' },
          { text: 'Te orientamos sobre a dónde ir y qué tienes que pedir. Lo mismo si tu acta es de otro estado de EE.UU.' },
          { text: 'El consulado de México puede orientarte, y puede ayudar con copias certificadas, pero no con la corrección' },
          { text: 'Cada estado de México tiene sus propios requisitos: pregunta en el Registro Civil que corresponde' },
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
          { text: 'No hacemos cambios legales de nombre: eso lo decide una corte.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu acta y tus documentos', body: 'Te atendemos sin cita, por orden de llegada. Trae tu acta con el error, tu ID vigente con foto y los documentos que prueban el dato correcto.' },
      { title: 'Revisamos qué corregir y qué falta', body: 'Vemos contigo el error y los documentos que traes. Qué pruebas acepta lo decide la Office of Vital Records.' },
      { title: 'Confirmamos tu identidad', body: 'El Notary Public revisa tu ID y comprueba que firmas por voluntad propia.' },
      { title: 'Firmas el affidavit ante notary public', body: 'Firmas delante del Notary Public y el Notary Public certifica tu firma. Después presentas el paquete a la Office of Vital Records, que decide la corrección.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Apostilla de acta de nacimiento', body: 'Si necesitas el acta de Nevada en otro país, te explicamos la apostilla.', href: '/notary-public/apostillas-actas', image: { src: imgApostillas, alt: 'Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo' } },
      { title: 'Affidavit o declaración jurada', body: 'Si te pidieron una declaración jurada, se firma ante notary public con juramento.', href: '/notary-public/affidavit', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
      { title: 'Apostilla de documentos oficiales', body: 'Si necesitas apostillar otros documentos de Nevada, como un acta de matrimonio.', href: '/notary-public/apostillas-documentos', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Pueden cambiar mi nombre en el acta?', a: 'No. Cambiar tu nombre porque tú lo decides lo decide una corte, y un abogado de Nevada te puede orientar. Esta página es para corregir un error, como una letra mal escrita o un dato incorrecto. La Office of Vital Records decide si aprueba la corrección.' },
      { q: 'Mi acta es de México. ¿Me ayudan?', a: 'No hacemos ese trámite, pero te orientamos sobre a dónde ir y qué pedir. Un acta mexicana se corrige en el Registro Civil del estado de México donde te registraron. El consulado puede orientarte y ayudar con copias, pero la corrección se hace allá.' },
      { q: '¿Qué documentos prueban que el dato correcto es otro?', a: 'Depende del caso: por ejemplo registros de escuela, de hospital, de vacunas o identificaciones. La oficina decide qué le basta. Trae lo que tengas y lo revisamos contigo para ver qué falta.' },
      { q: '¿Me aprueban seguro la corrección?', a: 'No lo podemos prometer. La decide la Office of Vital Records de Nevada. Nosotros te ayudamos a reunir los documentos y a firmar el affidavit ante notary public, pero no decidimos el resultado ni cuánto tarda.' },
      { q: '¿Necesito cita?', a: 'No. Te atendemos por orden de llegada. Trae tu acta, tu ID vigente con foto y los documentos que prueban el dato correcto.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Birth Certificate Name Correction | Las Vegas",
  description:
    "We help you gather what you need to correct an error on a Nevada birth certificate, in English or Spanish. Mexican records are corrected in Mexico.",
  breadcrumbLabel: "Name Correction on a Birth Certificate in Las Vegas",
  service: { name: 'Name correction on a Nevada birth certificate', serviceType: 'Nevada birth certificate correction document assistance' },
  hero: {
    eyebrow: "Birth certificate correction",
    heading: "Name Correction on a Birth Certificate",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Hand circling a line on an old record with a pencil in a library' },
    paragraphs: [
      'Does your Nevada birth certificate have an error in the first or last name? It usually requires an affidavit, depending on what the Office of Vital Records asks for, and documents that prove the correct information. That office decides the correction. We help you gather what you need and sign the affidavit before a Notary Public.',
      'A correction fixes an error. Changing your name because you choose to is something else: a court decides that. Is your birth certificate from Mexico? It is corrected in Mexico, and we do not handle it from Las Vegas.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us to correct your",
    headingAccent: "birth certificate",
    intro: 'An error on a birth certificate can hold up a passport, a school enrollment or another process. The sooner you review it, the better. We tell you what to gather.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'We explain in English or Spanish', body: 'We tell you what a correction is, which documents are usually requested and how signing the affidavit works.' },
      { icon: 'idcard', title: 'Identity confirmed', body: 'The Notary Public checks your valid photo ID, confirms you are signing willingly and notarizes your signature.' },
      { icon: 'support', title: 'We help you gather documents', body: 'We review with you which papers prove the correct information and which ones you are missing.' },
      { icon: 'clock', title: 'No appointment, first come, first served', body: 'Come to the office with your documents and we help you in the same visit.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come to the office with your birth certificate and your documents. If you have questions before you come, call us.' },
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
          { text: 'An explanation of what can be corrected (spelling, a misspelled detail) and what cannot' },
          { text: 'We help you gather the documents that prove the correct information' },
          { text: 'Signing of the correction affidavit before a Notary Public, depending on what the Office of Vital Records asks for' },
          { text: 'Verification of your identity with a valid photo ID' },
          { text: 'Guidance on where the package is submitted: the Office of Vital Records decides the correction' },
          { text: 'Apostille for a birth certificate', href: '/en/notary-public/apostille-birth-certificate', description: 'If you have already corrected the record and need it for another country, that page explains the apostille.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something on this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Your Nevada birth certificate, with the error' },
          { text: 'Your valid photo ID (Real ID, passport or consular ID)' },
          { text: 'Documents that prove the correct information: for example a vaccination, school or hospital record, or an ID' },
          { text: 'If the correction is for a minor, the parent or guardian present, with their ID' },
          { text: 'The correction affidavit form, if you already have it: do not sign it before you come' },
          { text: 'If you are not sure which documents prove your case, call us before you come' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People whose birth certificate was issued in Nevada and has a spelling error or a misspelled detail' },
          { text: "Parents or guardians who see an error on their child's birth certificate, if the office accepts them as applicants" },
          { text: 'People who have documents that prove the correct information' },
          { text: 'People who can sign in person, with a valid photo ID and who understand what they are signing' },
        ],
      },
      {
        id: 'correccion-vs-cambio', nav: 'Correction or change', title: 'Correcting an error or changing a name',
        items: [
          { text: 'Correction: the record says something different from what it should, because of a mistake when it was written' },
          { text: 'Name change: you decide to use a different name. A court decides that, and a Nevada attorney can guide you' },
          { text: 'To correct, the office asks for proof of the correct information' },
          { text: 'We do not decide which correction applies or whether the Office of Vital Records will approve it' },
          { text: 'If you are unsure which one applies, consult a Nevada attorney' },
        ],
      },
      {
        id: 'acta-mexicana', nav: 'Mexican birth certificate?', title: 'Is your birth certificate from Mexico?',
        items: [
          { text: 'A Mexican birth certificate is corrected at the Civil Registry of the state where you were registered' },
          { text: 'We do not handle corrections of Mexican birth certificates from Las Vegas' },
          { text: 'We point you to where to go and what to ask for. The same applies if your birth certificate is from another U.S. state' },
          { text: 'The Mexican consulate can guide you, and can help with certified copies, but not with the correction' },
          { text: 'Each state in Mexico has its own requirements: ask the corresponding Civil Registry' },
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
          { text: 'We do not make legal name changes: a court decides that.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your birth certificate and documents', body: 'Walk-ins welcome, no appointment needed, first come, first served. Bring your birth certificate with the error, your valid photo ID and the documents that prove the correct information.' },
      { title: 'We review what to correct and what is missing', body: 'We go over the error and the documents you bring with you. Which proof is accepted is decided by the Office of Vital Records.' },
      { title: 'We confirm your identity', body: 'The Notary Public checks your ID and confirms you are signing willingly.' },
      { title: 'You sign the affidavit before a Notary Public', body: 'You sign in front of the Notary Public, who notarizes your signature. Afterward you submit the package to the Office of Vital Records, which decides the correction.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Apostille for a birth certificate', body: 'If you need your Nevada birth certificate in another country, we explain the apostille.', href: '/en/notary-public/apostille-birth-certificate', image: { src: imgApostillas, alt: 'Official document with a gold seal and wine-colored ribbons on a desk, with a globe in the background' } },
      { title: 'Affidavit or sworn statement', body: 'If you were asked for a sworn statement, it is signed before a Notary Public under oath.', href: '/en/notary-public/affidavit', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
      { title: 'Apostille for official documents', body: 'If you need to apostille other Nevada documents, such as a marriage certificate.', href: '/en/notary-public/apostille-documents', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    items: [
      { q: 'Can you change my name on the birth certificate?', a: 'No. Changing your name because you choose to is decided by a court, and a Nevada attorney can guide you. This page is for correcting an error, such as a misspelled letter or an incorrect detail. The Office of Vital Records decides whether it approves the correction.' },
      { q: 'My birth certificate is from Mexico. Can you help?', a: 'We do not handle that process, but we point you to where to go and what to ask for. A Mexican birth certificate is corrected at the Civil Registry of the Mexican state where you were registered. The consulate can guide you and help with copies, but the correction is done there.' },
      { q: 'Which documents prove that the correct information is different?', a: 'It depends on the case: for example school, hospital or vaccination records, or IDs. The office decides what is enough for it. Bring what you have and we review it with you to see what is missing.' },
      { q: 'Will the correction definitely be approved?', a: 'We cannot promise that. The Nevada Office of Vital Records decides. We help you gather the documents and sign the affidavit before a Notary Public, but we do not decide the outcome or how long it takes.' },
      { q: 'Do I need an appointment?', a: 'No. We help you first come, first served. Bring your birth certificate, your valid photo ID and the documents that prove the correct information.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
