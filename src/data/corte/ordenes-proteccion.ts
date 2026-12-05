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
  title: 'Orden de Protección en Español | Las Vegas',
  description: 'Pedir una orden de protección por violencia doméstica es gratis. Si estás en peligro, llama al 911. Si quieres, te ayudamos a llenar los formularios en español.',
  breadcrumbLabel: 'Formularios de Orden de Protección en Las Vegas',
  service: { name: 'Formularios de orden de protección', serviceType: 'Protection order form preparation' },
  hero: {
    eyebrow: 'Formularios Corte',
    heading: 'Formularios de Orden de Protección',
    headingAccent: 'en Las Vegas',
    image: { src: imgOrden, alt: 'Dos manos mayores, una sobre la otra, sobre una hoja con una pluma en una mesita, con fotos familiares enmarcadas y una lámpara al fondo' },
    notice: 'Si estás en peligro ahora, llama al 911. Pedir una orden de protección por violencia doméstica es gratis, y hay ayuda gratuita en la corte y en organizaciones de apoyo a víctimas.',
    paragraphs: [
      'Una orden de protección es una orden de la corte que pide a otra persona que no se acerque ni te contacte. La solicitud de orden de protección por violencia doméstica no tiene costo, y la corte y organizaciones de apoyo a víctimas ayudan gratis a llenarla. Puedes empezar por ahí.',
      'Si prefieres, y solo si tú quieres, te ayudamos a llenar los formularios en español con tus datos. No somos abogados ni un servicio de emergencia, y no prometemos que la corte otorgue la orden.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Si decides llenar tus formularios con',
    headingAccent: 'nosotros',
    intro: 'Primero está tu seguridad. Si quieres ayuda con el papeleo, te atendemos en español, con respeto y sin juzgar.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'price', title: 'La solicitud es gratis', body: 'La solicitud de orden por violencia doméstica no tiene costo. Puedes pedir ayuda gratuita a la corte y a organizaciones de apoyo a víctimas.' },
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué pide cada campo del formulario, en español.' },
      { icon: 'support', title: 'Tú cuentas lo que pasó', body: 'Escribimos lo que tú nos cuentas. No decidimos por ti qué pedir.' },
      { icon: 'idcard', title: 'Tú revisas y firmas', body: 'Lees todo con calma. Lo que presentas es tuyo.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven cuando puedas. Te decimos cómo llegar.' },
      { icon: 'pin', title: 'Por orden de llegada', body: 'Te atendemos sin cita. Si estás en peligro, llama al 911.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Lo que debes',
    headingAccent: 'saber primero',
    groups: [
      {
        id: 'seguridad',
        nav: 'Tu seguridad',
        title: 'Si estás en peligro ahora',
        items: [
          { text: 'Llama al 911' },
          { text: 'SafeNest, línea de crisis las 24 horas: 702-646-4981' },
          { text: 'Línea Nacional de Violencia Doméstica: 1-800-799-7233' },
        ],
      },
      {
        id: 'gratis',
        nav: 'Ayuda gratuita',
        title: 'Ayuda gratuita para pedir una orden',
        intro: 'Según las fuentes oficiales y de apoyo a víctimas:',
        items: [
          { text: 'La solicitud de una orden de protección contra la violencia doméstica es gratis: no se cobra por presentarla' },
          { text: 'La oficina de órdenes de protección y el Family Law Self-Help Center están en 601 N. Pecos, Las Vegas, y ayudan sin costo' },
          { text: 'SafeNest y otras organizaciones de apoyo a víctimas dan ayuda gratuita y orientación' },
          { text: 'La corte decide si otorga la orden. Nadie puede prometerlo' },
        ],
      },
      {
        id: 'incluye',
        nav: 'Cómo te ayudamos',
        title: 'Cómo te ayudamos, si lo quieres',
        items: [
          { text: 'Te explicamos qué formularios pide la corte y qué datos pide cada uno' },
          { text: 'Llenamos los formularios con lo que tú nos cuentas' },
          { text: 'Revisamos que nombres, fechas y direcciones estén completos' },
          { text: 'Tú revisas todas las respuestas y firmas' },
          { text: 'Si un documento está en otro idioma, te decimos si puede necesitar traducción', href: '/corte/traducciones-corte' },
        ],
      },
      {
        id: 'no-cubre',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          ...NO_CUBRE_CORTE.map((text) => ({ text })),
          { text: 'No somos un servicio de emergencia ni de apoyo a víctimas. En una emergencia, llama al 911.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Primero, tu seguridad', body: 'Si estás en peligro, llama al 911. Para ayuda gratuita, la corte y SafeNest te orientan.' },
      { title: 'Ven si quieres ayuda con el llenado', body: 'Te atendemos por orden de llegada. Trae tu identificación y lo que tengas.' },
      { title: 'Llenamos contigo los formularios', body: 'Escribimos lo que tú nos cuentas. Tú revisas cada respuesta.' },
      { title: 'Firmas y presentas tú, gratis', body: 'Los firmas y los presentas en la corte, sin costo. La corte decide.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Formularios de custodia de niños', body: 'Tu solicitud de custodia, con lo que tú decidas pedir.', href: '/corte/custodia-ninos', image: { src: imgCustodia, alt: 'Mano de un adulto en la manija de una maleta y la mano de una niña con mochila de colores y un osito de peluche, en un aeropuerto' } },
      { title: 'Formularios de divorcio', body: 'Llenamos los formularios con tus datos, en español.', href: '/corte/divorcios', image: { src: imgDivorcio, alt: 'Una persona firma un documento sobre una mesa blanca mientras otra mano le señala dónde, con una caja de cartón y una planta al fondo' } },
      { title: 'Formularios de Small Claims', body: 'Para reclamos de dinero de hasta $10,000.', href: '/corte/small-claims', image: { src: imgReclamo, alt: 'Una mano señala un acuerdo de pago mientras otra firma con una pluma, sobre la compuerta trasera de una camioneta' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuesta pedir una orden de protección?', a: 'La solicitud de orden de protección por violencia doméstica es gratis, y la corte y las organizaciones de apoyo a víctimas ayudan sin costo. No tienes que pagar a nadie para pedirla.' },
      { q: 'Estoy en peligro ahora, ¿qué hago?', a: 'Llama al 911. Para orientación, SafeNest atiende las 24 horas en el 702-646-4981 y la Línea Nacional de Violencia Doméstica en el 1-800-799-7233.' },
      { q: '¿Me van a dar la orden?', a: 'Eso lo decide la corte. No podemos prometerlo ni darte asesoría legal. Un abogado de ayuda legal gratuita o una organización de apoyo a víctimas puede orientarte.' },
      { q: '¿Pedir una orden afecta mi situación migratoria?', a: 'No podemos asesorarte sobre eso. Las organizaciones de apoyo a víctimas y los abogados de ayuda legal pueden orientarte sin costo antes de que decidas.' },
      { q: '¿Ustedes presentan la solicitud por mí?', a: 'No. Te ayudamos a llenar los formularios, si lo quieres, y tú los presentas en la corte.' },
      { q: '¿Necesito cita para venir?', a: 'No. Te atendemos por orden de llegada. Si estás en peligro, llama al 911. Nuestro teléfono es solo para ayuda con el llenado de formularios.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Protection Order Form Help | Las Vegas',
  description: 'Applying for a domestic violence protection order is free. If you are in danger, call 911. If you want, we help you fill out the forms in English or Spanish.',
  breadcrumbLabel: 'Restraining Order Form Help in Las Vegas',
  service: { name: 'Restraining order forms', serviceType: 'Protection order form preparation' },
  hero: {
    eyebrow: 'Court Forms',
    heading: 'Restraining Order Form Help',
    headingAccent: 'in Las Vegas',
    image: { src: imgOrden, alt: 'Two older hands, one over the other, on a sheet of paper with a pen on a small table, with framed family photos and a lamp in the background' },
    notice: 'If you are in danger right now, call 911. Applying for a domestic violence protection order is free, and there is free help from the court and from victim support organizations.',
    paragraphs: [
      'A protection order, also called a restraining order, is a court order that asks another person to stay away from you and not contact you. The application for a domestic violence protection order costs nothing, and the court and victim support organizations help you fill it out for free. You can start there.',
      'If you prefer, and only if you want, we help you fill out the forms in English or Spanish with your information. We are not attorneys or an emergency service, and we do not promise that the court will grant the order.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'If you decide to fill out your forms with',
    headingAccent: 'us',
    intro: 'Your safety comes first. If you want help with the paperwork, we serve you in plain language, with respect and without judgment.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'price', title: 'The application is free', body: 'There is no charge to file a domestic violence order application. You can ask the court and victim support organizations for free help.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what each field of the form asks for, in plain language.' },
      { icon: 'support', title: 'You tell what happened', body: 'We write what you tell us. We do not decide for you what to ask for.' },
      { icon: 'idcard', title: 'You review and sign', body: 'You read everything calmly. What you file is yours.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in when you can. We tell you how to get here.' },
      { icon: 'pin', title: 'First come, first served', body: 'Walk-ins welcome. If you are in danger, call 911.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'What you should',
    headingAccent: 'know first',
    groups: [
      {
        id: 'seguridad',
        nav: 'Your safety',
        title: 'If you are in danger right now',
        items: [
          { text: 'Call 911' },
          { text: 'SafeNest, 24-hour crisis line: 702-646-4981' },
          { text: 'National Domestic Violence Hotline: 1-800-799-7233' },
        ],
      },
      {
        id: 'gratis',
        nav: 'Free help',
        title: 'Free help to ask for an order',
        intro: 'According to official and victim support sources:',
        items: [
          { text: 'The application for a protection order against domestic violence is free: there is no charge to file it' },
          { text: 'The protection order office and the Family Law Self-Help Center are at 601 N. Pecos, Las Vegas, and help at no cost' },
          { text: 'SafeNest and other victim support organizations give free help and guidance' },
          { text: 'The court decides whether to grant the order. No one can promise it' },
        ],
      },
      {
        id: 'incluye',
        nav: 'How we help',
        title: 'How we help, if you want it',
        items: [
          { text: 'We explain which forms the court asks for and what each one asks for' },
          { text: 'We fill out the forms with what you tell us' },
          { text: 'We check that names, dates and addresses are complete' },
          { text: 'You review every answer and sign' },
          { text: 'If a document is in another language, we tell you whether it may need translation', href: '/en/court/court-translations' },
        ],
      },
      {
        id: 'no-cubre',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          ...NO_CUBRE_CORTE_EN.map((text) => ({ text })),
          { text: 'We are not an emergency service or a victim support service. In an emergency, call 911.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'First, your safety', body: 'If you are in danger, call 911. For free help, the court and SafeNest can guide you.' },
      { title: 'Come in if you want help filling out forms', body: 'Walk-ins welcome, first come, first served. Bring your ID and whatever you have.' },
      { title: 'We fill out the forms with you', body: 'We write what you tell us. You review every answer.' },
      { title: 'You sign and file, for free', body: 'You sign them and file them with the court, at no cost. The court decides.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Child custody forms', body: 'Your custody petition, with what you decide to ask for.', href: '/en/court/child-custody', image: { src: imgCustodia, alt: "An adult's hand on a suitcase handle and the hand of a girl with a colorful backpack and a teddy bear, in an airport" } },
      { title: 'Divorce forms', body: 'We fill out the forms with your information, in plain language.', href: '/en/court/divorce', image: { src: imgDivorcio, alt: 'A person signs a document on a white table while another hand points to where, with a cardboard box and a plant in the background' } },
      { title: 'Small claims forms', body: 'For money claims of up to $10,000.', href: '/en/court/small-claims', image: { src: imgReclamo, alt: 'One hand points to a payment agreement while another signs with a pen, on the tailgate of a pickup truck' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Does it cost anything to ask for a protection order?', a: 'The application for a domestic violence protection order is free, and the court and victim support organizations help at no cost. You do not have to pay anyone to ask for it.' },
      { q: 'I am in danger right now, what do I do?', a: 'Call 911. For guidance, SafeNest answers 24 hours a day at 702-646-4981 and the National Domestic Violence Hotline at 1-800-799-7233.' },
      { q: 'Will I get the order?', a: 'The court decides that. We cannot promise it or give you legal advice. A free legal aid attorney or a victim support organization can guide you.' },
      { q: 'Does asking for an order affect my immigration situation?', a: 'We cannot advise you on that. Victim support organizations and legal aid attorneys can guide you at no cost before you decide.' },
      { q: 'Do you file the application for me?', a: 'No. We help you fill out the forms, if you want, and you file them with the court.' },
      { q: 'Do I need an appointment to come in?', a: 'No. We see you first come, first served. If you are in danger, call 911. Our phone is only for help filling out forms.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
