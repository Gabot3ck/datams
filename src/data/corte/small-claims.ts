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
  title: 'Formularios de Small Claims | Las Vegas',
  description: 'Te ayudamos a llenar en español los formularios de Small Claims, la corte para reclamos de dinero de hasta $10,000. No somos abogados.',
  breadcrumbLabel: 'Formularios de Small Claims en Las Vegas',
  service: { name: 'Formularios de Small Claims', serviceType: 'Small claims form preparation' },
  hero: {
    eyebrow: 'Formularios Corte',
    heading: 'Formularios de Small Claims',
    headingAccent: 'en Las Vegas',
    image: { src: imgReclamo, alt: 'Una mano señala un acuerdo de pago mientras otra firma con una pluma, sobre la compuerta trasera de una camioneta' },
    notice: 'El Civil Law Self-Help Center de Clark County tiene gratis los formularios y la información de Small Claims en civillawselfhelpcenter.org. Si prefieres que te ayudemos en español, aquí estamos.',
    paragraphs: [
      'Small Claims, o corte de reclamos menores, es la corte de Nevada para demandas de dinero de hasta $10,000 (NRS 73.010): una deuda que no te pagan, un depósito que no te devuelven, un trabajo sin pagar. Aquí te ayudamos a llenar los formularios en español, con tus datos y con lo que tú decidas reclamar.',
      'No somos abogados ni damos asesoría legal. En Small Claims no hace falta abogado, pero nadie más puede presentarse por ti en la audiencia, solo un abogado. Te atendemos por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué llenar tus formularios de Small Claims con',
    headingAccent: 'nosotros',
    intro: 'Un dato mal escrito, como el nombre de la otra persona o la dirección donde se le entrega la demanda, puede retrasar tu reclamo. Lo repasamos contigo antes de presentar.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Te explicamos cada campo', body: 'Los formularios están en inglés. Te decimos qué pide cada parte, en español.' },
      { icon: 'support', title: 'Tú decides qué reclamas', body: 'Escribimos lo que tú decidas reclamar. No elegimos por ti cuánto pedir ni tu estrategia.' },
      { icon: 'idcard', title: 'Tú revisas y firmas', body: 'Lees todo con calma. Lo que presentas es tuyo.' },
      { icon: 'price', title: 'Conoces la opción gratuita', body: 'Te decimos que el Civil Law Self-Help Center da los formularios gratis. Tú eliges dónde llenarlos.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus documentos. Te decimos cómo llegar.' },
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
          { text: 'Te explicamos qué formularios se llenan en Small Claims y qué datos pide cada uno' },
          { text: 'Llenamos los formularios con tus datos, los de la otra parte y lo que tú decidas reclamar' },
          { text: 'Revisamos que nombres, direcciones y montos coincidan con tus documentos' },
          { text: 'Tú revisas todas las respuestas y firmas' },
        ],
      },
      {
        id: 'small',
        nav: 'Cómo es Small Claims',
        title: 'Cómo funciona Small Claims',
        intro: 'Según la Las Vegas Justice Court y el Civil Law Self-Help Center:',
        items: [
          { text: 'Es para demandas civiles de $10,000 o menos' },
          { text: 'No hace falta abogado, y puedes llevar uno si quieres' },
          { text: 'Nadie más puede presentarse por ti en la audiencia, solo un abogado' },
          { text: 'Los procedimientos y los formularios de la Las Vegas Justice Court son distintos de los de otras justice courts de Clark County, como North Las Vegas o Henderson' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación' },
          { text: 'El nombre completo y la dirección de la persona o empresa a la que reclamas' },
          { text: 'Los papeles del reclamo: contrato, recibos, mensajes o fotos' },
          { text: 'El monto que decidas reclamar y cómo lo calculaste' },
          { text: 'Si un documento está en otro idioma, avísanos: puede necesitar traducción', href: '/corte/traducciones-corte' },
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
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada. Trae tu identificación y los papeles de tu reclamo.' },
      { title: 'Revisamos tu reclamo y tus papeles', body: 'Confirmamos contigo qué datos pide cada formulario. Si tu caso es complejo o pasa de $10,000, te decimos que hables con un abogado.' },
      { title: 'Llenamos contigo los formularios', body: 'Los llenamos en español con tus datos y con lo que tú decidas reclamar. Tú revisas cada respuesta.' },
      { title: 'Firmas y presentas tú', body: 'Los firmas y los presentas en la corte. Tú vas a la audiencia y el juez decide.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Traducción de documentos para la corte', body: 'Traducción completa al inglés, con la certificación firmada por quien traduce.', href: '/corte/traducciones-corte', image: { src: imgTraduccion, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' } },
      { title: 'Formularios de divorcio', body: 'Llenamos los formularios con tus datos, en español.', href: '/corte/divorcios', image: { src: imgDivorcio, alt: 'Una persona firma un documento sobre una mesa blanca mientras otra mano le señala dónde, con una caja de cartón y una planta al fondo' } },
      { title: 'Formularios de custodia de niños', body: 'Tu solicitud de custodia, con lo que tú decidas pedir.', href: '/corte/custodia-ninos', image: { src: imgCustodia, alt: 'Mano de un adulto en la manija de una maleta y la mano de una niña con mochila de colores y un osito de peluche, en un aeropuerto' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuánto dinero se puede reclamar en Small Claims?', a: 'Hasta $10,000 (NRS 73.010), según la Las Vegas Justice Court. Si tu reclamo es mayor, habla con un abogado para saber qué te conviene.' },
      { q: '¿Necesito un abogado?', a: 'En Small Claims no hace falta, según la corte. Puedes llevar uno si quieres. Nosotros no somos abogados y no vamos a la audiencia contigo.' },
      { q: '¿Puede alguien ir a la audiencia por mí?', a: 'Según la corte, nadie más puede presentarse por ti, solo un abogado. Nosotros tampoco: no hablamos por ti.' },
      { q: '¿Cuánto tarda y qué decide el juez?', a: 'Lo decide la corte. No prometemos lo que decida el juez ni cuánto tarde.' },
      { q: '¿La corte tiene ayuda gratuita para Small Claims?', a: 'Sí. El Civil Law Self-Help Center tiene los formularios y la información en civillawselfhelpcenter.org. Puedes usarlo o venir con nosotros: tú decides.' },
      { q: '¿Necesito cita para venir?', a: 'No. Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Small Claims Form Help | Las Vegas',
  description: 'We help you fill out small claims forms in English or Spanish, the court for money claims of up to $10,000. We are not attorneys.',
  breadcrumbLabel: 'Small Claims Form Help in Las Vegas',
  service: { name: 'Small claims forms', serviceType: 'Small claims form preparation' },
  hero: {
    eyebrow: 'Court Forms',
    heading: 'Small Claims Form Help',
    headingAccent: 'in Las Vegas',
    image: { src: imgReclamo, alt: 'One hand points to a payment agreement while another signs with a pen, on the tailgate of a pickup truck' },
    notice: 'The Clark County Civil Law Self-Help Center has the small claims forms and information for free at civillawselfhelpcenter.org. If you would rather have help in English or Spanish, we are here.',
    paragraphs: [
      'Small claims court is the Nevada court for money claims of up to $10,000 (NRS 73.010): a debt that is not paid, a deposit that is not returned, work that was not paid for. We help you fill out the forms in English or Spanish, with your information and what you decide to claim.',
      'We are not attorneys and do not give legal advice. You do not need an attorney in small claims, but no one else can appear for you at the hearing, only an attorney. Our office is first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why fill out your small claims forms with',
    headingAccent: 'us',
    intro: 'A wrong detail, such as the other person\'s name or the address where the claim is delivered, can delay your case. We go over it with you before you file.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'We explain every field', body: 'The forms are in English. We tell you what each part asks for, in plain language.' },
      { icon: 'support', title: 'You decide what to claim', body: 'We write what you decide to claim. We do not choose for you how much to ask for or your strategy.' },
      { icon: 'idcard', title: 'You review and sign', body: 'You read everything calmly. What you file is yours.' },
      { icon: 'price', title: 'You know the free option', body: 'We tell you the Civil Law Self-Help Center gives the forms for free. You choose where to fill them out.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your documents. We tell you how to get here.' },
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
          { text: 'We explain which forms are filled out in small claims and what each one asks for' },
          { text: 'We fill out the forms with your details, the other party\'s and what you decide to claim' },
          { text: 'We check that names, addresses and amounts match your documents' },
          { text: 'You review every answer and sign' },
        ],
      },
      {
        id: 'small',
        nav: 'How small claims works',
        title: 'How small claims works',
        intro: 'According to the Las Vegas Justice Court and the Civil Law Self-Help Center:',
        items: [
          { text: 'It is for civil claims of $10,000 or less' },
          { text: 'You do not need an attorney, and you may bring one if you want' },
          { text: 'No one else can appear for you at the hearing, only an attorney' },
          { text: 'The procedures and forms of the Las Vegas Justice Court are different from those of other Clark County justice courts, such as North Las Vegas or Henderson' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your ID' },
          { text: 'The full name and address of the person or company you are claiming against' },
          { text: 'The papers for your claim: contract, receipts, messages or photos' },
          { text: 'The amount you decide to claim and how you worked it out' },
          { text: 'If a document is in another language, tell us: it may need translation', href: '/en/court/court-translations' },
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
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served. Bring your ID and the papers for your claim.' },
      { title: 'We review your claim and your papers', body: 'We confirm with you what each form asks for. If your case is complex or goes over $10,000, we tell you to talk to an attorney.' },
      { title: 'We fill out the forms with you', body: 'We fill them out in plain language with your information and what you decide to claim. You review every answer.' },
      { title: 'You sign and file', body: 'You sign them and file them with the court. You go to the hearing and the judge decides.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Document translation for court', body: "Complete English translation, with the translator's certification.", href: '/en/court/court-translations', image: { src: imgTraduccion, alt: 'Hands on some documents on a table next to two closed passports, a dictionary and an open burgundy suitcase' } },
      { title: 'Divorce forms', body: 'We fill out the forms with your information, in plain language.', href: '/en/court/divorce', image: { src: imgDivorcio, alt: 'A person signs a document on a white table while another hand points to where, with a cardboard box and a plant in the background' } },
      { title: 'Child custody forms', body: 'Your custody petition, with what you decide to ask for.', href: '/en/court/child-custody', image: { src: imgCustodia, alt: "An adult's hand on a suitcase handle and the hand of a girl with a colorful backpack and a teddy bear, in an airport" } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'How much money can I claim in small claims?', a: 'Up to $10,000 (NRS 73.010), according to the Las Vegas Justice Court. If your claim is larger, talk to an attorney to learn what is best for you.' },
      { q: 'Do I need an attorney?', a: 'Not in small claims, according to the court. You may bring one if you want. We are not attorneys and we do not go to the hearing with you.' },
      { q: 'Can someone go to the hearing for me?', a: 'According to the court, no one else can appear for you, only an attorney. We cannot either: we do not speak for you.' },
      { q: 'How long does it take and what does the judge decide?', a: 'The court decides. We do not promise what the judge will decide or how long it will take.' },
      { q: 'Does the court have free help for small claims?', a: 'Yes. The Civil Law Self-Help Center has the forms and information at civillawselfhelpcenter.org. You can use it or come to us: you decide.' },
      { q: 'Do I need an appointment to come in?', a: 'No. We see you first come, first served. If it is urgent, call us before you come.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
