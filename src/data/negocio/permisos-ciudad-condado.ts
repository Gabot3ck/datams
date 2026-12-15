import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/negocio/datamultiservices-negocio-permisos-ciudad-condado-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import imgRenovacion from '../../assets/images/negocio/datamultiservices-negocio-renovacion-licencia-las-vegas.webp';
import imgCreacion from '../../assets/images/negocio/datamultiservices-negocio-creacion-licencia-las-vegas.webp';
import imgAsesoria from '../../assets/images/negocio/datamultiservices-negocio-asesoria-impuestos-negocio-las-vegas.webp';

const es: ServicePageContent = {
  title: 'Permisos y Licencias de Negocio | Las Vegas',
  description: 'Te ayudamos con tu licencia o permiso de negocio en Las Vegas, Clark County, Henderson, North Las Vegas, Boulder City o Mesquite. No somos abogados.',
  breadcrumbLabel: 'Permisos y Licencias de Negocio en Las Vegas',
  service: { name: 'Permisos y licencias locales de negocio', serviceType: 'Local business license application preparation' },
  hero: {
    eyebrow: 'Negocio',
    heading: 'Permisos y Licencias de Negocio',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Hombre con un mapa en el celular y las llaves de un local vacío, frente a su puerta de vidrio' },
    paragraphs: [
      'Además de la licencia del estado, tu negocio puede necesitar una licencia o un permiso de la ciudad o del condado donde opera. Según la dirección de tu negocio, le toca a City of Las Vegas, a Clark County, a Henderson, a North Las Vegas, a Boulder City o a Mesquite. Aquí te ayudamos a preparar tu solicitud, en español, con tus datos.',
      'No somos abogados ni damos asesoría legal. Preparamos la solicitud con tu información: no prometemos que te la aprueben ni en cuánto tiempo, porque eso lo decide cada oficina. Te atendemos por orden de llegada, sin cita.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué preparar tu solicitud con',
    headingAccent: 'nosotros',
    intro: 'Cada ciudad y cada condado tiene sus propios formularios y requisitos. Lo repasamos contigo, en español, antes de presentar.',
    image: { src: featureImg, alt: "Asesor de Data's & Multiservices con traje oscuro sonriendo en su oficina, con un globo terráqueo al fondo" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada formulario y cada requisito en español, sin tecnicismos.' },
      { icon: 'pin', title: 'Te ayudamos a ubicar tu jurisdicción', body: 'Muchas direcciones que dicen "Las Vegas" pertenecen al condado y no a la ciudad. Lo revisamos contigo con el localizador oficial.' },
      { icon: 'support', title: 'Tú decides, nosotros preparamos', body: 'Llenamos la solicitud con la información que tú nos das. Tú revisas todo antes de presentar.' },
      { icon: 'clock', title: 'Revisamos que no falte nada', body: 'Repasamos contigo los campos y los documentos que pide cada oficina antes de presentar.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación y los datos de tu negocio. Te decimos cómo llegar.' },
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
          { text: 'Te ayudamos a ubicar en qué jurisdicción está tu negocio: City of Las Vegas, Clark County (zonas no incorporadas), Henderson, North Las Vegas, Boulder City o Mesquite' },
          { text: 'Te ayudamos a preparar la solicitud de licencia o permiso de esa jurisdicción con tus datos' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista de la oficina' },
          { text: 'Tú decides cada respuesta y revisas todo antes de presentar' },
          { text: 'Registro de tu negocio ante el estado', href: '/negocio/creacion-licencia', description: 'Algunas ciudades piden que tu negocio esté registrado ante el estado antes de dar la licencia local.' },
          { text: 'Renovación de licencia estatal', href: '/negocio/renovacion-licencia', description: 'La licencia del estado tiene su propia fecha, distinta de la local.' },
        ],
      },
      {
        id: 'jurisdicciones',
        nav: 'Ciudad o condado',
        title: 'Ciudad o condado: ¿dónde opera tu negocio?',
        intro: 'La licencia local depende de la dirección del negocio. En términos generales:',
        items: [
          { text: 'City of Las Vegas: para negocios dentro de los límites de la ciudad. Pide una solicitud propia y, según el caso, documentos como el contrato de arrendamiento a nombre de la misma entidad del negocio' },
          { text: 'Clark County: para negocios en las zonas no incorporadas del condado. Antes de aplicar se identifica la jurisdicción principal con el localizador oficial del condado' },
          { text: 'Henderson: la solicitud nueva se hace por SilverFlume y el negocio debe estar registrado y activo ante la Secretaría de Estado' },
          { text: 'North Las Vegas: tiene su propia oficina de licencias de negocio. Suele pedir tu identificación, tu Social Security o ITIN Number y tus datos personales' },
          { text: 'Boulder City y Mesquite: cada una tiene su propia oficina de licencias de negocio. Te ayudamos a preparar tu solicitud con los datos de tu negocio' },
          { text: 'Si tu negocio opera en más de una jurisdicción, puede necesitar una licencia en cada una' },
          { text: 'Atendemos todo tipo de negocio. Algunas actividades, como la venta de alcohol, la comida o los trabajos de contratista, piden además permisos de otras agencias. Te ayudamos a ver cuáles te tocan y a preparar la solicitud de tu ciudad o condado' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación oficial vigente' },
          { text: 'El nombre exacto del negocio y los datos de su registro ante el estado, si ya lo tienes' },
          { text: 'La dirección donde opera el negocio y a qué se dedica' },
          { text: 'El contrato de arrendamiento del local, si lo hay' },
          { text: 'Una forma de pago para las cuotas de la ciudad o el condado, que se pagan aparte de nuestro servicio' },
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
          { text: 'No hacemos inspecciones ni trámites de zonificación, y no te decimos si tu local cumple con las reglas de uso del terreno.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven con la dirección de tu negocio', body: 'Te atendemos por orden de llegada. Trae tu identificación y los datos de tu negocio.' },
      { title: 'Ubicamos tu jurisdicción', body: 'Revisamos contigo si tu dirección es de City of Las Vegas, de Clark County, de Henderson, de North Las Vegas, de Boulder City o de Mesquite.' },
      { title: 'Preparamos tu solicitud', body: 'Llenamos la solicitud de esa oficina con la información que tú nos das y revisamos que no falte nada.' },
      { title: 'Revisas y lo presentamos contigo presente', body: 'Lees todo con calma y, con tu aprobación, lo presentamos ante la oficina contigo presente. Las cuotas se pagan aparte.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Renovación de licencia de negocio', body: 'La licencia estatal tiene su propia fecha. Prepara tu renovación con tiempo.', href: '/negocio/renovacion-licencia', image: { src: imgRenovacion, alt: 'Dueña de una florería mirando un recordatorio en el celular mientras levanta la hoja de un calendario con una fecha marcada' } },
      { title: 'Crear LLC o Sole Proprietor', body: 'Te ayudamos a preparar y presentar tu registro ante el estado.', href: '/negocio/creacion-licencia', image: { src: imgCreacion, alt: 'Hombre llenando un formulario en línea en su laptop, en el garaje donde guarda los productos de su nuevo negocio de limpieza' } },
      { title: 'Asesoría de impuestos para negocios', body: 'Te explicamos qué impuestos y fechas le tocan a tu negocio.', href: '/negocio/asesoria-impuestos-negocio', image: { src: imgAsesoria, alt: 'Dueña de un food truck anotando en un cuaderno junto a un calendario, recibos y su laptop después del cierre' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    items: [
      { q: '¿Necesito una licencia de la ciudad o del condado si ya tengo la del estado?', a: 'Por lo general sí: la licencia del estado y la local son trámites distintos. Cuál te toca depende de la dirección y de la actividad de tu negocio. Te ayudamos a ubicar tu jurisdicción y a preparar la solicitud.' },
      { q: '¿Mi negocio es de City of Las Vegas o de Clark County?', a: 'Depende de la dirección. Muchas direcciones que dicen "Las Vegas" están en zonas no incorporadas de Clark County y no dentro de la ciudad. Lo revisamos contigo con el localizador oficial de jurisdicciones del condado.' },
      { q: '¿Me aseguran que aprueben mi licencia o permiso?', a: 'No. La aprobación la decide cada oficina. Te ayudamos a preparar la solicitud y a revisar que no falte nada, pero no prometemos el resultado ni el tiempo.' },
      { q: '¿Hacen la inspección o ven la zonificación de mi local?', a: 'No. No hacemos inspecciones ni trámites de zonificación. Si tu actividad los requiere, lo confirmas con la oficina de tu ciudad o condado.' },
      { q: '¿Me dan asesoría legal sobre mi licencia?', a: 'No. No somos abogados ni damos asesoría legal. Preparamos tu solicitud con la información que tú nos das. Para una duda legal, habla con un abogado.' },
      { q: 'Mi negocio está en Summerlin: ¿a quién le toca?', a: 'Summerlin no es una ciudad aparte. Según tu dirección, le toca City of Las Vegas o Clark County. Lo revisamos contigo con el localizador oficial del condado.' },
      { q: '¿Cuánto cuesta?', a: 'El precio de nuestro servicio depende de tu caso. Te lo decimos en la oficina antes de empezar. Las cuotas de la ciudad o el condado las pagas tú directamente, aparte.' },
      { q: '¿Necesito cita?', a: 'No. Te atendemos por orden de llegada. Trae tu identificación y los datos de tu negocio. Si es urgente, llámanos antes de venir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Las Vegas and Clark County Business Permits',
  description: 'We help with your business license or permit in Las Vegas, Clark County, Henderson, North Las Vegas, Boulder City or Mesquite. We are not attorneys.',
  breadcrumbLabel: 'Business Permits and Licenses in Las Vegas',
  service: { name: 'Local business permits and licenses', serviceType: 'Local business license application preparation' },
  hero: {
    eyebrow: 'Business',
    heading: 'Business Permits and Licenses',
    headingAccent: 'in Las Vegas',
    image: { src: heroImg, alt: 'Man holding a map on his phone and the keys to an empty storefront, in front of its glass door' },
    paragraphs: [
      'On top of the state license, your business may need a license or permit from the city or county where it operates. Depending on your business address, that means the City of Las Vegas, Clark County, Henderson, North Las Vegas, Boulder City or Mesquite. We help you prepare your application, in English or Spanish, with your information.',
      'We are not attorneys and do not give legal advice. We prepare the application with your information: we do not promise it will be approved or how long it will take, because each office decides that. Walk-ins welcome, first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why prepare your application with',
    headingAccent: 'us',
    intro: 'Each city and county has its own forms and requirements. We go over them with you, in plain language, before anything is filed.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor in a dark suit smiling in his office, with a globe in the background" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain every form and every requirement in plain language, in English or Spanish.' },
      { icon: 'pin', title: 'We help you find your jurisdiction', body: 'Many addresses that say "Las Vegas" belong to the county and not to the city. We check it with you using the official locator.' },
      { icon: 'support', title: 'You decide, we prepare', body: 'We fill out the application with the information you give us. You review everything before it is filed.' },
      { icon: 'clock', title: 'We check nothing is missing', body: 'We go over the fields and documents each office asks for before filing.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your ID and your business details. We tell you how to get here.' },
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
          { text: 'We help you find which jurisdiction your business is in: City of Las Vegas, Clark County (unincorporated areas), Henderson, North Las Vegas, Boulder City or Mesquite' },
          { text: 'We help you prepare that jurisdiction\'s license or permit application with your information' },
          { text: 'We check that no field or document on the office\'s list is missing' },
          { text: 'You decide every answer and review everything before it is filed' },
          { text: 'Registering your business with the state', href: '/en/business/llc-formation', description: 'Some cities ask that your business be registered with the state before issuing the local license.' },
          { text: 'State license renewal', href: '/en/business/business-license-renewal', description: 'The state license has its own date, different from the local one.' },
        ],
      },
      {
        id: 'jurisdicciones',
        nav: 'City or county',
        title: 'City or county: where does your business operate?',
        intro: 'The local license depends on the business address. In general terms:',
        items: [
          { text: 'City of Las Vegas: for businesses inside the city limits. It has its own application and, depending on the case, documents such as a lease in the same entity name as the business' },
          { text: 'Clark County: for businesses in the unincorporated areas of the county. Before applying, the primary jurisdiction is identified with the county\'s official locator' },
          { text: 'Henderson: new applications are made through SilverFlume and the business must be registered and active with the Secretary of State' },
          { text: 'North Las Vegas: it has its own business license office. It usually asks for your ID, your Social Security or ITIN Number and your personal details' },
          { text: 'Boulder City and Mesquite: each one has its own business license office. We help you prepare your application with your business details' },
          { text: 'If your business operates in more than one jurisdiction, it may need a license in each one' },
          { text: 'We help all kinds of businesses. Some activities, such as selling alcohol, food or contractor work, also require permits from other agencies. We help you see which ones apply to you and prepare your city or county application' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your valid official ID' },
          { text: 'The exact business name and its state registration details, if you already have them' },
          { text: 'The address where the business operates and what it does' },
          { text: 'The lease for the space, if there is one' },
          { text: 'A way to pay the city or county fees, which are paid separately from our service' },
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
          { text: 'We do not do inspections or zoning procedures, and we do not tell you whether your space meets land use rules.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Visit us with your business address', body: 'Walk-ins welcome, first come, first served. Bring your ID and your business details.' },
      { title: 'We find your jurisdiction', body: 'We check with you whether your address is in the City of Las Vegas, Clark County, Henderson, North Las Vegas, Boulder City or Mesquite.' },
      { title: 'We prepare your application', body: 'We fill out that office\'s application with the information you give us and check that nothing is missing.' },
      { title: 'You review and we file it with you present', body: 'You read everything calmly and, with your approval, we file it with the office with you present. Fees are paid separately.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Business license renewal', body: 'The state license has its own date. Prepare your renewal in time.', href: '/en/business/business-license-renewal', image: { src: imgRenovacion, alt: 'Flower shop owner checking a reminder on her phone while lifting a calendar page with one date circled' } },
      { title: 'LLC and Sole Proprietor registration', body: 'We help you prepare and file your registration with the state.', href: '/en/business/llc-formation', image: { src: imgCreacion, alt: 'Man filling out an online form on his laptop in the garage where he keeps the supplies for his new cleaning business' } },
      { title: 'Small business tax advice', body: 'We explain which taxes and dates apply to your business.', href: '/en/business/business-tax-advice', image: { src: imgAsesoria, alt: 'Food truck owner taking notes in a notebook next to a calendar, receipts and her laptop after closing time' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    items: [
      { q: 'Do I need a city or county license if I already have the state one?', a: 'Generally yes: the state license and the local one are separate processes. Which one applies depends on your business address and activity. We help you find your jurisdiction and prepare the application.' },
      { q: 'Is my business in the City of Las Vegas or in Clark County?', a: 'It depends on the address. Many addresses that say "Las Vegas" are in unincorporated areas of Clark County and not inside the city. We check it with you using the county\'s official jurisdiction locator.' },
      { q: 'Can you promise that my license or permit will be approved?', a: 'No. Each office decides on approval. We help you prepare the application and check that nothing is missing, but we do not promise the result or the timing.' },
      { q: 'Do you do the inspection or check the zoning of my space?', a: 'No. We do not do inspections or zoning procedures. If your activity requires them, you confirm with the office in your city or county.' },
      { q: 'Do you give legal advice about my license?', a: 'No. We are not attorneys and do not give legal advice. We prepare your application with the information you give us. For a legal question, speak with an attorney.' },
      { q: 'My business is in Summerlin: which office handles it?', a: 'Summerlin is not a separate city. Depending on your address, it falls under the City of Las Vegas or Clark County. We check it with you using the county\'s official locator.' },
      { q: 'How much does it cost?', a: 'The price of our service depends on your case. We tell you at the office before we start. City or county fees are paid by you directly, separately.' },
      { q: 'Do I need to book ahead?', a: 'No. We see you first come, first served. Bring your ID and your business details. If it is urgent, call us before you come.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
