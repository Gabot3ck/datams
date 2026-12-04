import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-negocio.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgAsesoria from '../../assets/images/negocio/datamultiservices-negocio-asesoria-impuestos-negocio-las-vegas.webp';
import imgRenovacion from '../../assets/images/negocio/datamultiservices-negocio-renovacion-licencia-las-vegas.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: 'Servicios para Negocios en Español | Las Vegas',
  description: 'Te ayudamos con el registro, la licencia y los permisos de tu negocio en Las Vegas, en español. Por orden de llegada. No somos abogados.',
  breadcrumbLabel: 'Servicios para Negocios en Las Vegas',
  service: { name: 'Servicios para negocios', serviceType: 'Business registration and license form preparation' },
  hero: {
    eyebrow: 'Negocio',
    heading: 'Servicios para Negocios',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Cliente pagando con tarjeta en una terminal sobre el mostrador de una tienda pequeña, mientras la dueña sostiene una bolsa de papel' },
    paragraphs: [
      'Tener un negocio en Las Vegas trae trámites en tres lugares distintos: el estado, la ciudad o el condado, y el IRS. Aquí te explicamos en español qué le toca a cada uno y te ayudamos a preparar los formularios con tus datos.',
      'No somos abogados ni damos asesoría legal: no decidimos qué estructura te conviene ni te representamos ante el estado, la ciudad o el condado. Te atendemos por orden de llegada, sin cita.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué hacer los trámites de tu negocio con',
    headingAccent: 'nosotros',
    intro: 'Los trámites de un negocio tienen formularios, fechas y oficinas distintas. Los repasamos contigo en español, y te decimos desde el inicio qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada formulario y cada fecha en español, sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides, nosotros preparamos', body: 'Llenamos los formularios con la información que tú nos das. Tú decides cada respuesta y revisas antes de firmar o enviar.' },
      { icon: 'pin', title: 'Conocemos Las Vegas', body: 'Te ayudamos a ubicar si tu negocio depende de la ciudad de Las Vegas, de Clark County, de Henderson o de North Las Vegas.' },
      { icon: 'clock', title: 'Revisamos que no falte nada', body: 'Repasamos contigo los campos y los datos que pide cada trámite antes de presentarlo.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación y los datos de tu negocio. Te decimos cómo llegar.' },
      { icon: 'idcard', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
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
        title: 'Nuestros servicios para negocios',
        items: [
          { text: 'Crear LLC o Sole Proprietor', href: '/negocio/creacion-licencia', description: 'Te ayudamos a preparar y presentar tu registro ante el estado, con tus datos y tus decisiones.' },
          { text: 'Renovación de licencia de negocio', href: '/negocio/renovacion-licencia', description: 'Ven 1 mes antes del vencimiento de tu licencia estatal y prepara tu renovación con tiempo.' },
          { text: 'Permisos del condado y la ciudad', href: '/negocio/permisos-ciudad-condado', description: 'Licencias y permisos locales para operar tu negocio.' },
          { text: 'Asesoría de impuestos para negocios', href: '/negocio/asesoria-impuestos-negocio', description: 'Te explicamos qué impuestos y fechas le tocan a tu negocio.' },
        ],
      },
      {
        id: 'orden',
        nav: 'Por dónde empezar',
        title: 'Por dónde empezar',
        intro: 'El orden general de los trámites de un negocio nuevo en Nevada:',
        items: [
          { text: 'Primero el registro ante el estado: la State Business License y, si es una LLC, también los documentos de la LLC' },
          { text: 'Después la licencia o el permiso de la ciudad o el condado donde opera tu negocio', href: '/negocio/permisos-ciudad-condado' },
          { text: 'Con el negocio registrado, el número de EIN para el banco y los impuestos', href: '/itin-ein/solicitar-ein' },
          { text: 'Cada año, la renovación de tu licencia estatal', href: '/negocio/renovacion-licencia' },
        ],
      },
      {
        id: 'caso',
        nav: '¿Cuál es tu caso?',
        title: '¿Cuál es tu caso?',
        items: [
          { text: 'Voy a abrir un negocio y no he registrado nada', href: '/negocio/creacion-licencia', description: 'Registro de LLC o Sole Proprietor ante el estado.' },
          { text: 'Mi licencia de negocio está por vencer', href: '/negocio/renovacion-licencia', description: 'Renovación de licencia estatal.' },
          { text: 'Necesito la licencia de mi ciudad o condado', href: '/negocio/permisos-ciudad-condado', description: 'Permisos de City of Las Vegas, Clark County, Henderson o North Las Vegas.' },
          { text: 'Tengo dudas de los impuestos de mi negocio', href: '/negocio/asesoria-impuestos-negocio', description: 'Asesoría de impuestos para negocios.' },
          { text: 'No sé si me conviene una LLC o un Sole Proprietor', description: 'No lo decidimos nosotros. Habla antes con un abogado o con un CPA.' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: 'Lo que no hacemos',
        title: 'Lo que no hacemos',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No decidimos por ti qué estructura te conviene (LLC, Sole Proprietor u otra) ni si tu negocio la necesita.' },
          { text: 'No prometemos que el estado, la ciudad o el condado aprueben tu solicitud, ni en cuánto tiempo.' },
          { text: 'No actuamos como agente registrado ni representamos a tu negocio ante el estado, la ciudad o el condado.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada. Trae tu identificación y los datos de tu negocio.' },
      { title: 'Confirmamos el trámite que necesitas', body: 'Repasamos contigo qué trámite necesitas: registro, renovación o permiso local. Si no sabes qué estructura te conviene, te remitimos a un abogado o a un CPA.' },
      { title: 'Preparamos con tus datos, tú decides', body: 'Llenamos los formularios con la información que tú nos das. Tú revisas cada respuesta antes de presentar.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Lo que más nos piden',
    heading: 'Los servicios que',
    headingAccent: 'más nos piden',
    cards: [
      { title: 'Asesoría de impuestos para negocios', body: 'Te explicamos qué impuestos y fechas le tocan a tu negocio.', href: '/negocio/asesoria-impuestos-negocio', image: { src: imgAsesoria, alt: 'Dueña de un food truck anotando en un cuaderno junto a un calendario, recibos y su laptop después del cierre' } },
      { title: 'Renovación de licencia de negocio', body: 'Prepara con tiempo la renovación de tu licencia estatal.', href: '/negocio/renovacion-licencia', image: { src: imgRenovacion, alt: 'Dueña de una florería mirando un recordatorio en el celular mientras levanta la hoja de un calendario con una fecha marcada' } },
      { title: 'Permisos del condado y la ciudad', body: 'Te ayudamos a preparar tu solicitud de licencia o permiso local.', href: '/negocio/permisos-ciudad-condado', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuál es la diferencia entre la licencia del estado y la de la ciudad o el condado?', a: 'La licencia estatal (State Business License) la pide la Secretaría de Estado de Nevada. Además, la ciudad o el condado donde opera tu negocio pueden pedir su propia licencia, con sus propias fechas. Son trámites distintos y se hacen en oficinas distintas.' },
      { q: '¿Me dicen si me conviene una LLC o un Sole Proprietor?', a: 'No. Esa es una decisión legal y de impuestos, y no damos asesoría legal. Habla antes con un abogado o con un CPA. Cuando ya decidiste, te ayudamos a preparar el registro.' },
      { q: '¿Son abogados?', a: 'No somos abogados ni damos asesoría legal. Llenamos formularios con la información que tú nos das y no representamos a tu negocio ante el estado, la ciudad o el condado.' },
      { q: '¿Me aseguran que aprueben mi licencia o mi permiso?', a: 'No. La aprobación la decide cada agencia. Te ayudamos a preparar la solicitud con tus datos y a revisar que no falte nada, pero no prometemos el resultado ni el tiempo.' },
      { q: '¿Necesito cita?', a: 'No. Te atendemos por orden de llegada. Trae tu identificación y los datos de tu negocio. Si es urgente, llámanos antes de venir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Business Services in Las Vegas | English & Spanish',
  description: 'We help with business registration, licenses and permits in Las Vegas, in English and Spanish. Walk-ins welcome. We are not attorneys.',
  breadcrumbLabel: 'Business Services in Las Vegas',
  service: { name: 'Business services', serviceType: 'Business registration and license form preparation' },
  hero: {
    eyebrow: 'Business',
    heading: 'Business Services',
    headingAccent: 'in Las Vegas',
    image: { src: heroImg, alt: 'Customer paying by card at a terminal on the counter of a small shop while the owner holds a paper bag' },
    paragraphs: [
      'Running a business in Las Vegas means paperwork in three different places: the state, the city or county, and the IRS. We explain what each one needs, in English or Spanish, and help you prepare the forms with your information.',
      'We are not attorneys and do not give legal advice: we do not decide which structure suits you, and we do not represent you before the state, the city or the county. Walk-ins welcome, first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why handle your business paperwork with',
    headingAccent: 'us',
    intro: 'Business paperwork comes with different forms, dates and offices. We go over it with you in plain language, and we tell you from the start what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain every form and every date in plain language, in English or Spanish.' },
      { icon: 'support', title: 'You decide, we prepare', body: 'We fill out the forms with the information you give us. You decide every answer and review before you sign or submit.' },
      { icon: 'pin', title: 'We know Las Vegas', body: 'We help you find out whether your business falls under the City of Las Vegas, Clark County, Henderson or North Las Vegas.' },
      { icon: 'clock', title: 'We check nothing is missing', body: 'We go over the fields and the information each process asks for before it is filed.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your ID and your business details. We tell you how to get here.' },
      { icon: 'idcard', title: 'Walk-ins welcome', body: 'We see you first come, first served. If it is urgent, call us before you come.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything you need',
    headingAccent: 'to know before you visit',
    groups: [
      {
        id: 'servicios',
        nav: 'Our services',
        title: 'Our business services',
        items: [
          { text: 'LLC and Sole Proprietor registration', href: '/en/business/llc-formation', description: 'We help you prepare and file your registration with the state, with your information and your decisions.' },
          { text: 'Business license renewal', href: '/en/business/business-license-renewal', description: 'Come in 1 month before your state license expires and prepare your renewal in time.' },
          { text: 'County and city permits', href: '/en/business/business-permits', description: 'Local licenses and permits to operate your business.' },
          { text: 'Small business tax advice', href: '/en/business/business-tax-advice', description: 'We explain which taxes and dates apply to your business.' },
        ],
      },
      {
        id: 'orden',
        nav: 'Where to start',
        title: 'Where to start',
        intro: 'The general order of the paperwork for a new business in Nevada:',
        items: [
          { text: 'First, registration with the state: the State Business License and, if it is an LLC, the LLC documents too' },
          { text: 'Then the license or permit from the city or county where your business operates', href: '/en/business/business-permits' },
          { text: 'Once the business is registered, the EIN for the bank and for taxes', href: '/en/itin-ein/ein-application' },
          { text: 'Every year, the renewal of your state license', href: '/en/business/business-license-renewal' },
        ],
      },
      {
        id: 'caso',
        nav: "What's your situation?",
        title: "What's your situation?",
        items: [
          { text: 'I am about to open a business and have not registered anything', href: '/en/business/llc-formation', description: 'LLC or Sole Proprietor registration with the state.' },
          { text: 'My business license is about to expire', href: '/en/business/business-license-renewal', description: 'State license renewal.' },
          { text: 'I need my city or county license', href: '/en/business/business-permits', description: 'Permits from the City of Las Vegas, Clark County, Henderson or North Las Vegas.' },
          { text: 'I have questions about my business taxes', href: '/en/business/business-tax-advice', description: 'Small business tax advice.' },
          { text: 'I do not know whether an LLC or a Sole Proprietor suits me', description: 'We do not decide that. Speak first with an attorney or a CPA.' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: "What we don't do",
        title: "What we don't do",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not decide for you which structure suits you (LLC, Sole Proprietor or another) or whether your business needs one.' },
          { text: 'We do not promise that the state, city or county will approve your application, or how long it will take.' },
          { text: 'We do not act as a registered agent or represent your business before the state, the city or the county.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Visit our office', body: 'Walk-ins welcome, first come, first served. Bring your ID and your business details.' },
      { title: 'We confirm which process you need', body: 'We go over which process you need: registration, renewal or a local permit. If you do not know which structure suits you, we refer you to an attorney or a CPA.' },
      { title: 'We prepare with your information, you decide', body: 'We fill out the forms with the information you give us. You review every answer before it is filed.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'What people ask for most',
    heading: 'The services people',
    headingAccent: 'ask for most',
    cards: [
      { title: 'Small business tax advice', body: 'We explain which taxes and dates apply to your business.', href: '/en/business/business-tax-advice', image: { src: imgAsesoria, alt: 'Food truck owner taking notes in a notebook next to a calendar, receipts and her laptop after closing time' } },
      { title: 'Business license renewal', body: 'Prepare your state license renewal in time.', href: '/en/business/business-license-renewal', image: { src: imgRenovacion, alt: 'Flower shop owner checking a reminder on her phone while lifting a calendar page with one date circled' } },
      { title: 'County and city permits', body: 'We help you prepare your local license or permit application.', href: '/en/business/business-permits', image: { src: imgFachada, alt: "Storefront of the Data's Multiservices office in Las Vegas, with its sign on the glass" } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'What is the difference between the state license and the city or county license?', a: 'The state license (State Business License) is required by the Nevada Secretary of State. In addition, the city or county where your business operates may require its own license, with its own dates. They are separate processes handled at separate offices.' },
      { q: 'Can you tell me whether an LLC or a Sole Proprietor suits me?', a: 'No. That is a legal and tax decision, and we do not give legal advice. Speak first with an attorney or a CPA. Once you have decided, we help you prepare the registration.' },
      { q: 'Are you attorneys?', a: 'No. We are not attorneys and do not give legal advice. We fill out forms with the information you give us, and we do not represent your business before the state, the city or the county.' },
      { q: 'Can you promise that my license or permit will be approved?', a: 'No. Each agency decides on approval. We help you prepare the application with your information and check that nothing is missing, but we do not promise the result or the timing.' },
      { q: 'Do I need to book ahead?', a: 'No. We see you first come, first served. Bring your ID and your business details. If it is urgent, call us before you come.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
