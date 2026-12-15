import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/notary-public/datamultiservices-notary-public-apostillas-actas-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';

const es: ServicePageContent = {
  title: "Apostilla de Acta de Nacimiento | Las Vegas",
  description:
    "Te ayudamos a tramitar la apostilla de un acta de nacimiento de Nevada para países del Convenio de La Haya, en español. Las actas de México, no.",
  breadcrumbLabel: "Apostilla de Acta de Nacimiento en Las Vegas",
  service: { name: 'Apostilla de acta de nacimiento de Nevada', serviceType: 'Birth certificate apostille assistance' },
  hero: {
    eyebrow: "Apostilla de actas",
    heading: "Apostilla de Acta de Nacimiento",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Mano de un bebé recién nacido tomando el dedo de su papá junto a un acta con sello dorado' },
    paragraphs: [
      'Una apostilla es el sello que certifica que el documento es oficial para usarlo en países del Convenio de La Haya; cada país decide qué más pide. En Nevada la emite la Secretaría de Estado, no un Notary Public. Nosotros te ayudamos a tramitarla, en español.',
      '¿Tu acta es de México? No se apostilla en Nevada: se apostilla en México. Esta página es para actas de nacimiento emitidas en Nevada.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "apostilla de acta",
    intro: 'Un acta mal apostillada o con el papel equivocado hace perder tiempo. Revisamos contigo qué necesitas antes de empezar.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué es la apostilla, quién la emite y qué documento llevar, sin tecnicismos.' },
      { icon: 'support', title: 'Te ayudamos a tramitarla', body: 'Revisamos contigo que tu acta sea la correcta para apostillar y qué falta para el trámite.' },
      { icon: 'idcard', title: 'Revisamos tu identificación', body: 'Te pedimos una ID vigente con foto para el trámite.' },
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta nuestro servicio antes de empezar. La apostilla tiene un costo que fija la oficina.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si tienes dudas sobre qué traer, llámanos antes.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu acta y tu identificación. Te decimos cómo llegar.' },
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
          { text: 'Revisión de tu acta: que sea de Nevada y que sea una copia certificada emitida por la Office of Vital Records' },
          { text: 'Te ayudamos a tramitar la apostilla ante la Secretaría de Estado de Nevada' },
          { text: 'Orientación sobre el país de destino: si es del Convenio de La Haya o no' },
          { text: 'Corrección de nombre en acta', href: '/notary-public/correccion-nombre', description: 'Si tu acta tiene un error, se corrige antes de apostillar.' },
          { text: 'Apostilla de otros documentos', href: '/notary-public/apostillas-documentos', description: 'Para actas de matrimonio, sentencias y otros documentos oficiales de Nevada.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Qué necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'La copia certificada del acta de nacimiento emitida en Nevada por la Office of Vital Records. Si no la tienes, te decimos dónde pedirla' },
          { text: 'Una identificación vigente con foto de quien hace el trámite' },
          { text: 'El país de destino y para qué vas a usar el acta' },
          { text: 'Lo que te pidió la oficina o el consulado del otro país, por escrito, si te dieron instrucciones' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Padres de un niño nacido en Nevada que lo van a registrar en otro país' },
          { text: 'Adultos nacidos en Nevada que necesitan su acta en otro país' },
          { text: 'Quienes tienen un acta de nacimiento emitida en Nevada, en copia certificada' },
          { text: 'Quienes ya saben a qué país o institución irá el documento' },
        ],
      },
      {
        id: 'mexico', nav: '¿Tu acta es de México?', title: '¿Tu acta es de México o de otro estado?',
        items: [
          { text: 'Un acta de nacimiento mexicana no se apostilla en Nevada: se apostilla en México, en la autoridad del estado que la emitió' },
          { text: 'Los consulados no apostillan' },
          { text: 'Un acta de otro estado de EE.UU. se apostilla en ese estado' },
          { text: 'La Secretaría de Estado de Nevada solo apostilla documentos de Nevada' },
          { text: 'Con un acta mexicana no tramitamos la apostilla: lo que sí hacemos es traducirla al inglés' },
        ],
      },
      {
        id: 'pais', nav: 'Según el país', title: 'Según el país de destino',
        items: [
          { text: 'Países del Convenio de La Haya: la apostilla reemplaza la legalización del consulado; la oficina de destino decide qué más pide' },
          { text: 'Países fuera del Convenio: el estado emite una certificación y suele hacer falta además la legalización del consulado' },
          { text: 'El país o la institución puede pedir también traducción: pregúntalo antes. Si te la piden, te ayudamos con la traducción al español' },
          { text: 'La apostilla certifica que el documento es oficial, no su contenido' },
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
          { text: 'Las actas de México y de otros estados no se apostillan aquí: se tramitan donde las emitieron.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu acta y tu ID', body: 'Sin cita: te atendemos por orden de llegada. Trae la copia certificada del acta y tu identificación.' },
      { title: 'Revisamos tu acta y tu destino', body: 'Vemos que el acta sea de Nevada, que sea la copia correcta y a qué país irá.' },
      { title: 'Te ayudamos a tramitar la apostilla', body: 'Preparamos contigo lo que pide la Secretaría de Estado de Nevada y te explicamos cada parte.' },
      { title: 'Recibes tu acta apostillada', body: 'El tiempo y el costo de la apostilla los fija la oficina del gobierno. Te contamos qué esperar sin prometer plazos.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Corrección de nombre en acta', body: 'Si tu acta de Nevada tiene un error, te ayudamos a reunir lo necesario para corregirlo.', href: '/notary-public/correccion-nombre', image: { src: imgDocumentos, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' } },
      { title: 'Apostilla de otros documentos', body: 'Actas de matrimonio, sentencias y otros documentos oficiales de Nevada.', href: '/notary-public/apostillas-documentos', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
      { title: 'Apostilla de permiso de viaje para menores', body: 'Si también te piden el permiso de viaje de tu hijo apostillado.', href: '/notary-public/apostilla-permiso-viaje-menores', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Qué es una apostilla y quién la emite?', a: 'Es un sello que certifica que el documento es oficial para usarlo en países del Convenio de La Haya; cada país decide qué más pide. La emite la Secretaría de Estado de Nevada, no un Notary Public. Nosotros te ayudamos a tramitarla. La apostilla tiene un costo que fija la oficina.' },
      { q: '¿Puedo apostillar aquí el acta de nacimiento de México?', a: 'No. Un acta mexicana se apostilla en México, en la autoridad del estado que la emitió. Los consulados no apostillan. Aquí solo ayudamos con actas emitidas en Nevada. Lo que sí hacemos con un acta mexicana es la traducción al inglés.' },
      { q: '¿Qué acta necesito, una copia simple?', a: 'Necesitas una copia certificada emitida por la Office of Vital Records de Nevada. Si solo tienes una copia simple o una foto, no sirve para apostillar. Si no tienes la copia certificada, llámanos y te decimos dónde pedirla.' },
      { q: '¿Para qué países sirve la apostilla?', a: 'Para países del Convenio de La Haya, como México. Para países fuera del Convenio, el estado emite una certificación y suele hacer falta además la legalización del consulado. Tu destino te dice cuál aplica.' },
      { q: '¿Con la apostilla me aceptan el acta en otro país?', a: 'No. La apostilla certifica que el documento es oficial, pero cada país o institución decide qué más pide, como traducción. Pregunta antes de viajar o de presentar el acta.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Birth Certificate Apostille | Las Vegas",
  description:
    "We help you get a Nevada birth certificate apostilled for Hague Convention countries, in English or Spanish. Mexico-issued records can't be done here.",
  breadcrumbLabel: "Birth Certificate Apostille in Las Vegas",
  service: { name: 'Nevada birth certificate apostille', serviceType: 'Birth certificate apostille assistance' },
  hero: {
    eyebrow: "Birth certificate apostille",
    heading: "Birth Certificate Apostille",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: "A newborn's hand holding its father's finger next to a record with a gold seal" },
    paragraphs: [
      "An apostille is the seal that confirms a document is official for use in Hague Convention countries; each country decides what else it requires. In Nevada it is issued by the Nevada Secretary of State, not by a Notary Public. We help you request it, in English or Spanish.",
      "Is your birth certificate from Mexico? It is not apostilled in Nevada: it is apostilled in Mexico. This page is for birth certificates issued in Nevada.",
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "birth certificate apostille",
    intro: 'A birth certificate with the wrong apostille or the wrong paper wastes your time. We review with you what you need before you start.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'In English or Spanish', body: 'We explain what an apostille is, who issues it and which document to bring, without jargon.' },
      { icon: 'support', title: 'We help you request it', body: 'We review with you that your birth certificate is the right one to apostille and what is still missing.' },
      { icon: 'idcard', title: 'We check your ID', body: 'We ask for a valid photo ID for the process.' },
      { icon: 'price', title: 'Clear price before we start', body: 'We tell you what our service costs before we start. The apostille has a fee set by the issuing office.' },
      { icon: 'clock', title: 'No appointment needed', body: 'Walk-ins are welcome, first come, first served. If you are unsure what to bring, call us first.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come to the office with your birth certificate and your ID. We tell you how to get here.' },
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
          { text: 'A review of your birth certificate: that it is from Nevada and that it is a certified copy issued by the Office of Vital Records' },
          { text: 'We help you request the apostille from the Nevada Secretary of State' },
          { text: 'Guidance on the destination country: whether it is a Hague Convention country or not' },
          { text: 'Name correction on a record', href: '/en/notary-public/name-correction', description: 'If your birth certificate has an error, it is corrected before it is apostilled.' },
          { text: 'Apostille for other documents', href: '/en/notary-public/apostille-documents', description: 'For marriage records, court judgments and other official Nevada documents.' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: "If something on this list is missing, call us before you come: there are often alternatives.",
        items: [
          { text: 'The certified copy of the birth certificate issued in Nevada by the Office of Vital Records. If you do not have it, we tell you where to request it' },
          { text: 'A valid photo ID for the person handling the process' },
          { text: 'The destination country and what you will use the birth certificate for' },
          { text: 'What the other country\'s office or consulate asked you for, in writing, if they gave you instructions' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'Parents of a child born in Nevada who will register the child in another country' },
          { text: 'Adults born in Nevada who need their birth certificate in another country' },
          { text: 'People who have a Nevada-issued birth certificate, as a certified copy' },
          { text: 'People who already know which country or institution the document will go to' },
        ],
      },
      {
        id: 'mexico', nav: 'Is yours from Mexico?', title: 'Is your birth certificate from Mexico or another state?',
        items: [
          { text: 'A Mexican birth certificate is not apostilled in Nevada: it is apostilled in Mexico, at the authority of the state that issued it' },
          { text: 'Consulates do not issue apostilles' },
          { text: 'A birth certificate from another U.S. state is apostilled in that state' },
          { text: 'The Nevada Secretary of State only apostilles Nevada documents' },
          { text: 'For a Mexican birth certificate we do not handle the apostille: what we do is translate it into English' },
        ],
      },
      {
        id: 'pais', nav: 'By country', title: 'Depending on the destination country',
        items: [
          { text: 'Hague Convention countries: the apostille replaces consular legalization; the destination office decides what else it requires' },
          { text: 'Countries outside the Convention: the state issues an authentication instead, and consular legalization is usually needed as well' },
          { text: 'The country or institution may also ask for a translation: ask before you start. If they do, we help you with the Spanish translation' },
          { text: 'The apostille confirms that the document is official, not what it says' },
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
          { text: 'Birth certificates from Mexico and other states are not apostilled here: they are handled where they were issued.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your birth certificate and ID', body: 'No appointment needed: first come, first served. Bring the certified copy of the birth certificate and your ID.' },
      { title: 'We review your record and destination', body: 'We check that it is a Nevada record, that it is the right copy and which country it will go to.' },
      { title: 'We help you request the apostille', body: 'We prepare with you what the Nevada Secretary of State requires and explain each part.' },
      { title: 'You receive your apostilled birth certificate', body: 'The processing time and the fee for the apostille are set by the government office. We tell you what to expect without promising timelines.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Name correction on a record', body: 'If your Nevada birth certificate has an error, we help you gather what you need to correct it.', href: '/en/notary-public/name-correction', image: { src: imgDocumentos, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored filing cabinet' } },
      { title: 'Apostille for other documents', body: 'Marriage records, court judgments and other official Nevada documents.', href: '/en/notary-public/apostille-documents', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
      { title: 'Apostille for minor travel permit', body: 'If you are also asked for your child\'s travel permit to be apostilled.', href: '/en/notary-public/apostille-minor-travel-permit', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    items: [
      { q: 'What is an apostille and who issues it?', a: 'It is a seal that confirms a document is official for use in Hague Convention countries; each country decides what else it requires. It is issued by the Nevada Secretary of State, not by a Notary Public. We help you request it. The apostille has a fee set by the issuing office.' },
      { q: 'Can I get a Mexican birth certificate apostilled here?', a: 'No. A Mexican birth certificate is apostilled in Mexico, at the authority of the state that issued it. Consulates do not issue apostilles. Here we only help with birth certificates issued in Nevada. What we do offer for a Mexican birth certificate is the English translation.' },
      { q: 'Which birth certificate do I need, a plain copy?', a: 'You need a certified copy issued by the Nevada Office of Vital Records. A plain copy or a photo cannot be apostilled. If you do not have the certified copy, call us and we tell you where to request it.' },
      { q: 'Which countries accept the apostille?', a: 'Hague Convention countries, such as Mexico. For countries outside the Convention, the state issues an authentication instead, and consular legalization is usually needed as well. Your destination tells you which applies.' },
      { q: 'Will another country accept my birth certificate with the apostille?', a: 'We cannot promise that. The apostille confirms that the document is official, but each country or institution decides what else it requires, such as a translation. Ask before you travel or submit the document.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
