import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-notary-apostillas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: "Apostillar Documentos de Nevada | Las Vegas",
  description:
    "Te ayudamos a tramitar la apostilla de actas de matrimonio, sentencias y otros documentos oficiales de Nevada. Atención en español en Las Vegas.",
  breadcrumbLabel: "Apostilla de Documentos Oficiales en Las Vegas",
  service: { name: 'Apostilla de documentos oficiales de Nevada', serviceType: 'Official document apostille assistance' },
  hero: {
    eyebrow: "Apostilla de documentos",
    heading: "Apostilla de Documentos Oficiales",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo' },
    paragraphs: [
      'Una apostilla es el sello que certifica que el documento es oficial para usarlo en países del Convenio de La Haya; cada país decide qué más pide. En Nevada la emite la Secretaría de Estado, no un Notary Public. Nosotros te ayudamos a tramitarla, en español.',
      'Aquí atendemos documentos oficiales de Nevada, como actas de matrimonio y sentencias. Algunos trámites tienen su propia página: los encuentras al final.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "apostilla de documentos",
    intro: 'Cada documento tiene su camino para apostillarse. Revisamos el tuyo contigo antes de empezar para no perder tiempo.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué es la apostilla, quién la emite y qué documento llevar, sin tecnicismos.' },
      { icon: 'support', title: 'Te ayudamos a tramitarla', body: 'Revisamos contigo que tu documento sea el correcto y qué falta para el trámite.' },
      { icon: 'idcard', title: 'Revisamos tu identificación', body: 'Te pedimos una ID vigente con foto para el trámite.' },
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta nuestro servicio antes de empezar. La apostilla tiene un costo que fija la oficina.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si tienes dudas sobre qué traer, llámanos antes.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu documento y tu identificación. Te decimos cómo llegar.' },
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
          { text: 'Revisión de tu documento: que sea de Nevada y que sea la copia que se puede apostillar' },
          { text: 'Te ayudamos a tramitar la apostilla ante la Secretaría de Estado de Nevada' },
          { text: 'Orientación sobre el país de destino: si es del Convenio de La Haya o no' },
          { text: 'Qué hacer si tu documento es federal o de otro estado' },
          { text: 'Si el país de destino pide traducción, te ayudamos con la traducción al español o al inglés' },
          { text: 'Corrección de nombre en acta', href: '/notary-public/correccion-nombre', description: 'Si un acta de nacimiento de Nevada tiene un error, se corrige antes de apostillar.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Qué necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'La copia certificada del documento, emitida por la oficina o el tribunal que lo expidió en Nevada' },
          { text: 'Una identificación vigente con foto de quien hace el trámite' },
          { text: 'El país de destino y para qué vas a usar el documento' },
          { text: 'Lo que te pidió la oficina o el consulado del otro país, por escrito, si te dieron instrucciones' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quienes necesitan usar un documento oficial de Nevada en otro país' },
          { text: 'Quienes tienen una copia certificada del documento, o saben dónde pedirla' },
          { text: 'Quienes ya saben a qué país o institución irá el documento' },
        ],
      },
      {
        id: 'cuales', nav: 'Qué se puede apostillar', title: 'Qué documentos de Nevada se pueden apostillar',
        items: [
          { text: 'Actas de matrimonio emitidas en Nevada' },
          { text: 'Sentencias y otros documentos de un tribunal de Nevada, en copia certificada' },
          { text: 'Otros documentos oficiales emitidos por una oficina del estado' },
          { text: 'No cualquier documento puede apostillarse: te decimos si el tuyo califica antes de pagar el trámite' },
        ],
      },
      {
        id: 'federales', nav: 'Federales y otros estados', title: 'Documentos federales y de otros estados',
        items: [
          { text: 'La Secretaría de Estado de Nevada solo apostilla documentos de Nevada' },
          { text: 'Los documentos federales, como los antecedentes penales del FBI, los apostilla el Departamento de Estado de EE.UU.' },
          { text: 'Un documento de otro estado se apostilla en ese estado' },
          { text: 'Los documentos de otros países se apostillan en el país que los emitió' },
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
          { text: 'No tramitamos documentos federales ni de otros estados.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu documento y tu ID', body: 'Sin cita: te atendemos por orden de llegada. Trae la copia certificada y tu identificación.' },
      { title: 'Revisamos tu documento y tu destino', body: 'Vemos que sea de Nevada, que sea la copia correcta y a qué país irá.' },
      { title: 'Te ayudamos a tramitar la apostilla', body: 'Preparamos contigo lo que pide la Secretaría de Estado de Nevada y te explicamos cada parte.' },
      { title: 'Recibes tu documento apostillado', body: 'El tiempo y el costo de la apostilla los fija la oficina del gobierno. Te contamos qué esperar sin prometer plazos.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Trámites con página propia",
    heading: "Apostillas que tienen",
    headingAccent: "su propia página",
    cards: [
      { title: 'Apostilla de acta de nacimiento', body: 'Para actas de nacimiento emitidas en Nevada.', href: '/notary-public/apostillas-actas', image: { src: imgDocumentos, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' } },
      { title: 'Apostilla de carta poder', body: 'Para usar tu carta poder en un país del Convenio de La Haya.', href: '/notary-public/apostilla-carta-poder', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
      { title: 'Corrección de nombre en acta', body: 'Si un acta de Nevada tiene un error, te ayudamos a reunir lo necesario para corregirlo.', href: '/notary-public/correccion-nombre', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Qué documentos de Nevada se pueden apostillar?', a: 'Actas de matrimonio, sentencias y otros documentos oficiales emitidos en Nevada, en copia certificada de la oficina o el tribunal que los expidió. No cualquier documento puede apostillarse. Tráenos el tuyo y te decimos si califica.' },
      { q: '¿Necesito una copia certificada?', a: 'Para actas y sentencias, sí: se apostillan sobre copias certificadas de la oficina o el tribunal que las emitió. Una copia simple o una foto no sirve. Si no la tienes, llámanos y te decimos dónde pedirla.' },
      { q: '¿Pueden apostillar un documento federal o de otro estado?', a: 'No. La Secretaría de Estado de Nevada solo apostilla documentos de Nevada. Los documentos federales los apostilla el Departamento de Estado de EE.UU., y los de otro estado se apostillan en ese estado.' },
      { q: '¿Cuánto cuesta y cuánto tarda?', a: 'La apostilla tiene un costo que fija la oficina, y el tiempo lo decide ella: no podemos prometer plazos. Lo nuestro, te lo decimos antes de empezar.' },
      { q: '¿Con la apostilla me van a aceptar el documento en otro país?', a: 'No lo podemos prometer. La apostilla certifica que el documento es oficial, pero cada país o institución decide qué más pide, como traducción. Pregunta antes de presentarlo. Si te piden traducción, te ayudamos con ella.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Apostille for Nevada Documents | Las Vegas",
  description:
    "We help you request the apostille for marriage records, court judgments and other official Nevada documents. English and Spanish service in Las Vegas.",
  breadcrumbLabel: "Official Document Apostille in Las Vegas",
  service: { name: 'Official Nevada document apostille', serviceType: 'Official document apostille assistance' },
  hero: {
    eyebrow: "Document apostille",
    heading: "Official Document Apostille",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Official document with a gold seal and wine-colored ribbons on a desk, with a globe in the background' },
    paragraphs: [
      "An apostille is the seal that confirms a document is official for use in Hague Convention countries; each country decides what else it requires. In Nevada it is issued by the Nevada Secretary of State, not by a Notary Public. We help you request it, in English or Spanish.",
      "Here we handle official Nevada documents, such as marriage records and court judgments. Some processes have their own page: you will find them at the bottom.",
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "document apostille",
    intro: 'Each document has its own path to an apostille. We review yours with you before we start so you do not lose time.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'In English or Spanish', body: 'We explain what an apostille is, who issues it and which document to bring, without jargon.' },
      { icon: 'support', title: 'We help you request it', body: 'We review with you that your document is the right one and what is still missing.' },
      { icon: 'idcard', title: 'We check your ID', body: 'We ask for a valid photo ID for the process.' },
      { icon: 'price', title: 'Clear price before we start', body: 'We tell you what our service costs before we start. The apostille has a fee set by the issuing office.' },
      { icon: 'clock', title: 'No appointment needed', body: 'Walk-ins are welcome, first come, first served. If you are unsure what to bring, call us first.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come to the office with your document and your ID. We tell you how to get here.' },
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
          { text: 'A review of your document: that it is from Nevada and that it is a copy that can be apostilled' },
          { text: 'We help you request the apostille from the Nevada Secretary of State' },
          { text: 'Guidance on the destination country: whether it is a Hague Convention country or not' },
          { text: 'What to do if your document is federal or from another state' },
          { text: 'If the destination country asks for a translation, we help you with the Spanish or English translation' },
          { text: 'Name correction on a record', href: '/en/notary-public/name-correction', description: 'If a Nevada birth certificate has an error, it is corrected before it is apostilled.' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: "If something on this list is missing, call us before you come: there are often alternatives.",
        items: [
          { text: 'The certified copy of the document, issued by the office or court that issued it in Nevada' },
          { text: 'A valid photo ID for the person handling the process' },
          { text: 'The destination country and what you will use the document for' },
          { text: "What the other country's office or consulate asked you for, in writing, if they gave you instructions" },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who need to use an official Nevada document in another country' },
          { text: 'People who have a certified copy of the document, or know where to request it' },
          { text: 'People who already know which country or institution the document will go to' },
        ],
      },
      {
        id: 'cuales', nav: 'What can be apostilled', title: 'Which Nevada documents can be apostilled',
        items: [
          { text: 'Marriage records issued in Nevada' },
          { text: 'Court judgments and other Nevada court documents, as certified copies' },
          { text: 'Other official documents issued by a state office' },
          { text: 'Not every document can be apostilled: we tell you whether yours qualifies before you pay for the process' },
        ],
      },
      {
        id: 'federales', nav: 'Federal and other states', title: 'Federal documents and documents from other states',
        items: [
          { text: 'The Nevada Secretary of State only apostilles Nevada documents' },
          { text: 'Federal documents, such as an FBI criminal background check, are apostilled by the U.S. Department of State' },
          { text: 'A document from another state is apostilled in that state' },
          { text: 'Documents from other countries are apostilled in the country that issued them' },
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
          { text: 'We do not process federal documents or documents from other states.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your document and ID', body: 'No appointment needed: first come, first served. Bring the certified copy and your ID.' },
      { title: 'We review your document and destination', body: 'We check that it is a Nevada document, that it is the right copy and which country it will go to.' },
      { title: 'We help you request the apostille', body: 'We prepare with you what the Nevada Secretary of State requires and explain each part.' },
      { title: 'You receive your apostilled document', body: 'The processing time and the fee for the apostille are set by the government office. We tell you what to expect without promising timelines.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Processes with their own page",
    heading: "Apostilles that have",
    headingAccent: "their own page",
    cards: [
      { title: 'Birth certificate apostille', body: 'For birth certificates issued in Nevada.', href: '/en/notary-public/apostille-birth-certificate', image: { src: imgDocumentos, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored filing cabinet' } },
      { title: 'Letter of attorney apostille', body: 'To use your letter of attorney in a Hague Convention country.', href: '/en/notary-public/apostille-letter-of-attorney', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
      { title: 'Name correction on a record', body: 'If a Nevada record has an error, we help you gather what you need to correct it.', href: '/en/notary-public/name-correction', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    items: [
      { q: 'Which Nevada documents can be apostilled?', a: 'Marriage records, court judgments and other official documents issued in Nevada, as certified copies from the office or court that issued them. Not every document can be apostilled. Bring us yours and we tell you whether it qualifies.' },
      { q: 'Do I need a certified copy?', a: 'For vital records and court judgments, yes: they are apostilled on certified copies from the office or court that issued them. A plain copy or a photo will not work. If you do not have one, call us and we tell you where to request it.' },
      { q: 'Can you apostille a federal document or one from another state?', a: 'No. The Nevada Secretary of State only apostilles Nevada documents. Federal documents are apostilled by the U.S. Department of State, and documents from another state are apostilled in that state.' },
      { q: 'How much does it cost and how long does it take?', a: 'The apostille has a fee set by the issuing office, and that office decides the timing: we cannot promise timelines. We tell you our own fee before we start.' },
      { q: 'Will another country accept my document with the apostille?', a: 'We cannot promise that. The apostille confirms that the document is official, but each country or institution decides what else it requires, such as a translation. Ask before you submit it. If they ask for a translation, we can help with it.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
