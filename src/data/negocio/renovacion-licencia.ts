import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/negocio/datamultiservices-negocio-renovacion-licencia-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgPermisos from '../../assets/images/negocio/datamultiservices-negocio-permisos-ciudad-condado-las-vegas.webp';
import imgAsesoria from '../../assets/images/negocio/datamultiservices-negocio-asesoria-impuestos-negocio-las-vegas.webp';
import imgDeclaracion from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';

const es: ServicePageContent = {
  title: 'Renovar Licencia de Negocio en Nevada | Las Vegas',
  description: 'Te ayudamos a preparar la renovación de tu licencia estatal de negocio de Nevada, en español. Ven antes del vencimiento. No somos abogados.',
  breadcrumbLabel: 'Renovar Licencia de Negocio en Las Vegas',
  service: { name: 'Renovación de licencia estatal de negocio', serviceType: 'Business license renewal form preparation' },
  hero: {
    eyebrow: 'Negocio',
    heading: 'Renovar Licencia de Negocio',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Dueña de una florería mirando un recordatorio en el celular mientras levanta la hoja de un calendario con una fecha marcada' },
    imagePosition: 'object-[50%_15%]',
    paragraphs: [
      'La licencia estatal de tu negocio (State Business License) se renueva cada año ante la Secretaría de Estado de Nevada. Aquí te ayudamos a preparar tu renovación, en español, con tus datos. Nuestra recomendación: ven 1 mes antes de la fecha de vencimiento, para tener tiempo de reunir lo que haga falta.',
      'Si pagas después de la fecha de vencimiento, el estado cobra una multa. Por eso conviene no dejarlo para el último día. No somos abogados ni damos asesoría legal. Te atendemos por orden de llegada, sin cita.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué renovar tu licencia con',
    headingAccent: 'nosotros',
    intro: 'Renovar parece sencillo hasta que se te pasa la fecha o no encuentras tus datos. Lo preparamos contigo, en español, con tiempo.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué pide el estado y qué fecha te corresponde, en español.' },
      { icon: 'clock', title: 'Ven con tiempo', body: 'Recomendamos venir 1 mes antes del vencimiento. Es consejo de nuestra oficina, no un plazo legal.' },
      { icon: 'support', title: 'Tú revisas todo', body: 'Preparamos con la información que tú nos das. Tú revisas y decides antes de que se presente.' },
      { icon: 'pin', title: 'Licencia estatal y licencias locales', body: 'Te aclaramos cuál es la del estado y cuáles son las de tu ciudad o condado, que tienen otras fechas.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación y los datos de tu licencia. Te decimos cómo llegar.' },
      { icon: 'idcard', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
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
          { text: 'Te ayudamos a preparar la renovación de tu licencia estatal de negocio (State Business License) con tus datos' },
          { text: 'Si tu negocio es una LLC o una corporación, la renovación de la licencia va junto con la lista anual (Annual List) ante el estado' },
          { text: 'Revisamos que los datos coincidan con los de tu registro ante el estado' },
          { text: 'Tú decides cada respuesta y revisas todo antes de que se presente' },
          { text: 'Licencias de tu ciudad o condado', href: '/negocio/permisos-ciudad-condado', description: 'Tienen otras fechas y se tramitan en otra oficina. Mira cómo te ayudamos a prepararlas.' },
        ],
      },
      {
        id: 'fechas',
        nav: 'Cuándo vence',
        title: 'Cuándo vence tu licencia estatal',
        intro: 'En términos generales, según la Secretaría de Estado de Nevada:',
        items: [
          { text: 'LLC y corporaciones: la licencia vence el último día del mes en que se registró el negocio, cada año' },
          { text: 'Sole Proprietor y sociedades: en la fecha que dice tu licencia' },
          { text: 'Si pagas después de la fecha de vencimiento, el estado cobra una multa además de la cuota anual' },
          { text: 'El portal del estado te deja renovar desde 90 días antes del vencimiento' },
          { text: 'Nuestra recomendación: ven 1 mes antes, para tener tiempo de reunir tus datos y preparar la renovación. No es un plazo legal' },
          { text: 'Si no recuerdas tu fecha, búscala en tu licencia o en el portal del estado, o llámanos antes de venir' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación oficial vigente' },
          { text: 'Tu licencia anterior, o el nombre exacto del negocio y su número de entidad' },
          { text: 'Si es una LLC: los datos de los gerentes o miembros y el agente registrado actuales' },
          { text: 'Una forma de pago para las cuotas del estado, que se pagan aparte de nuestro servicio' },
          { text: 'Cualquier aviso que hayas recibido del estado sobre tu licencia' },
        ],
      },
      {
        id: 'no-cubre',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No decidimos por ti qué estructura te conviene (LLC, Sole Proprietor u otra) ni si tu negocio la necesita.' },
          { text: 'No prometemos que el estado, la ciudad o el condado aprueben tu solicitud, ni en cuánto tiempo.' },
          { text: 'No actuamos como agente registrado ni representamos a tu negocio ante el estado, la ciudad o el condado.' },
          { text: 'No podemos quitar ni reducir una multa que el estado ya cobró. Si tu licencia ya venció, ven cuanto antes y preparamos lo que falta.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven 1 mes antes del vencimiento', body: 'Te atendemos por orden de llegada. Trae tu licencia anterior y tu identificación.' },
      { title: 'Revisamos tu fecha y tus datos', body: 'Confirmamos contigo qué licencia es, cuándo vence y que los datos coincidan con tu registro.' },
      { title: 'Preparamos tu renovación', body: 'Llenamos la renovación con la información que tú nos das. Tú revisas cada respuesta.' },
      { title: 'Revisas y lo presentamos contigo presente', body: 'Lees todo con calma y, con tu aprobación, lo presentamos ante el estado contigo en la oficina. Las cuotas del estado se pagan aparte.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Permisos del condado y la ciudad', body: 'Las licencias locales tienen otras fechas. Te ayudamos a preparar tu solicitud.', href: '/negocio/permisos-ciudad-condado', image: { src: imgPermisos, alt: 'Hombre con un mapa en el celular y las llaves de un local vacío, frente a su puerta de vidrio' } },
      { title: 'Asesoría de impuestos para negocios', body: 'Te explicamos qué impuestos y fechas le tocan a tu negocio.', href: '/negocio/asesoria-impuestos-negocio', image: { src: imgAsesoria, alt: 'Dueña de un food truck anotando en un cuaderno junto a un calendario, recibos y su laptop después del cierre' } },
      { title: 'Declaración de negocio y LLC', body: 'Preparamos la declaración de impuestos de tu negocio, aparte de tus impuestos personales.', href: '/taxes/declaracion-negocio', image: { src: imgDeclaracion, alt: 'Manos con un recibo, una tableta con una gráfica de barras y una pila de papeles sobre un banco de taller' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    items: [
      { q: '¿Cuándo vence mi licencia de negocio?', a: 'Si tu negocio es una LLC o una corporación, vence el último día del mes en que se registró. Si eres Sole Proprietor, vence en la fecha que dice tu licencia. Si no la encuentras, llámanos antes de venir.' },
      { q: '¿Por qué recomiendan venir 1 mes antes?', a: 'El portal del estado te deja renovar desde 90 días antes del vencimiento. Venir 1 mes antes es un consejo de nuestra oficina, no un plazo legal. Si vienes con tiempo, puedes reunir tus datos y preparar la renovación sin prisa. Si pagas después de la fecha de vencimiento, el estado cobra una multa.' },
      { q: '¿Qué pasa si mi licencia ya venció?', a: 'Ven cuanto antes. Te ayudamos a preparar lo que falta. No podemos quitar ni reducir una multa que el estado ya cobró. Mientras antes vengas, antes preparamos tu renovación.' },
      { q: '¿Esta es la licencia de la ciudad o del condado?', a: 'No. Esta página trata de la licencia estatal, que se renueva ante la Secretaría de Estado. Las licencias de la ciudad de Las Vegas, de Clark County, de Henderson, de North Las Vegas, de Boulder City o de Mesquite tienen otras fechas: mira la página de permisos del condado y la ciudad.' },
      { q: '¿La renovación incluye la lista anual de mi LLC?', a: 'Si tu negocio es una LLC o una corporación, la renovación de la licencia va junto con la lista anual (Annual List) ante el estado. Te explicamos qué pide y la preparamos contigo con tus datos.' },
      { q: '¿Cuánto cuesta?', a: 'El precio de nuestro servicio depende de tu caso. Te lo decimos en la oficina antes de empezar. Las cuotas del estado las pagas tú directamente, aparte.' },
      { q: '¿Necesito cita?', a: 'No. Te atendemos por orden de llegada. Trae tu identificación y los datos de tu licencia. Si es urgente, llámanos antes de venir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Nevada Business License Renewal | Las Vegas',
  description: 'We help you prepare your Nevada state business license renewal, in English or Spanish. Come in before the due date. We are not attorneys.',
  breadcrumbLabel: 'Business License Renewal in Las Vegas',
  service: { name: 'State business license renewal', serviceType: 'Business license renewal form preparation' },
  hero: {
    eyebrow: 'Business',
    heading: 'Business License Renewal',
    headingAccent: 'in Las Vegas',
    image: { src: heroImg, alt: 'Flower shop owner checking a reminder on her phone while lifting a calendar page with one date circled' },
    imagePosition: 'object-[50%_15%]',
    paragraphs: [
      'Your State Business License is renewed every year with the Nevada Secretary of State. We help you prepare your renewal, in English or Spanish, with your information. Our recommendation: come in 1 month before the due date, so you have time to gather what you need.',
      'If you pay after the due date, the state charges a late fee. That is why it is best not to leave it for the last day. We are not attorneys and do not give legal advice. Walk-ins welcome, first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why renew your license with',
    headingAccent: 'us',
    intro: 'Renewing looks simple until the date slips by or you cannot find your details. We prepare it with you, in English or Spanish, in good time.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what the state asks for and which date applies to you, in plain language.' },
      { icon: 'clock', title: 'Come in early', body: 'We recommend coming in 1 month before the due date. It is our office advice, not a legal deadline.' },
      { icon: 'support', title: 'You review everything', body: 'We prepare with the information you give us. You review and decide before it is filed.' },
      { icon: 'pin', title: 'State license and local licenses', body: 'We clarify which one is the state license and which are from your city or county, which have other dates.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your ID and your license details. We tell you how to get here.' },
      { icon: 'idcard', title: 'Walk-ins welcome', body: 'We see you first come, first served. If it is urgent, call us before you come.' },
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
          { text: 'We help you prepare the renewal of your state business license (State Business License) with your information' },
          { text: 'If your business is an LLC or a corporation, the license renewal goes together with the Annual List filed with the state' },
          { text: 'We check that the details match your registration with the state' },
          { text: 'You decide every answer and review everything before it is filed' },
          { text: 'City or county licenses', href: '/en/business/business-permits', description: 'They have other dates and are handled at another office. See how we help you prepare them.' },
        ],
      },
      {
        id: 'fechas',
        nav: 'When it expires',
        title: 'When your state license expires',
        intro: 'In general terms, according to the Nevada Secretary of State:',
        items: [
          { text: 'LLCs and corporations: the license expires on the last day of the month in which the business was registered, every year' },
          { text: 'Sole Proprietors and partnerships: on the date shown on your license' },
          { text: 'If you pay after the due date, the state charges a late fee on top of the annual fee' },
          { text: 'The state portal lets you renew starting 90 days before the due date' },
          { text: 'Our recommendation: come in 1 month early, so you have time to gather your details and prepare the renewal. It is not a legal deadline' },
          { text: 'If you do not remember your date, look it up on your license or on the state portal, or call us before you come' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your valid official ID' },
          { text: 'Your previous license, or the exact business name and its entity number' },
          { text: 'If it is an LLC: the current managers or members and the registered agent' },
          { text: 'A way to pay the state fees, which are paid separately from our service' },
          { text: 'Any notice you received from the state about your license' },
        ],
      },
      {
        id: 'no-cubre',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not decide for you which structure suits you (LLC, Sole Proprietor or another) or whether your business needs one.' },
          { text: 'We do not promise that the state, city or county will approve your application, or how long it will take.' },
          { text: 'We do not act as a registered agent or represent your business before the state, the city or the county.' },
          { text: 'We cannot remove or reduce a late fee the state has already charged. If your license has already expired, come in as soon as you can and we prepare what is missing.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Visit us 1 month before it expires', body: 'Walk-ins welcome, first come, first served. Bring your previous license and your ID.' },
      { title: 'We review your date and your details', body: 'We confirm with you which license it is, when it expires and that the details match your registration.' },
      { title: 'We prepare your renewal', body: 'We fill out the renewal with the information you give us. You review every answer.' },
      { title: 'You review and we file it with you present', body: 'You read everything calmly and, with your approval, we file it with the state with you at our office. State fees are paid separately.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'County and city permits', body: 'Local licenses have other dates. We help you prepare your application.', href: '/en/business/business-permits', image: { src: imgPermisos, alt: 'Man holding a map on his phone and the keys to an empty storefront, in front of its glass door' } },
      { title: 'Small business tax advice', body: 'We explain which taxes and dates apply to your business.', href: '/en/business/business-tax-advice', image: { src: imgAsesoria, alt: 'Food truck owner taking notes in a notebook next to a calendar, receipts and her laptop after closing time' } },
      { title: 'Business and LLC tax return', body: 'We prepare the tax return for your business, separate from your personal taxes.', href: '/en/taxes/business-tax-return', image: { src: imgDeclaracion, alt: 'Hands holding a receipt, a tablet with a bar chart and a stack of papers on a workshop bench' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    items: [
      { q: 'When does my business license expire?', a: 'If your business is an LLC or a corporation, it expires on the last day of the month in which it was registered. If you are a Sole Proprietor, it expires on the date shown on your license. If you cannot find it, call us before you come.' },
      { q: 'Why do you recommend coming in 1 month early?', a: 'The state portal lets you renew starting 90 days before the due date. Coming in 1 month early is advice from our office, not a legal deadline. If you come in early, you can gather your details and prepare the renewal without rushing. If you pay after the due date, the state charges a late fee.' },
      { q: 'What happens if my license has already expired?', a: 'Come in as soon as you can. We help you prepare what is missing. We cannot remove or reduce a late fee the state has already charged. The sooner you come in, the sooner we can prepare your renewal.' },
      { q: 'Is this the city or county license?', a: 'No. This page is about the state license, which is renewed with the Secretary of State. Licenses from the City of Las Vegas, Clark County, Henderson, North Las Vegas, Boulder City or Mesquite have other dates: see the county and city permits page.' },
      { q: "Does the renewal include my LLC's Annual List?", a: 'If your business is an LLC or a corporation, the license renewal goes together with the Annual List filed with the state. We explain what it asks for and prepare it with you using your information.' },
      { q: 'How much does it cost?', a: 'The price of our service depends on your case. We tell you at the office before we start. State fees are paid by you directly, separately.' },
      { q: 'Do I need to book ahead?', a: 'No. We see you first come, first served. Bring your ID and your license details. If it is urgent, call us before you come.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
