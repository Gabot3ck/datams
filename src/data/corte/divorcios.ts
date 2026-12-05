import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { NO_CUBRE_CORTE, NO_CUBRE_CORTE_EN } from './shared';

import imgDivorcio from '../../assets/images/notary-public/datamultiservices-notary-public-contrato-renta-las-vegas.webp';
import imgCustodia from '../../assets/images/notary-public/datamultiservices-notary-public-permiso-salida-menores-las-vegas.webp';
import imgOrden from '../../assets/images/notary-public/datamultiservices-notary-public-testamentos-las-vegas.webp';
import imgReclamo from '../../assets/images/notary-public/datamultiservices-notary-public-contrato-pago-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';

const es: ServicePageContent = {
  title: 'Formularios de Divorcio en Español | Las Vegas',
  description: 'Te ayudamos a llenar los formularios de divorcio en español, con tus datos y tus decisiones. No somos abogados ni damos asesoría legal.',
  breadcrumbLabel: 'Formularios de Divorcio en Las Vegas',
  service: { name: 'Formularios de divorcio', serviceType: 'Divorce form preparation' },
  hero: {
    eyebrow: 'Formularios Corte',
    heading: 'Formularios de Divorcio',
    headingAccent: 'en Las Vegas',
    image: { src: imgDivorcio, alt: 'Una persona firma un documento sobre una mesa blanca mientras otra mano le señala dónde, con una caja de cartón y una planta al fondo' },
    notice: 'El Family Law Self-Help Center de Clark County ofrece gratis formularios de divorcio e instrucciones. Si prefieres que te ayudemos en español a llenarlos, aquí estamos.',
    paragraphs: [
      'Un divorcio se presenta con formularios largos, en inglés, que piden datos exactos sobre tu matrimonio, tus hijos y tus bienes. Aquí te ayudamos a llenarlos en español, con tus datos y con las decisiones que tú tomes. Tú revisas cada respuesta y firmas.',
      'No somos abogados ni damos asesoría legal. Si no están de acuerdo, hay violencia o tienen bienes complejos, como un negocio o una casa con deuda, habla con un abogado. Te atendemos por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué llenar tus formularios de divorcio con',
    headingAccent: 'nosotros',
    intro: 'Un campo vacío o un dato que no coincide puede devolverte el trámite. Los repasamos contigo, en español, antes de que los presentes.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Te explicamos cada campo', body: 'Los formularios están en inglés. Te decimos qué pide cada parte, en español.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Llenamos con tu información. No elegimos por ti qué pedir ni cómo dividir nada.' },
      { icon: 'idcard', title: 'Tú revisas y firmas', body: 'Lees todo con calma. Lo que presentas es tuyo.' },
      { icon: 'price', title: 'Conoces la opción gratuita', body: 'Te decimos que el Self-Help Center de la corte da formularios gratis. Tú eliges dónde llenarlos.' },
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
          { text: 'Te explicamos qué formularios se llenan en un divorcio y qué datos pide cada uno' },
          { text: 'Llenamos los formularios con tus datos y los documentos que traes' },
          { text: 'Revisamos que nombres, fechas y direcciones coincidan con tus documentos' },
          { text: 'Tú revisas todas las respuestas y firmas' },
          { text: 'Si hay hijos, te ayudamos con los formularios de custodia que tú decidas presentar', href: '/corte/custodia-ninos', description: 'Mira cómo te ayudamos.' },
        ],
      },
      {
        id: 'caso',
        nav: 'Cuándo un abogado',
        title: 'Cuándo conviene hablar con un abogado',
        intro: 'No damos asesoría legal. Estos casos son para un abogado:',
        items: [
          { text: 'Tu pareja no está de acuerdo con el divorcio o con algún punto' },
          { text: 'Hay violencia o miedo en la relación' },
          { text: 'Hay bienes complejos: un negocio, propiedades o deudas importantes' },
          { text: 'Tienes dudas sobre cómo el divorcio afecta tu trámite migratorio' },
          { text: 'No sabes qué te conviene pedir' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación y la de tu pareja, si la tienes' },
          { text: 'El acta de matrimonio, si la tienes' },
          { text: 'Fechas de nacimiento y datos de tus hijos, si los hay' },
          { text: 'Direcciones actuales de los dos y una lista de los bienes y las deudas que quieras incluir' },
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
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada. Trae tu identificación y los documentos que tengas.' },
      { title: 'Repasamos qué datos pide cada formulario', body: 'Confirmamos contigo qué datos pide cada formulario. Si tu caso es complejo, te decimos que hables con un abogado.' },
      { title: 'Llenamos contigo los formularios', body: 'Los llenamos en español con tus datos y tus decisiones. Tú revisas cada respuesta.' },
      { title: 'Firmas y presentas tú', body: 'Los firmas y los presentas en la corte. El juez decide.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Formularios de custodia de niños', body: 'Tu solicitud de custodia, con lo que tú decidas pedir.', href: '/corte/custodia-ninos', image: { src: imgCustodia, alt: 'Mano de un adulto en la manija de una maleta y la mano de una niña con mochila de colores y un osito de peluche, en un aeropuerto' } },
      { title: 'Formularios de orden de protección', body: 'La solicitud por violencia doméstica es gratis. Si estás en peligro, llama al 911.', href: '/corte/ordenes-proteccion', image: { src: imgOrden, alt: 'Dos manos mayores, una sobre la otra, sobre una hoja con una pluma en una mesita, con fotos familiares enmarcadas y una lámpara al fondo' } },
      { title: 'Formularios de Small Claims', body: 'Para reclamos de dinero de hasta $10,000.', href: '/corte/small-claims', image: { src: imgReclamo, alt: 'Una mano señala un acuerdo de pago mientras otra firma con una pluma, sobre la compuerta trasera de una camioneta' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Necesito un abogado para divorciarme?', a: 'Eso depende de tu caso y no podemos asesorarte. Si no están de acuerdo, hay violencia o hay bienes complejos, habla con un abogado. Nosotros solo te ayudamos a llenar los formularios con tus datos.' },
      { q: '¿Quién puede divorciarse en Nevada?', a: 'Según la corte de Clark County, el divorcio se concede solo a residentes del estado de Nevada. Para saber si cumples los requisitos de tu caso, habla con un abogado o con el Self-Help Center.' },
      { q: '¿La corte tiene ayuda gratuita para divorcios?', a: 'Sí. El Family Law Self-Help Center de Clark County, en 601 N. Pecos, ofrece gratis formularios, instrucciones y revisión de lo que ya llenaste, y tiene clases gratuitas, algunas en español. Puedes usarlo o venir con nosotros: tú decides.' },
      { q: '¿Me ayudan si tenemos hijos?', a: 'Sí, te ayudamos a llenar los formularios con los datos de tus hijos y con lo que tú decidas pedir sobre su custodia. No elegimos por ti qué pedir.' },
      { q: '¿Un divorcio afecta mi trámite migratorio?', a: 'Puede afectarlo. Eso es asesoría legal y no la damos: habla con un abogado de inmigración antes de presentar.' },
      { q: '¿Puede venir mi pareja también?', a: 'Sí, pueden venir los dos. Cada uno decide sus respuestas y firma lo suyo. Si no están de acuerdo, es mejor que cada uno hable con un abogado.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Divorce Form Help in English and Spanish | Las Vegas',
  description: 'We help you fill out divorce forms in English or Spanish, with your information and your decisions. We are not attorneys or legal advisors.',
  breadcrumbLabel: 'Divorce Form Help in Las Vegas',
  service: { name: 'Divorce forms', serviceType: 'Divorce form preparation' },
  hero: {
    eyebrow: 'Court Forms',
    heading: 'Divorce Form Help',
    headingAccent: 'in Las Vegas',
    image: { src: imgDivorcio, alt: 'A person signs a document on a white table while another hand points to where, with a cardboard box and a plant in the background' },
    notice: 'The Clark County Family Law Self-Help Center offers free divorce forms and instructions. If you would rather have help filling them out in English or Spanish, we are here.',
    paragraphs: [
      'A divorce is filed with long forms, in English, that ask for exact details about your marriage, your children and your property. We help you fill them out in English or Spanish, with your information and the decisions you make. You review every answer and sign.',
      'We are not attorneys and do not give legal advice. If you disagree, there is violence, or you have complex property, such as a business or a house with debt, talk to an attorney. Our office is first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why fill out your divorce forms with',
    headingAccent: 'us',
    intro: 'A blank field or a detail that does not match can send your filing back. We go over them with you, in plain language, before you file.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'We explain every field', body: 'The forms are in English. We tell you what each part asks for, in plain language.' },
      { icon: 'support', title: 'You decide every answer', body: 'We fill in your information. We do not choose for you what to ask for or how to divide anything.' },
      { icon: 'idcard', title: 'You review and sign', body: 'You read everything calmly. What you file is yours.' },
      { icon: 'price', title: 'You know the free option', body: 'We tell you the court Self-Help Center gives forms for free. You choose where to fill them out.' },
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
          { text: 'We explain which forms are filled out in a divorce and what each one asks for' },
          { text: 'We fill out the forms with your information and the documents you bring' },
          { text: 'We check that names, dates and addresses match your documents' },
          { text: 'You review every answer and sign' },
          { text: 'If there are children, we help with the custody forms you decide to file', href: '/en/court/child-custody', description: 'See how we help.' },
        ],
      },
      {
        id: 'caso',
        nav: 'When to see an attorney',
        title: 'When it makes sense to talk to an attorney',
        intro: 'We do not give legal advice. These cases are for an attorney:',
        items: [
          { text: 'Your spouse does not agree to the divorce or to some point of it' },
          { text: 'There is violence or fear in the relationship' },
          { text: 'There is complex property: a business, real estate or large debts' },
          { text: 'You have questions about how the divorce affects your immigration case' },
          { text: 'You do not know what is best for you to ask for' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your ID and your spouse\'s, if you have it' },
          { text: 'The marriage certificate, if you have it' },
          { text: 'Dates of birth and details of your children, if any' },
          { text: 'Current addresses for both of you and a list of the property and debts you want to include' },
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
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served. Bring your ID and whatever documents you have.' },
      { title: 'We go over what each form asks for', body: 'We confirm with you what each form asks for. If your case is complex, we tell you to talk to an attorney.' },
      { title: 'We fill out the forms with you', body: 'We fill them out in plain language with your information and your decisions. You review every answer.' },
      { title: 'You sign and file', body: 'You sign them and file them with the court. The judge decides.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Child custody forms', body: 'Your custody petition, with what you decide to ask for.', href: '/en/court/child-custody', image: { src: imgCustodia, alt: "An adult's hand on a suitcase handle and the hand of a girl with a colorful backpack and a teddy bear, in an airport" } },
      { title: 'Protection order forms', body: 'The domestic violence application is free. If you are in danger, call 911.', href: '/en/court/restraining-orders', image: { src: imgOrden, alt: 'Two older hands, one over the other, on a sheet of paper with a pen on a small table, with framed family photos and a lamp in the background' } },
      { title: 'Small claims forms', body: 'For money claims of up to $10,000.', href: '/en/court/small-claims', image: { src: imgReclamo, alt: 'One hand points to a payment agreement while another signs with a pen, on the tailgate of a pickup truck' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Do I need an attorney to get divorced?', a: 'That depends on your case and we cannot advise you. If you disagree, there is violence or there is complex property, talk to an attorney. We only help you fill out the forms with your information.' },
      { q: 'Who can get divorced in Nevada?', a: 'According to the Clark County court, a divorce is granted only to residents of the state of Nevada. To know whether you meet the requirements in your case, talk to an attorney or the Self-Help Center.' },
      { q: 'Does the court have free help for divorces?', a: 'Yes. The Clark County Family Law Self-Help Center, at 601 N. Pecos, offers free forms, instructions and a review of what you already filled out, and has free classes, some in Spanish. You can use it or come to us: you decide.' },
      { q: 'Will you help me if we have children?', a: 'Yes, we help you fill out the forms with your children\'s details and with what you decide to ask for about their custody. We do not choose for you what to ask for.' },
      { q: 'Does a divorce affect my immigration case?', a: 'It can. That is legal advice and we do not give it: talk to an immigration attorney before you file.' },
      { q: 'Can my spouse come too?', a: 'Yes, you can both come. Each of you decides your own answers and signs your own part. If you disagree, it is better for each of you to talk to an attorney.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
