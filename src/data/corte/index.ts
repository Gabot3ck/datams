import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { NO_CUBRE_CORTE, NO_CUBRE_CORTE_EN } from './shared';

import imgCorte from '../../assets/images/megamenu/datamultiservices-corte.webp';
import imgDivorcio from '../../assets/images/notary-public/datamultiservices-notary-public-contrato-renta-las-vegas.webp';
import imgCustodia from '../../assets/images/notary-public/datamultiservices-notary-public-permiso-salida-menores-las-vegas.webp';
import imgReclamo from '../../assets/images/notary-public/datamultiservices-notary-public-contrato-pago-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';

const es: ServicePageContent = {
  title: 'Formularios de Corte en Español | Las Vegas',
  description: 'Te ayudamos a llenar los formularios de la corte en español: divorcios, custodia, órdenes de protección y Small Claims. No somos abogados.',
  breadcrumbLabel: 'Formularios de Corte en Español en Las Vegas',
  service: { name: 'Formularios de corte', serviceType: 'Court form preparation' },
  hero: {
    eyebrow: 'Formularios Corte',
    heading: 'Formularios de Corte en Español',
    headingAccent: 'en Las Vegas',
    image: { src: imgCorte, alt: 'Manos sobre una pila de formularios con marcadores amarillos, junto a una laptop con un formulario en pantalla, una taza de té y un dibujo de una familia en un tablero de corcho' },
    notice: 'La corte de Clark County tiene Self-Help Centers gratuitos con formularios e instrucciones. Si prefieres que te ayudemos en español en nuestra oficina, aquí estamos.',
    paragraphs: [
      'Los trámites de la corte piden formularios exactos, en inglés y con plazos. Aquí te ayudamos a llenar los formularios con tus datos y tus decisiones, en español: divorcios, custodia de niños, órdenes de protección, Small Claims y traducciones de tus documentos.',
      'No somos abogados ni damos asesoría legal. Preparamos formularios; las decisiones y la audiencia son tuyas. Te atendemos por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué llenar tus formularios de la corte con',
    headingAccent: 'nosotros',
    intro: 'Un formulario incompleto o mal llenado puede devolverte el trámite. Los repasamos contigo, en español, antes de que los presentes.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué pide cada campo del formulario, sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides', body: 'Llenamos con la información y las decisiones que tú nos das. No elegimos por ti qué pedir.' },
      { icon: 'idcard', title: 'Tú revisas y firmas', body: 'Lees todo con calma. La firma y lo que presentas son tuyos.' },
      { icon: 'price', title: 'Conoces la ayuda gratuita', body: 'Te decimos que la corte tiene Self-Help Centers gratuitos. Tú eliges dónde llenar tus formularios.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus documentos. Te decimos cómo llegar.' },
      { icon: 'pin', title: 'Por orden de llegada', body: 'Te atendemos sin cita. Si es urgente, llámanos antes de venir.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que necesitas',
    headingAccent: 'saber antes de venir',
    groups: [
      {
        id: 'servicios',
        nav: 'Nuestros servicios',
        title: 'Nuestros servicios de formularios de corte',
        items: [
          { text: 'Formularios de divorcio', href: '/corte/divorcios', description: 'Llenado de los formularios con tus datos.' },
          { text: 'Formularios de custodia de niños', href: '/corte/custodia-ninos', description: 'Tu solicitud de custodia, con lo que tú decidas pedir.' },
          { text: 'Formularios de orden de protección', href: '/corte/ordenes-proteccion', description: 'La solicitud por violencia doméstica es gratis. Hay ayuda gratuita y, en una emergencia, el 911.' },
          { text: 'Formularios de Small Claims', href: '/corte/small-claims', description: 'Reclamos de dinero de hasta $10,000.' },
          { text: 'Traducción de documentos para la corte', href: '/corte/traducciones-corte', description: 'Traducción completa al inglés, con la certificación firmada por quien traduce.' },
        ],
      },
      {
        id: 'caso',
        nav: '¿Cuál es tu caso?',
        title: '¿Cuál es tu caso?',
        items: [
          { text: 'Me quiero divorciar', href: '/corte/divorcios', description: 'Qué formularios se llenan y cuándo conviene un abogado.' },
          { text: 'Necesito resolver la custodia de mis hijos', href: '/corte/custodia-ninos', description: 'Qué datos necesitas para tu solicitud.' },
          { text: 'Necesito protegerme de alguien', href: '/corte/ordenes-proteccion', description: 'Primero tu seguridad. La solicitud por violencia doméstica es gratis.' },
          { text: 'Alguien me debe dinero', href: '/corte/small-claims', description: 'Cuándo aplica Small Claims y qué llevar.' },
          { text: 'Mi documento está en español y lo piden en inglés', href: '/corte/traducciones-corte', description: 'Qué incluye una traducción para la corte.' },
        ],
      },
      {
        id: 'gratis',
        nav: 'Ayuda gratuita',
        title: 'Ayuda gratuita de la corte',
        intro: 'Según la corte de Clark County:',
        items: [
          { text: 'El Family Law Self-Help Center ofrece gratis formularios de divorcio, custodia y otros casos de familia, con instrucciones y revisión de lo que ya llenaste' },
          { text: 'Está en el primer piso del Family Courts and Services Center, 601 N. Pecos, Las Vegas, y sus formularios están en familylawselfhelpcenter.org' },
          { text: 'Tiene clases gratuitas, algunas en español' },
          { text: 'Para Small Claims, el Civil Law Self-Help Center tiene los formularios y la información en civillawselfhelpcenter.org' },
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
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada. Trae tu identificación y los documentos de tu caso.' },
      { title: 'Repasamos contigo el formulario que vas a presentar', body: 'Revisamos contigo el trámite que decidiste hacer y qué datos pide el formulario. Si no sabes qué pedir o tu caso es complejo, te decimos que hables con un abogado o con el Self-Help Center de la corte.' },
      { title: 'Llenamos contigo y presentas tú', body: 'Llenamos los formularios con tus datos. Tú revisas cada respuesta, firmas y los presentas en la corte.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Lo que más nos piden',
    heading: 'Los servicios que',
    headingAccent: 'más nos piden',
    cards: [
      { title: 'Formularios de divorcio', body: 'Llenamos los formularios con tus datos, en español.', href: '/corte/divorcios', image: { src: imgDivorcio, alt: 'Una persona firma un documento sobre una mesa blanca mientras otra mano le señala dónde, con una caja de cartón y una planta al fondo' } },
      { title: 'Formularios de custodia de niños', body: 'Tu solicitud de custodia, con lo que tú decidas pedir.', href: '/corte/custodia-ninos', image: { src: imgCustodia, alt: 'Mano de un adulto en la manija de una maleta y la mano de una niña con mochila de colores y un osito de peluche, en un aeropuerto' } },
      { title: 'Formularios de Small Claims', body: 'Para reclamos de dinero de hasta $10,000.', href: '/corte/small-claims', image: { src: imgReclamo, alt: 'Una mano señala un acuerdo de pago mientras otra firma con una pluma, sobre la compuerta trasera de una camioneta' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Son abogados?', a: 'No. No somos abogados ni damos asesoría legal. Te ayudamos a llenar formularios con la información que tú nos das. Si tu caso es complejo, te recomendamos hablar con un abogado.' },
      { q: '¿Van conmigo a la audiencia?', a: 'No. No representamos a nadie ante la corte ni hablamos por ti. Te explicamos cómo llenar los formularios; la audiencia es tuya.' },
      { q: '¿Qué formulario debo llenar?', a: 'Depende de lo que quieras pedir a la corte, y eso lo decides tú, o lo decides con un abogado. Nosotros te ayudamos a llenar el formulario una vez que sabes qué vas a presentar.' },
      { q: '¿La corte tiene ayuda gratuita?', a: 'Sí. El Family Law Self-Help Center (casos de familia) y el Civil Law Self-Help Center (Small Claims) dan formularios e información sin costo. Puedes usarlos o venir con nosotros: tú decides.' },
      { q: '¿Necesito cita para venir?', a: 'No. Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
      { q: '¿Me atienden en inglés?', a: 'Sí. Te atendemos en español y en inglés.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Court Form Help in English and Spanish | Las Vegas',
  description: 'We help you fill out court forms in English or Spanish: divorce, child custody, protection orders and small claims. We are not attorneys.',
  breadcrumbLabel: 'Court Forms Help in Las Vegas',
  service: { name: 'Court forms', serviceType: 'Court form preparation' },
  hero: {
    eyebrow: 'Court Forms',
    heading: 'Court Forms Help',
    headingAccent: 'in Las Vegas',
    image: { src: imgCorte, alt: 'Hands on a stack of forms with yellow tabs, next to a laptop showing a form, a cup of tea and a child\'s drawing of a family on a corkboard' },
    notice: 'The Clark County court has free Self-Help Centers with forms and instructions. If you would rather have help in English or Spanish at our office, we are here.',
    paragraphs: [
      'Court filings ask for exact forms, in English, with deadlines. We help you fill them out with your information and your decisions, in English or Spanish: divorce, child custody, protection orders, small claims and translations of your documents.',
      'We are not attorneys and do not give legal advice. We prepare forms; the decisions and the hearing are yours. Our office is first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why fill out your court forms with',
    headingAccent: 'us',
    intro: 'An incomplete or incorrect form can send your filing back. We go over it with you, in plain language, before you file.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what each field of the form asks for, in plain language.' },
      { icon: 'support', title: 'You decide', body: 'We fill in the information and the decisions you give us. We do not choose for you what to ask for.' },
      { icon: 'idcard', title: 'You review and sign', body: 'You read everything calmly. The signature and what you file are yours.' },
      { icon: 'price', title: 'You know about the free help', body: 'We tell you the court has free Self-Help Centers. You choose where to fill out your forms.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your documents. We tell you how to get here.' },
      { icon: 'pin', title: 'First come, first served', body: 'Walk-ins welcome. If it is urgent, call us before you come.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything you need',
    headingAccent: 'to know before you come',
    groups: [
      {
        id: 'servicios',
        nav: 'Our services',
        title: 'Our court form services',
        items: [
          { text: 'Divorce forms', href: '/en/court/divorce', description: 'We fill out the forms with your information.' },
          { text: 'Child custody forms', href: '/en/court/child-custody', description: 'Your custody petition, with what you decide to ask for.' },
          { text: 'Protection order forms', href: '/en/court/restraining-orders', description: 'The domestic violence application is free. Free help exists and, in an emergency, 911.' },
          { text: 'Small claims forms', href: '/en/court/small-claims', description: 'Money claims of up to $10,000.' },
          { text: 'Document translation for court', href: '/en/court/court-translations', description: "Complete English translation, with the translator's certification." },
        ],
      },
      {
        id: 'caso',
        nav: "What's your case?",
        title: "What's your case?",
        items: [
          { text: 'I want a divorce', href: '/en/court/divorce', description: 'Which forms are filled out and when an attorney makes sense.' },
          { text: 'I need to settle custody of my children', href: '/en/court/child-custody', description: 'What information you need for your petition.' },
          { text: 'I need protection from someone', href: '/en/court/restraining-orders', description: 'Your safety comes first. The domestic violence application is free.' },
          { text: 'Someone owes me money', href: '/en/court/small-claims', description: 'When small claims applies and what to bring.' },
          { text: 'My document is in Spanish and they ask for English', href: '/en/court/court-translations', description: 'What a translation for court includes.' },
        ],
      },
      {
        id: 'gratis',
        nav: 'Free help',
        title: 'Free help from the court',
        intro: 'According to the Clark County court:',
        items: [
          { text: 'The Family Law Self-Help Center offers free divorce, custody and other family law forms, with instructions and a review of what you already filled out' },
          { text: 'It is on the first floor of the Family Courts and Services Center, 601 N. Pecos, Las Vegas, and its forms are at familylawselfhelpcenter.org' },
          { text: 'It offers free classes, some in Spanish' },
          { text: 'For small claims, the Civil Law Self-Help Center has the forms and information at civillawselfhelpcenter.org' },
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
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served. Bring your ID and the documents for your case.' },
      { title: 'We go over the form you are filing with you', body: 'We go over the filing you decided to make and what the form asks for. If you do not know what to ask for or your case is complex, we tell you to talk to an attorney or the court Self-Help Center.' },
      { title: 'We fill it out with you and you file', body: 'We fill out the forms with your information. You review every answer, sign and file them with the court.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Most requested',
    heading: 'The services',
    headingAccent: 'people ask for most',
    cards: [
      { title: 'Divorce forms', body: 'We fill out the forms with your information, in plain language.', href: '/en/court/divorce', image: { src: imgDivorcio, alt: 'A person signs a document on a white table while another hand points to where, with a cardboard box and a plant in the background' } },
      { title: 'Child custody forms', body: 'Your custody petition, with what you decide to ask for.', href: '/en/court/child-custody', image: { src: imgCustodia, alt: "An adult's hand on a suitcase handle and the hand of a girl with a colorful backpack and a teddy bear, in an airport" } },
      { title: 'Small claims forms', body: 'For money claims of up to $10,000.', href: '/en/court/small-claims', image: { src: imgReclamo, alt: 'One hand points to a payment agreement while another signs with a pen, on the tailgate of a pickup truck' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Are you attorneys?', a: 'No. We are not attorneys and do not give legal advice. We help you fill out forms with the information you give us. If your case is complex, we recommend talking to an attorney.' },
      { q: 'Will you come with me to the hearing?', a: 'No. We do not represent anyone in court and we do not speak for you. We explain how to fill out the forms; the hearing is yours.' },
      { q: 'Which form do I need to fill out?', a: 'It depends on what you want to ask the court for, and that is up to you, or to you and an attorney. We help you fill out the form once you know what you will file.' },
      { q: 'Does the court have free help?', a: 'Yes. The Family Law Self-Help Center (family cases) and the Civil Law Self-Help Center (small claims) give forms and information at no cost. You can use them or come to us: you decide.' },
      { q: 'Do I need an appointment to come in?', a: 'No. We see you first come, first served. If it is urgent, call us before you come.' },
      { q: 'Do you help in English?', a: 'Yes. We serve you in English and Spanish.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
