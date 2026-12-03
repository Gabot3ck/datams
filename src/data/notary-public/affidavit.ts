import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import imgApostillas from '../../assets/images/megamenu/datamultiservices-notary-apostillas.webp';
import imgAsesor from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: "Affidavit en Español | Las Vegas",
  description:
    "Firma tu affidavit o declaración jurada ante notary public en Las Vegas, en español. Te decimos qué traer. No somos abogados ni damos asesoría legal.",
  breadcrumbLabel: "Affidavit o Declaración Jurada en Las Vegas",
  service: { name: 'Affidavit o declaración jurada', serviceType: 'Notary Public affidavit signing' },
  hero: {
    eyebrow: "Affidavit",
    heading: "Affidavit o Declaración Jurada",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' },
    paragraphs: [
      'Un affidavit es una declaración escrita en la que juras que lo que dices es cierto. La firmas frente a un Notary Public, que te toma el juramento y certifica tu firma. Escuelas, bancos, cortes, consulados y empleadores lo piden con distintos nombres: affidavit, declaración jurada o carta jurada.',
      'Tú decides qué dice tu declaración: nosotros no decidimos el contenido. Si la institución te dio el texto, tráelo. Firmas ante notary public, en español, por orden de llegada. ¿Buscas el Affidavit of Support (I-864) para inmigración? Es otro trámite y no es esta página.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "affidavit",
    intro: 'Un affidavit se firma una sola vez y delante del Notary Public. Llega con todo listo y sin firmar, y lo resolvemos en la visita.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Te atendemos en español', body: 'Te explicamos cómo es el trámite y qué vas a jurar antes de firmar, con palabras claras.' },
      { icon: 'idcard', title: 'Confirmamos tu identidad', body: 'Un Notary Public de Nevada verifica tu ID vigente con foto y comprueba que firmas por voluntad propia.' },
      { icon: 'support', title: 'Tú decides qué dices', body: 'No decidimos el contenido de tu declaración. Si ya tienes el texto que te pidió la institución, tráelo.' },
      { icon: 'clock', title: 'Sin cita, por orden de llegada', body: 'Llegas, te atendemos y firmas en la misma visita, siempre que traigas lo necesario.' },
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
        id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
        items: [
          { text: 'Firma de tu affidavit ante notary public, con juramento' },
          { text: 'Verificación de tu identidad con una ID vigente con foto' },
          { text: 'Revisión de que el documento esté completo y sin firmar antes de empezar' },
          { text: 'Si la institución te dio un formato, te ayudamos a llenar los espacios con tus datos' },
          { text: 'Orientación sobre qué traer según quién te lo pidió' },
          { text: 'Corrección de nombre en acta de nacimiento', href: '/notary-public/correccion-nombre', description: 'Si tu affidavit es para corregir un error en un acta de Nevada, esa página explica el proceso.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Tu ID vigente con foto (licencia, pasaporte o identificación consular)' },
          { text: 'El affidavit o el texto que te pidió la institución, sin firmar' },
          { text: 'La carta o el correo de quien te lo pidió, si lo tienes, para ver qué exigen' },
          { text: 'Los datos que vas a declarar, claros y ordenados' },
          { text: 'A las demás personas que deban firmar, presentes en persona y con su ID' },
          { text: 'No firmes el documento antes de venir: la firma se hace delante del Notary Public' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas a las que una escuela, banco, corte, consulado o empleador les pidió un affidavit' },
          { text: 'Quienes deben jurar que algo es cierto y necesitan firmar delante de un Notary Public' },
          { text: 'Quienes pueden firmar en persona, con ID vigente con foto y entendiendo lo que firman' },
          { text: 'Quienes no son parte del documento: un Notary Public no puede firmar si está nombrado en él o es pariente de quien firma' },
        ],
      },
      {
        id: 'para-que', nav: 'Para qué te lo piden', title: 'Para qué te lo pueden pedir',
        intro: 'Cada institución decide qué necesita. Estos son los casos que más vemos:',
        items: [
          { text: 'Escuelas: para demostrar dónde vives o quién es tu hijo o tutor' },
          { text: 'Bancos o empresas: para confirmar un dato o declarar que perdiste un documento' },
          { text: 'Cortes y oficinas de gobierno: para aportar una declaración firmada bajo juramento' },
          { text: 'Consulados y trámites en otro país: para dejar por escrito un hecho' },
          { text: 'Empleadores o caseros: para confirmar ingresos o una situación de vivienda' },
          { text: 'Affidavit of Support (I-864)', href: '/inmigracion/affidavit-of-support', description: 'Si te lo piden para inmigración, es otro trámite: el formulario de patrocinio económico de USCIS.' },
        ],
      },
      {
        id: 'firma', nav: 'Cómo es la firma', title: 'Cómo es la firma ante notary public',
        items: [
          { text: 'Llegas con tu ID y tu documento sin firmar' },
          { text: 'El Notary Public confirma quién eres y que firmas por voluntad propia' },
          { text: 'Levantas la mano y juras que lo que declaras es cierto' },
          { text: 'Firmas delante de él y él certifica tu firma' },
          { text: 'El Notary Public no verifica si el contenido es verdadero ni si es válido: certifica tu firma y tu juramento' },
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
          { text: 'No te decimos qué declarar ni cómo presentar un hecho para que te lo acepten.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu ID y tu documento', body: 'Te atendemos sin cita, por orden de llegada. Trae el affidavit o el texto, sin firmar, y tu ID vigente con foto.' },
      { title: 'Revisamos que esté completo', body: 'Vemos que el documento tenga todos los datos y que no esté firmado. Si falta algo, te decimos qué.' },
      { title: 'Confirmamos tu identidad', body: 'El Notary Public revisa tu ID y comprueba que firmas por voluntad propia.' },
      { title: 'Juras y firmas', body: 'Juras que lo que declaras es cierto, firmas delante del Notary Public y él certifica tu firma.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Carta poder', body: 'Si necesitas que otra persona haga un trámite por ti, aquí te explicamos cómo es.', href: '/notary-public/carta-poder', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
      { title: 'Corrección de nombre en acta', body: 'Si hay un error en un acta de nacimiento de Nevada, te decimos cómo se pide la corrección.', href: '/notary-public/correccion-nombre', image: { src: imgApostillas, alt: 'Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo' } },
      { title: 'Contrato de acuerdo de pago', body: 'Si dos personas acordaron cómo pagar una cantidad, pueden firmarlo ante notary public.', href: '/notary-public/contrato-pago', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Qué hace un Notary Public aquí?', a: 'En tu país de origen, quien autentica documentos suele ser un abogado. Aquí no: un Notary Public de Nevada confirma tu identidad y certifica tu firma. No redacta documentos legales ni da asesoría.' },
      { q: '¿Qué escribo en mi affidavit?', a: 'Eso lo decides tú. No decidimos el contenido ni te decimos qué declarar. Si la institución que te lo pidió te dio un texto o un formato, tráelo. Si tienes dudas sobre qué conviene declarar, consulta con un abogado de Nevada.' },
      { q: '¿Necesito cita para firmar?', a: 'No. Te atendemos por orden de llegada. Trae tu ID vigente con foto y el documento sin firmar, y todas las personas que deban firmar deben estar presentes.' },
      { q: '¿Me aceptarán el affidavit en la escuela, el banco o el consulado?', a: 'No lo podemos prometer. Cada institución decide qué pide y qué acepta. Antes de venir, pregunta si necesitan un formato en particular, si debe llevar testigos o si piden algo más, como una apostilla.' },
      { q: '¿Es lo mismo que el Affidavit of Support (I-864)?', a: 'No. El Affidavit of Support es un formulario de inmigración y es otro trámite. Esta página es para declaraciones juradas que firmas ante notary public.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Affidavit Notarization | Las Vegas",
  description:
    "Sign your affidavit or sworn statement before a notary public in Las Vegas, in English or Spanish. We tell you what to bring. Not attorneys.",
  breadcrumbLabel: "Affidavit (Sworn Statement) in Las Vegas",
  service: { name: 'Affidavit (sworn statement)', serviceType: 'Notary Public affidavit signing' },
  hero: {
    eyebrow: "Affidavit",
    heading: "Affidavit (Sworn Statement)",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored binder' },
    paragraphs: [
      'An affidavit is a written statement in which you swear that what you say is true. You sign it in front of a Notary Public, who administers the oath and notarizes your signature. Schools, banks, courts, consulates and employers ask for it under different names: affidavit, sworn statement or sworn letter.',
      'You decide what your statement says: we do not decide the content. If the institution gave you the text, bring it. You sign before a notary public, in English or Spanish, first come, first served. Looking for the Affidavit of Support (I-864) for immigration? That is a different process and not this page.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "affidavit",
    intro: 'An affidavit is signed once, in front of the Notary Public. Arrive with everything ready and unsigned, and we handle it in one visit.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain how the process works and what you will swear to before you sign, in plain words.' },
      { icon: 'idcard', title: 'We confirm your identity', body: 'A Nevada Notary Public checks your valid photo ID and confirms that you sign of your own free will.' },
      { icon: 'support', title: 'You decide what you say', body: 'We do not decide the content of your statement. If you already have the text the institution asked for, bring it.' },
      { icon: 'clock', title: 'No appointment, first come, first served', body: 'You arrive, we serve you and you sign in the same visit, as long as you bring what is needed.' },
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
        id: 'incluye', nav: "What's included", title: "What's included in this service",
        items: [
          { text: 'Signing your affidavit before a notary public, with an oath' },
          { text: 'Verification of your identity with a valid photo ID' },
          { text: 'A check that the document is complete and unsigned before we start' },
          { text: 'If the institution gave you a form, we help you fill in the blanks with your information' },
          { text: 'Guidance on what to bring depending on who asked for it' },
          { text: 'Name correction on a birth certificate', href: '/en/notary-public/name-correction', description: 'If your affidavit is to correct an error on a Nevada record, that page explains the process.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'Your valid photo ID (driver license, passport or consular ID)' },
          { text: 'The affidavit or the text the institution asked for, unsigned' },
          { text: 'The letter or email from whoever asked for it, if you have it, to see what they require' },
          { text: 'The facts you are going to state, clear and organized' },
          { text: 'Any other people who must sign, present in person and with their ID' },
          { text: 'Do not sign the document before you come: the signature is made in front of the Notary Public' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who were asked for an affidavit by a school, bank, court, consulate or employer' },
          { text: 'People who must swear that something is true and need to sign in front of a Notary Public' },
          { text: 'People who can sign in person, with a valid photo ID and understanding what they sign' },
          { text: 'People who are not a party to the document: a Notary Public cannot sign if named in it or related to the signer' },
        ],
      },
      {
        id: 'para-que', nav: 'Why you may need one', title: 'Why you may be asked for one',
        intro: 'Each institution decides what it needs. These are the cases we see most:',
        items: [
          { text: 'Schools: to show where you live or who your child or guardian is' },
          { text: 'Banks or companies: to confirm a fact or state that you lost a document' },
          { text: 'Courts and government offices: to provide a statement signed under oath' },
          { text: 'Consulates and processes in another country: to put a fact in writing' },
          { text: 'Employers or landlords: to confirm income or a housing situation' },
          { text: 'Affidavit of Support (I-864)', href: '/en/immigration/affidavit-of-support', description: 'If you need it for immigration, it is a different process: the USCIS financial sponsorship form.' },
        ],
      },
      {
        id: 'firma', nav: 'How the signing works', title: 'How signing before a notary public works',
        items: [
          { text: 'You arrive with your ID and your unsigned document' },
          { text: 'The Notary Public confirms who you are and that you sign of your own free will' },
          { text: 'You raise your hand and swear that what you state is true' },
          { text: 'You sign in front of them and they notarize your signature' },
          { text: 'The Notary Public does not verify whether the content is true or valid: they notarize your signature and your oath' },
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
          { text: 'We do not tell you what to state or how to present a fact so that it is accepted.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your ID and your document', body: 'We serve you with no appointment, first come, first served. Bring the affidavit or the text, unsigned, and your valid photo ID.' },
      { title: 'We check that it is complete', body: 'We see that the document has all the information and is not signed. If something is missing, we tell you what.' },
      { title: 'We confirm your identity', body: 'The Notary Public checks your ID and confirms that you sign of your own free will.' },
      { title: 'You swear and sign', body: 'You swear that what you state is true, sign in front of the Notary Public and they notarize your signature.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Letter of attorney', body: 'If you need someone else to handle a matter for you, here we explain how it works.', href: '/en/notary-public/letter-of-attorney', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
      { title: 'Name correction on a record', body: 'If there is an error on a Nevada birth certificate, we tell you how the correction is requested.', href: '/en/notary-public/name-correction', image: { src: imgApostillas, alt: 'Official document with a gold seal and wine-colored ribbons on a desk, with a globe in the background' } },
      { title: 'Payment agreement', body: 'If two people agreed on how to pay an amount, they can sign it before a notary public.', href: '/en/notary-public/payment-agreement', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a gray suit seated at his desk in the office" } },
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'What does a Notary Public do here?', a: 'In many countries, the person who authenticates documents is often an attorney. Here that is not the case: a Nevada Notary Public confirms your identity and notarizes your signature. They do not draft legal documents or give advice.' },
      { q: 'What do I write in my affidavit?', a: 'That is up to you. We do not decide the content or tell you what to state. If the institution that asked for it gave you a text or a form, bring it. If you have questions about what is best to state, consult a Nevada attorney.' },
      { q: 'Do I need an appointment to sign?', a: 'No. We serve you first come, first served. Bring your valid photo ID and the unsigned document, and everyone who must sign needs to be present.' },
      { q: 'Will my affidavit be accepted at the school, bank or consulate?', a: 'We cannot promise that. Each institution decides what it requires and what it accepts. Before you come, ask whether they need a particular form, whether it needs witnesses or whether they ask for something else, such as an apostille.' },
      { q: 'Is it the same as the Affidavit of Support (I-864)?', a: 'No. The Affidavit of Support is an immigration form and a different process. This page is for sworn statements that you sign before a notary public.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
