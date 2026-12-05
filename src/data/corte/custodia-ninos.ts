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
  title: 'Formularios de Custodia de Niños | Las Vegas',
  description: 'Te ayudamos a llenar en español los formularios de custodia de tus hijos, con lo que tú decidas pedir. No somos abogados ni damos asesoría legal.',
  breadcrumbLabel: 'Formularios de Custodia de Niños en Las Vegas',
  service: { name: 'Formularios de custodia de niños', serviceType: 'Child custody form preparation' },
  hero: {
    eyebrow: 'Formularios Corte',
    heading: 'Formularios de Custodia de Niños',
    headingAccent: 'en Las Vegas',
    image: { src: imgCustodia, alt: 'Mano de un adulto en la manija de una maleta y la mano de una niña con mochila de colores y un osito de peluche, en un aeropuerto' },
    notice: 'El Family Law Self-Help Center de Clark County ofrece gratis formularios de custodia e instrucciones. Si prefieres que te ayudemos en español a llenarlos, aquí estamos.',
    paragraphs: [
      'Para pedir la custodia de tus hijos ante la corte hay que llenar formularios en inglés con datos exactos de ti, del otro padre o madre y de los niños. Aquí te ayudamos a llenarlos en español, con tus datos y con lo que tú decidas pedir. Tú revisas cada respuesta y firmas.',
      'No somos abogados ni damos asesoría legal. No decidimos qué custodia o qué horarios pedir: eso lo decides tú, o lo decides con un abogado. Te atendemos por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué llenar tu solicitud de custodia con',
    headingAccent: 'nosotros',
    intro: 'Un dato mal escrito sobre tus hijos o sobre la otra persona puede devolverte el trámite. Los repasamos contigo, en español, antes de presentarlos.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Te explicamos cada campo', body: 'Los formularios están en inglés. Te decimos qué pide cada parte, en español.' },
      { icon: 'support', title: 'Tú decides qué pedir', body: 'Escribimos en el formulario lo que tú decidas. No elegimos por ti la custodia ni los horarios.' },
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
          { text: 'Te explicamos qué formularios pide la corte para una solicitud de custodia y qué datos pide cada uno' },
          { text: 'Llenamos los formularios con tus datos, los de tus hijos y los de la otra persona' },
          { text: 'Escribimos en el formulario lo que tú decidas pedir, como los horarios de convivencia' },
          { text: 'Revisamos que nombres, fechas y direcciones coincidan con tus documentos' },
          { text: 'Tú revisas todas las respuestas y firmas' },
        ],
      },
      {
        id: 'caso',
        nav: 'Cuándo un abogado',
        title: 'Cuándo conviene hablar con un abogado',
        intro: 'No damos asesoría legal. Estos casos son para un abogado:',
        items: [
          { text: 'No están de acuerdo en la custodia o en los horarios' },
          { text: 'Hay violencia o miedo por la seguridad de los niños o la tuya' },
          { text: 'Uno de los padres vive en otro estado o en otro país' },
          { text: 'Tienes dudas sobre cómo afecta tu situación migratoria' },
          { text: 'No sabes qué te conviene pedir' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación' },
          { text: 'Las actas de nacimiento de tus hijos, si las tienes' },
          { text: 'Las direcciones actuales tuya y de la otra persona, y los nombres completos' },
          { text: 'Lo que tú decidas pedir, escrito como lo tengas, para pasarlo al formulario' },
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
      { title: 'Llenamos contigo la solicitud', body: 'La llenamos en español con tus datos y con lo que tú decidas pedir. Tú revisas cada respuesta.' },
      { title: 'Firmas y presentas tú', body: 'La firmas y la presentas en la corte. El juez decide.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Formularios de divorcio', body: 'Llenamos los formularios con tus datos, en español.', href: '/corte/divorcios', image: { src: imgDivorcio, alt: 'Una persona firma un documento sobre una mesa blanca mientras otra mano le señala dónde, con una caja de cartón y una planta al fondo' } },
      { title: 'Formularios de orden de protección', body: 'La solicitud por violencia doméstica es gratis. Si estás en peligro, llama al 911.', href: '/corte/ordenes-proteccion', image: { src: imgOrden, alt: 'Dos manos mayores, una sobre la otra, sobre una hoja con una pluma en una mesita, con fotos familiares enmarcadas y una lámpara al fondo' } },
      { title: 'Formularios de Small Claims', body: 'Para reclamos de dinero de hasta $10,000.', href: '/corte/small-claims', image: { src: imgReclamo, alt: 'Una mano señala un acuerdo de pago mientras otra firma con una pluma, sobre la compuerta trasera de una camioneta' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Qué custodia debo pedir?', a: 'No podemos decírtelo: eso es asesoría legal. Lo decides tú, o lo decides con un abogado. Nosotros escribimos en el formulario lo que tú decidas.' },
      { q: '¿Quién decide la custodia?', a: 'El juez. No prometemos lo que decida la corte ni cuánto tarde.' },
      { q: '¿La corte tiene ayuda gratuita para custodia?', a: 'Sí. El Family Law Self-Help Center de Clark County, en 601 N. Pecos, ofrece gratis formularios, instrucciones y revisión de lo que ya llenaste, y tiene clases gratuitas, algunas en español. Puedes usarlo o venir con nosotros: tú decides.' },
      { q: '¿Me ayudan con los acuerdos de visitas?', a: 'Te ayudamos a escribir en el formulario los horarios y acuerdos que tú y la otra persona decidan. No los proponemos por ti.' },
      { q: '¿Puedo venir sin la otra persona?', a: 'Sí. Llenas tu parte con tus datos. Si no están de acuerdo, es mejor que hables con un abogado.' },
      { q: '¿Necesito cita para venir?', a: 'No. Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Child Custody Form Help | Las Vegas',
  description: 'We help you fill out your child custody forms in English or Spanish, with what you decide to ask for. We are not attorneys or legal advisors.',
  breadcrumbLabel: 'Child Custody Form Help in Las Vegas',
  service: { name: 'Child custody forms', serviceType: 'Child custody form preparation' },
  hero: {
    eyebrow: 'Court Forms',
    heading: 'Child Custody Form Help',
    headingAccent: 'in Las Vegas',
    image: { src: imgCustodia, alt: "An adult's hand on a suitcase handle and the hand of a girl with a colorful backpack and a teddy bear, in an airport" },
    notice: 'The Clark County Family Law Self-Help Center offers free custody forms and instructions. If you would rather have help filling them out in English or Spanish, we are here.',
    paragraphs: [
      'To ask the court for custody of your children you fill out forms, in English, with exact details about you, the other parent and the children. We help you fill them out in English or Spanish, with your information and what you decide to ask for. You review every answer and sign.',
      'We are not attorneys and do not give legal advice. We do not decide which custody or which schedule to ask for: that is up to you, or to you and an attorney. Our office is first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why fill out your custody petition with',
    headingAccent: 'us',
    intro: 'A wrong detail about your children or the other person can send your filing back. We go over them with you, in plain language, before you file.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'We explain every field', body: 'The forms are in English. We tell you what each part asks for, in plain language.' },
      { icon: 'support', title: 'You decide what to ask for', body: 'We write on the form what you decide. We do not choose custody or schedules for you.' },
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
          { text: 'We explain which forms the court asks for in a custody petition and what each one asks for' },
          { text: 'We fill out the forms with your details, your children\'s and the other person\'s' },
          { text: 'We write on the form what you decide to ask for, such as parenting time schedules' },
          { text: 'We check that names, dates and addresses match your documents' },
          { text: 'You review every answer and sign' },
        ],
      },
      {
        id: 'caso',
        nav: 'When to see an attorney',
        title: 'When it makes sense to talk to an attorney',
        intro: 'We do not give legal advice. These cases are for an attorney:',
        items: [
          { text: 'You do not agree on custody or on schedules' },
          { text: 'There is violence or fear for the children\'s safety or yours' },
          { text: 'One of the parents lives in another state or country' },
          { text: 'You have questions about how it affects your immigration situation' },
          { text: 'You do not know what is best for you to ask for' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your ID' },
          { text: 'Your children\'s birth certificates, if you have them' },
          { text: 'Your current address and the other person\'s, and full names' },
          { text: 'What you decide to ask for, written as you have it, to move onto the form' },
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
      { title: 'We fill out the petition with you', body: 'We fill it out in plain language with your information and what you decide to ask for. You review every answer.' },
      { title: 'You sign and file', body: 'You sign it and file it with the court. The judge decides.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Divorce forms', body: 'We fill out the forms with your information, in plain language.', href: '/en/court/divorce', image: { src: imgDivorcio, alt: 'A person signs a document on a white table while another hand points to where, with a cardboard box and a plant in the background' } },
      { title: 'Protection order forms', body: 'The domestic violence application is free. If you are in danger, call 911.', href: '/en/court/restraining-orders', image: { src: imgOrden, alt: 'Two older hands, one over the other, on a sheet of paper with a pen on a small table, with framed family photos and a lamp in the background' } },
      { title: 'Small claims forms', body: 'For money claims of up to $10,000.', href: '/en/court/small-claims', image: { src: imgReclamo, alt: 'One hand points to a payment agreement while another signs with a pen, on the tailgate of a pickup truck' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Which custody should I ask for?', a: 'We cannot tell you: that is legal advice. You decide, or you decide with an attorney. We write on the form what you decide.' },
      { q: 'Who decides custody?', a: 'The judge. We do not promise what the court will decide or how long it will take.' },
      { q: 'Does the court have free help for custody?', a: 'Yes. The Clark County Family Law Self-Help Center, at 601 N. Pecos, offers free forms, instructions and a review of what you already filled out, and has free classes, some in Spanish. You can use it or come to us: you decide.' },
      { q: 'Do you help with visitation agreements?', a: 'We help you write on the form the schedules and agreements that you and the other person decide. We do not propose them for you.' },
      { q: 'Can I come without the other person?', a: 'Yes. You fill out your part with your information. If you disagree, it is better to talk to an attorney.' },
      { q: 'Do I need an appointment to come in?', a: 'No. We see you first come, first served. If it is urgent, call us before you come.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };

