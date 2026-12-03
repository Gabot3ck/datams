import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgAsesor from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: "Título de Traila o Mobile Home | Las Vegas",
  description:
    "Trámites de título de traila o mobile home en Las Vegas: firmas ante notary public para el traspaso o duplicado. Atención en español. No somos abogados.",
  breadcrumbLabel: "Trámites de Título de Traila (Mobile Home) en Las Vegas",
  service: { name: 'Trámites de título de traila (mobile home)', serviceType: 'Mobile home title notary signing' },
  hero: {
    eyebrow: "Título de traila",
    heading: "Trámites de Título de Traila (Mobile Home)",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' },
    paragraphs: [
      'Si compras o vendes una traila (mobile home), o perdiste su título, el trámite lo maneja la Nevada Housing Division. Nosotros no emitimos el título: te ayudamos a reunir lo que piden y las firmas de cada persona se hacen ante notary public, en español.',
      '¿Tu trailer es un remolque de carga, de viaje o de botes? Ese título se maneja en el DMV, no aquí. Esta página es solo para trailas o mobile homes.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para el",
    headingAccent: "título de tu traila",
    intro: 'Un traspaso con un papel incompleto se atora. Revisamos contigo qué te falta antes de firmar.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué firma cada persona y qué debes reunir, sin tecnicismos.' },
      { icon: 'support', title: 'Te ayudamos a reunir lo que piden', body: 'Revisamos contigo los formularios y los datos de la traila antes de la firma.' },
      { icon: 'idcard', title: 'Revisamos la identificación', body: 'Cada persona que firma viene con una ID vigente con foto.' },
      { icon: 'price', title: 'Precio claro antes de firmar', body: 'Te decimos cuánto cuesta antes de empezar.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Compradores y vendedores pueden venir juntos.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tus documentos. Te decimos cómo llegar.' },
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
          { text: 'Explicación de quién maneja el título de una mobile home y qué firma cada persona' },
          { text: 'Te ayudamos a reunir lo que piden: formularios, datos de la traila y documentos de compra o venta' },
          { text: 'Revisión de que los documentos estén completos y sin firmar antes de la firma' },
          { text: 'Firma de cada persona ante notary public, con su identificación' },
          { text: 'Si perdiste el título: te explicamos que el duplicado también es un trámite de esa oficina del estado y te ayudamos a reunir lo que piden' },
          { text: 'Quit Claim Deed', href: '/notary-public/quit-claim-deed', description: 'Si lo que quieres pasar es la propiedad de una casa o terreno, no una traila.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Qué necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Una identificación vigente con foto de cada persona que va a firmar' },
          { text: 'El título actual de la traila, si lo tienes (para un traspaso)' },
          { text: 'Los formularios que pide la oficina del estado, sin firmar' },
          { text: 'Nombres completos y direcciones de quien vende y de quien compra' },
          { text: 'Datos de la traila: marca, año, número de identificación y dónde está' },
          { text: 'Documentos de la compra o de la venta, si los tienes' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quienes compran o venden una traila (mobile home)' },
          { text: 'Dueños que perdieron el título y necesitan un duplicado' },
          { text: 'Todas las personas que firman, presentes en la oficina' },
          { text: 'Quienes entienden lo que firman y lo firman por voluntad propia' },
        ],
      },
      {
        id: 'quien-maneja', nav: 'Quién maneja el título', title: 'Quién maneja el título de una mobile home',
        items: [
          { text: 'El título de una mobile home en Nevada lo maneja la Nevada Housing Division' },
          { text: 'Las firmas del formulario de traspaso las hace cada persona ante notary public' },
          { text: 'Si perdiste el título, el duplicado también es un trámite de esa oficina' },
          { text: 'Nosotros no emitimos el título ni decidimos si te lo aprueban' },
        ],
      },
      {
        id: 'otra-cosa', nav: 'Traila o remolque', title: '¿Es una mobile home o un remolque?',
        items: [
          { text: 'Una traila o mobile home es una vivienda móvil: de ella trata esta página' },
          { text: 'Un remolque de carga, de viaje o de botes es otro tipo de vehículo, y su título se maneja en el DMV' },
          { text: 'Si no estás seguro de cuál es el tuyo, llámanos antes de venir' },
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
          { text: 'No emitimos el título: lo emite el estado.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tus documentos', body: 'Sin cita: te atendemos por orden de llegada. Trae tu ID, el título si lo tienes y los datos de la traila.' },
      { title: 'Revisamos contigo la lista que te dio la oficina del estado', body: 'Vemos contigo los formularios y los datos que te faltan para el traspaso o el duplicado.' },
      { title: 'Cada persona firma ante notary public', body: 'Confirmamos la identidad de quien vende y de quien compra, y cada uno firma frente a nosotros.' },
      { title: 'Presentas el trámite', body: 'Con los documentos firmados, haces el trámite ante la oficina del estado. Ella decide si lo aprueba.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Quit Claim Deed', body: 'Para pasar tu parte de una propiedad a otra persona.', href: '/notary-public/quit-claim-deed', image: { src: imgDocumentos, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' } },
      { title: 'Affidavit o declaración jurada', body: 'Una declaración escrita que firmas bajo juramento.', href: '/notary-public/affidavit', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
      { title: 'Carta poder', body: 'Para autorizar a alguien a hacer un trámite por ti.', href: '/notary-public/carta-poder', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Qué es una traila o mobile home?', a: 'Es una vivienda móvil. Su título en Nevada lo maneja la Nevada Housing Division. Si tu trailer es un remolque de carga, de viaje o de botes, ese título se maneja en el DMV.' },
      { q: '¿Quién emite el título?', a: 'El estado, no nosotros. Nosotros te ayudamos a reunir lo que piden y las firmas se hacen ante notary public. La oficina del estado decide si aprueba el trámite.' },
      { q: '¿Qué firmas se hacen ante notary public?', a: 'Las del formulario de traspaso: quien vende y quien compra firman frente a nosotros, cada uno con su identificación vigente con foto. Tráelos sin firmar.' },
      { q: 'Perdí el título de mi traila. ¿Pueden ayudarme?', a: 'El duplicado es un trámite de la oficina del estado. Te ayudamos a reunir lo que piden y a firmar lo que haya que firmar ante notary public. No emitimos el título ni prometemos cuánto tarda.' },
      { q: '¿Cuánto cuesta y cuánto tarda?', a: 'El trámite de la oficina del estado tiene un costo que fija esa oficina, y el tiempo lo decide ella. Lo nuestro, te lo decimos antes de empezar.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Mobile Home Title Services | Las Vegas",
  description:
    "Mobile home title paperwork in Las Vegas: signatures before a notary public for a transfer or duplicate. English or Spanish. We are not attorneys.",
  breadcrumbLabel: "Mobile Home Title Services in Las Vegas",
  service: { name: 'Mobile home title services', serviceType: 'Mobile home title notary signing' },
  hero: {
    eyebrow: "Mobile home title",
    heading: "Mobile Home Title Services",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' },
    paragraphs: [
      'If you are buying or selling a mobile home, or you lost its title, the Nevada Housing Division handles the process. We do not issue the title: we help you gather what they ask for, and each person signs before a notary public, in English or Spanish.',
      'Is your trailer a cargo, travel or boat trailer? That title is handled at the DMV, not here. This page is only for mobile homes.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "mobile home title",
    intro: 'A transfer with an incomplete paper gets stuck. We go over with you what is missing before you sign.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what each person signs and what you need to gather, without jargon.' },
      { icon: 'support', title: 'We help you gather what they ask for', body: 'We go over the forms and the mobile home information with you before the signing.' },
      { icon: 'idcard', title: 'We check IDs', body: 'Each person who signs comes with a valid photo ID.' },
      { icon: 'price', title: 'Clear price before you sign', body: 'We tell you the cost before we start.' },
      { icon: 'clock', title: 'No appointment', body: 'We serve you first come, first served. Buyers and sellers can come together.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come to the office with your documents. We tell you how to get here.' },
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
          { text: 'An explanation of who handles a mobile home title and what each person signs' },
          { text: 'We help you gather what they ask for: forms, mobile home information and purchase or sale documents' },
          { text: 'A check that the documents are complete and unsigned before the signing' },
          { text: "Each person's signature before a notary public, with their ID" },
          { text: 'If you lost the title: we explain that the duplicate is also a process handled by that state office, and we help you gather what they ask for' },
          { text: 'Quitclaim deed', href: '/en/notary-public/quit-claim-deed', description: 'If what you want to transfer is the ownership of a house or land, not a mobile home.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'What you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'A valid photo ID for each person who will sign' },
          { text: 'The current title of the mobile home, if you have it (for a transfer)' },
          { text: 'The forms the state office requires, unsigned' },
          { text: 'Full names and addresses of the seller and the buyer' },
          { text: 'Mobile home information: make, year, identification number and where it is located' },
          { text: 'Purchase or sale documents, if you have them' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People buying or selling a mobile home' },
          { text: 'Owners who lost the title and need a duplicate' },
          { text: 'Everyone who signs, present in the office' },
          { text: 'People who understand what they are signing and sign of their own free will' },
        ],
      },
      {
        id: 'quien-maneja', nav: 'Who handles the title', title: 'Who handles a mobile home title',
        items: [
          { text: 'A mobile home title in Nevada is handled by the Nevada Housing Division' },
          { text: 'The signatures on the transfer form are made by each person before a notary public' },
          { text: 'If you lost the title, the duplicate is also a process handled by that office' },
          { text: 'We do not issue the title or decide whether it is approved' },
        ],
      },
      {
        id: 'otra-cosa', nav: 'Mobile home or trailer', title: 'Is it a mobile home or a trailer?',
        items: [
          { text: 'A mobile home is a movable dwelling: this page is about those' },
          { text: 'A cargo, travel or boat trailer is a different type of vehicle, and its title is handled at the DMV' },
          { text: 'If you are not sure which one yours is, call us before you come' },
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
          { text: 'We do not issue the title: the state does.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your documents', body: 'No appointment: we serve you first come, first served. Bring your ID, the title if you have it and the mobile home information.' },
      { title: 'We go over the list the state office gave you', body: 'We review with you the forms and the information you are missing for the transfer or the duplicate.' },
      { title: 'Each person signs before a notary public', body: 'We confirm the identity of the seller and the buyer, and each one signs in front of us.' },
      { title: 'You submit the paperwork', body: 'With the signed documents, you complete the process with the state office. They decide whether to approve it.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Quitclaim deed', body: 'To transfer your share of a property to another person.', href: '/en/notary-public/quit-claim-deed', image: { src: imgDocumentos, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored binder' } },
      { title: 'Affidavit (sworn statement)', body: 'A written statement that you sign under oath.', href: '/en/notary-public/affidavit', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
      { title: 'Letter of attorney', body: 'To authorize someone to handle a matter for you.', href: '/en/notary-public/letter-of-attorney', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a gray suit seated at his desk in the office" } },
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'What is a mobile home?', a: 'It is a movable dwelling. Its title in Nevada is handled by the Nevada Housing Division. If your trailer is a cargo, travel or boat trailer, that title is handled at the DMV.' },
      { q: 'Who issues the title?', a: 'The state, not us. We help you gather what they ask for, and the signatures are made before a notary public. The state office decides whether to approve the process.' },
      { q: 'Which signatures are made before a notary public?', a: 'Those on the transfer form: the seller and the buyer sign in front of us, each with a valid photo ID. Bring the forms unsigned.' },
      { q: 'I lost my mobile home title. Can you help me?', a: 'The duplicate is a process handled by the state office. We help you gather what they ask for and sign whatever needs to be signed before a notary public. We do not issue the title or promise how long it takes.' },
      { q: 'How much does it cost and how long does it take?', a: 'The state office process has a fee set by that office, and it decides the timing. For our part, we tell you the cost before we start.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
