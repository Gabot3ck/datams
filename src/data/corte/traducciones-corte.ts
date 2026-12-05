import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { NO_CUBRE_CORTE, NO_CUBRE_CORTE_EN } from './shared';

import imgDivorcio from '../../assets/images/notary-public/datamultiservices-notary-public-contrato-renta-las-vegas.webp';
import imgCustodia from '../../assets/images/notary-public/datamultiservices-notary-public-permiso-salida-menores-las-vegas.webp';
import imgReclamo from '../../assets/images/notary-public/datamultiservices-notary-public-contrato-pago-las-vegas.webp';
import imgTraduccion from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';

const es: ServicePageContent = {
  title: 'Traducción de Documentos para la Corte | Las Vegas',
  description: 'Traducción completa al inglés de tus documentos para un caso en la corte, con la certificación firmada por quien traduce. La corte decide si la acepta.',
  breadcrumbLabel: 'Traducción de Documentos para la Corte en Las Vegas',
  service: { name: 'Traducción de documentos para la corte', serviceType: 'Document translation with translator certification' },
  hero: {
    eyebrow: 'Formularios Corte',
    heading: 'Traducción de Documentos para la Corte',
    headingAccent: 'en Las Vegas',
    image: { src: imgTraduccion, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
    paragraphs: [
      'Si tu caso está en la corte y tus documentos están en español, como actas, contratos, recibos o mensajes, pueden necesitar una traducción al inglés para presentarlos. Aquí traducimos tus documentos completos al inglés, con la certificación firmada por quien traduce.',
      'La certificación es la firma de quien traduce, que dice que la traducción está completa y es exacta. No es un sello del gobierno ni de la corte, y la corte decide si la acepta. No ofrecemos intérpretes para audiencias. Te atendemos por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué traducir tus documentos con',
    headingAccent: 'nosotros',
    intro: 'Una traducción incompleta puede devolverte el documento. La traducimos completa, con todo lo que aparece en el original.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Traducción completa', body: 'Traducimos todo el documento, con sellos y notas, sin resumir.' },
      { icon: 'idcard', title: 'Certificación firmada', body: 'Quien traduce firma la certificación de que la traducción está completa y es exacta.' },
      { icon: 'support', title: 'Tus documentos, tu caso', body: 'Traducimos lo que tú nos traes. No elegimos qué presentas ni cómo se usa en tu caso.' },
      { icon: 'clock', title: 'Te decimos qué incluye', body: 'Antes de empezar, te explicamos qué documentos traducimos y cómo se entregan.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus documentos originales o copias. Te decimos cómo llegar.' },
      { icon: 'pin', title: 'Por orden de llegada', body: 'Te atendemos sin cita. Si es urgente, llámanos antes de venir.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que incluye',
    headingAccent: 'este servicio',
    groups: [
      {
        id: 'incluye',
        nav: 'Qué incluye',
        title: 'Qué incluye este servicio',
        items: [
          { text: 'Traducción completa al inglés de actas, contratos, recibos, mensajes y otros documentos de tu caso' },
          { text: 'Certificación firmada por quien traduce, que dice que la traducción está completa y es exacta' },
          { text: 'Una copia de la traducción lista para entregar' },
          { text: 'Traducimos los documentos que tú decidas, según lo que te pidió la corte o tu abogado' },
        ],
      },
      {
        id: 'corte',
        nav: 'Qué decide la corte',
        title: 'Qué decide la corte, no nosotros',
        items: [
          { text: 'La corte decide si acepta tu traducción y en qué forma la quiere' },
          { text: 'Si no sabes si tu documento necesita traducción, pregunta a la corte o a tu abogado' },
          { text: 'No ofrecemos intérpretes para audiencias: si necesitas uno, pregunta a la corte' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Los documentos que quieres traducir: el original o una copia legible' },
          { text: 'Tu identificación' },
          { text: 'Si la corte o tu abogado te pidió algo específico, tráelo escrito' },
        ],
      },
      {
        id: 'no-cubre',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: NO_CUBRE_CORTE.map((text) => ({ text })),
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada. Trae los documentos que quieres traducir.' },
      { title: 'Revisamos tus documentos', body: 'Confirmamos qué se va a traducir y qué idioma tiene cada documento.' },
      { title: 'Traducimos tus documentos', body: 'Los traducimos completos al inglés, con sellos y notas. Quien traduce firma la certificación.' },
      { title: 'Recibes la traducción', body: 'Te entregamos la traducción con la certificación firmada. Tú decides cómo presentarla.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Formularios de Small Claims', body: 'Para reclamos de dinero de hasta $10,000.', href: '/corte/small-claims', image: { src: imgReclamo, alt: 'Una mano señala un acuerdo de pago mientras otra firma con una pluma, sobre la compuerta trasera de una camioneta' } },
      { title: 'Formularios de divorcio', body: 'Llenamos los formularios con tus datos, en español.', href: '/corte/divorcios', image: { src: imgDivorcio, alt: 'Una persona firma un documento sobre una mesa blanca mientras otra mano le señala dónde, con una caja de cartón y una planta al fondo' } },
      { title: 'Formularios de custodia de niños', body: 'Tu solicitud de custodia, con lo que tú decidas pedir.', href: '/corte/custodia-ninos', image: { src: imgCustodia, alt: 'Mano de un adulto en la manija de una maleta y la mano de una niña con mochila de colores y un osito de peluche, en un aeropuerto' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Qué es la certificación del traductor?', a: 'Es una declaración firmada por quien traduce, que dice que la traducción está completa y es exacta. No es un sello del gobierno ni de la corte.' },
      { q: '¿La corte va a aceptar mi traducción?', a: 'Eso lo decide la corte. No prometemos que la acepte. Si tienes dudas sobre lo que pide, pregunta a la corte o a tu abogado.' },
      { q: '¿Necesito traducir todos mis documentos?', a: 'Depende de tu caso y de lo que pida la corte. No damos asesoría legal: pregunta a la corte o a tu abogado qué documentos debes presentar.' },
      { q: '¿Ofrecen intérpretes para la audiencia?', a: 'No. No ofrecemos intérpretes para audiencias. Si necesitas uno, pregunta a la corte.' },
      { q: '¿Quién traduce mis documentos?', a: 'Antes de empezar te decimos quién traduce tus documentos y cómo se entrega la certificación.' },
      { q: '¿Necesito cita para venir?', a: 'No. Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Document Translation for Court | Las Vegas',
  description: "Complete English translation of your documents for a court case, with the translator's certification. The court decides whether to accept it.",
  breadcrumbLabel: 'Document Translation for Court in Las Vegas',
  service: { name: 'Document translation for court', serviceType: 'Document translation with translator certification' },
  hero: {
    eyebrow: 'Court Forms',
    heading: 'Document Translation for Court',
    headingAccent: 'in Las Vegas',
    image: { src: imgTraduccion, alt: 'Hands on some documents on a table next to two closed passports, a dictionary and an open burgundy suitcase' },
    paragraphs: [
      "If your case is in court and your documents are in Spanish, such as certificates, contracts, receipts or messages, they may need an English translation to be filed. We translate your documents in full into English, with the translator's certification signed by whoever translates.",
      "The certification is the translator's signature, stating that the translation is complete and accurate. It is not a seal from the government or from the court, and the court decides whether to accept it. We do not offer interpreters for hearings. Our office is first come, first served.",
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why translate your documents with',
    headingAccent: 'us',
    intro: 'An incomplete translation can send your document back. We translate it in full, with everything that appears on the original.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Complete translation', body: 'We translate the whole document, with stamps and notes, without summarizing.' },
      { icon: 'idcard', title: 'Signed certification', body: "The translator signs the certification that the translation is complete and accurate." },
      { icon: 'support', title: 'Your documents, your case', body: 'We translate what you bring us. We do not choose what you file or how it is used in your case.' },
      { icon: 'clock', title: 'We tell you what is included', body: 'Before we start, we explain which documents we translate and how they are delivered.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your original documents or copies. We tell you how to get here.' },
      { icon: 'pin', title: 'First come, first served', body: 'Walk-ins welcome. If it is urgent, call us before you come.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything included',
    headingAccent: 'in this service',
    groups: [
      {
        id: 'incluye',
        nav: "What's included",
        title: 'What this service includes',
        items: [
          { text: 'Complete English translation of certificates, contracts, receipts, messages and other documents for your case' },
          { text: "The translator's certification, signed by whoever translates, stating that the translation is complete and accurate" },
          { text: 'A copy of the translation ready to hand in' },
          { text: 'We translate the documents you choose, based on what the court or your attorney asked for' },
        ],
      },
      {
        id: 'corte',
        nav: 'What the court decides',
        title: 'What the court decides, not us',
        items: [
          { text: 'The court decides whether to accept your translation and in what form it wants it' },
          { text: 'If you do not know whether your document needs translation, ask the court or your attorney' },
          { text: 'We do not offer interpreters for hearings: if you need one, ask the court' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'The documents you want translated: the original or a legible copy' },
          { text: 'Your ID' },
          { text: 'If the court or your attorney asked for something specific, bring it in writing' },
        ],
      },
      {
        id: 'no-cubre',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: NO_CUBRE_CORTE_EN.map((text) => ({ text })),
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served. Bring the documents you want translated.' },
      { title: 'We review your documents', body: 'We confirm what will be translated and what language each document is in.' },
      { title: 'We translate your documents', body: "We translate them in full into English, with stamps and notes. The translator signs the certification." },
      { title: 'You receive the translation', body: 'We hand you the translation with the signed certification. You decide how to file it.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Small claims forms', body: 'For money claims of up to $10,000.', href: '/en/court/small-claims', image: { src: imgReclamo, alt: 'One hand points to a payment agreement while another signs with a pen, on the tailgate of a pickup truck' } },
      { title: 'Divorce forms', body: 'We fill out the forms with your information, in plain language.', href: '/en/court/divorce', image: { src: imgDivorcio, alt: 'A person signs a document on a white table while another hand points to where, with a cardboard box and a plant in the background' } },
      { title: 'Child custody forms', body: 'Your custody petition, with what you decide to ask for.', href: '/en/court/child-custody', image: { src: imgCustodia, alt: "An adult's hand on a suitcase handle and the hand of a girl with a colorful backpack and a teddy bear, in an airport" } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: "What is the translator's certification?", a: 'It is a signed statement by whoever translates, stating that the translation is complete and accurate. It is not a seal from the government or from the court.' },
      { q: 'Will the court accept my translation?', a: 'The court decides that. We do not promise that it will accept it. If you have questions about what it asks for, ask the court or your attorney.' },
      { q: 'Do I need to translate all my documents?', a: 'It depends on your case and on what the court asks for. We do not give legal advice: ask the court or your attorney which documents you must file.' },
      { q: 'Do you offer interpreters for the hearing?', a: 'No. We do not offer interpreters for hearings. If you need one, ask the court.' },
      { q: 'Who translates my documents?', a: "Before we start, we tell you who translates your documents and how the certification is delivered." },
      { q: 'Do I need an appointment to come in?', a: 'No. We see you first come, first served. If it is urgent, call us before you come.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
