import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/negocio/datamultiservices-negocio-creacion-licencia-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import imgAsesoria from '../../assets/images/negocio/datamultiservices-negocio-asesoria-impuestos-negocio-las-vegas.webp';
import imgDeclaracion from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';
import imgPermisos from '../../assets/images/negocio/datamultiservices-negocio-permisos-ciudad-condado-las-vegas.webp';

const es: ServicePageContent = {
  title: 'Crear LLC o Sole Proprietor en Nevada | Las Vegas',
  description: 'Te ayudamos a preparar y presentar tu registro de LLC o Sole Proprietor en Nevada, en español, con tus datos. No somos abogados.',
  breadcrumbLabel: 'Crear LLC o Sole Proprietor en Las Vegas',
  service: { name: 'Registro de LLC o Sole Proprietor', serviceType: 'Business registration form preparation' },
  hero: {
    eyebrow: 'Negocio',
    heading: 'Crear LLC o Sole Proprietor',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Hombre llenando un formulario en línea en su laptop, en el garaje donde guarda los productos de su nuevo negocio de limpieza' },
    imagePosition: 'object-[50%_72%]',
    paragraphs: [
      'Abrir un negocio en Nevada empieza con un registro ante el estado. Aquí te ayudamos a preparar y presentar ese registro, en español, con tus datos y tus decisiones. Tú nos dices cómo se va a llamar tu negocio y qué estructura elegiste. Nosotros llenamos los formularios contigo y revisamos que no falte nada.',
      'No somos abogados ni damos asesoría legal. No te decimos si te conviene una LLC o un Sole Proprietor: eso lo decides tú, con un abogado o con un CPA. Te atendemos por orden de llegada, sin cita.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué preparar tu registro con',
    headingAccent: 'nosotros',
    intro: 'Un registro de negocio tiene formularios y datos que deben coincidir entre sí. Lo preparamos contigo, en español, y te decimos desde el inicio qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesor de Data's & Multiservices con traje oscuro sonriendo en su oficina, con un globo terráqueo al fondo" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada campo y cada documento en español, sin tecnicismos.' },
      { icon: 'support', title: 'Tú decides, nosotros preparamos', body: 'Usamos la información que tú nos das. Tú decides el nombre, la estructura y cada respuesta, y revisas todo antes de presentar.' },
      { icon: 'clock', title: 'Revisamos que no falte nada', body: 'Repasamos contigo los datos y los campos que pide el estado antes de presentar el registro.' },
      { icon: 'pin', title: 'Conocemos Nevada', body: 'Te explicamos qué registra el estado y qué licencias pide además tu ciudad o condado.' },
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
          { text: 'Te ayudamos a preparar y presentar tu registro en SilverFlume, el portal de negocios de Nevada, con los datos que tú nos das' },
          { text: 'Si es una LLC: los documentos de la LLC (Articles of Organization), la lista inicial de gerentes o miembros (Initial List) y la State Business License' },
          { text: 'Si es un Sole Proprietor: la State Business License a tu nombre' },
          { text: 'Si tu negocio usa un nombre comercial (DBA o Fictitious Firm Name): te ayudamos a preparar su registro ante el County Clerk de Clark County' },
          { text: 'Revisamos que no falte ningún campo ni dato antes de presentar' },
          { text: 'Tú decides cada respuesta y revisas todo antes de que se presente' },
          { text: 'Licencia o permiso de tu ciudad o condado', href: '/negocio/permisos-ciudad-condado', description: 'Después del registro estatal, la ciudad o el condado donde opera tu negocio pueden pedir su propia licencia.' },
          { text: 'Solicitud de EIN', href: '/itin-ein/solicitar-ein', description: 'Con tu negocio registrado, te ayudamos a preparar la solicitud de EIN.' },
        ],
      },
      {
        id: 'estructuras',
        nav: 'LLC y Sole Proprietor',
        title: 'LLC y Sole Proprietor: lo básico',
        intro: 'Te explicamos en general qué registra el estado en cada caso. Elegir cuál te conviene es decisión tuya, con un abogado o con un CPA.',
        items: [
          { text: 'Sole Proprietor: en Nevada no se crea una entidad aparte. Tú y el negocio son la misma persona, y lo que pide el estado es la State Business License a tu nombre' },
          { text: 'Si tu negocio usa un nombre distinto al tuyo (un nombre comercial o DBA), ese nombre se registra aparte ante la oficina del County Clerk del condado donde operas' },
          { text: 'LLC: es una entidad registrada ante la Secretaría de Estado. Pide los documentos de la LLC, la lista inicial, la State Business License y un agente registrado (registered agent) que tú eliges' },
          { text: 'Para decidir qué estructura te conviene, te remitimos a un abogado o a un CPA' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación oficial vigente' },
          { text: 'Tu Social Security Number o ITIN Number' },
          { text: 'Tu teléfono y tu correo electrónico' },
          { text: 'El nombre del negocio que quieres usar, y una o dos opciones por si ya está tomado' },
          { text: 'La dirección del negocio y a qué se va a dedicar' },
          { text: 'Si es una LLC: el nombre y la dirección de cada dueño o gerente' },
          { text: 'Si es una LLC: el nombre del agente registrado que elegiste' },
          { text: 'Una forma de pago para las cuotas del estado, que se pagan aparte de nuestro servicio' },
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
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven con los datos de tu negocio', body: 'Te atendemos por orden de llegada. Trae tu identificación y la información de tu negocio.' },
      { title: 'Confirmas la estructura que elegiste', body: 'Nos dices si será una LLC o un Sole Proprietor. Si no estás seguro, antes habla con un abogado o un CPA.' },
      { title: 'Preparamos el registro con tus datos', body: 'Llenamos los formularios con la información que tú nos das y revisamos que no falte nada.' },
      { title: 'Revisas y lo presentamos contigo presente', body: 'Lees todo con calma, decides cada respuesta y lo presentamos ante el estado contigo en la oficina.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Asesoría de impuestos para negocios', body: 'Te explicamos qué impuestos y fechas le tocan a tu negocio.', href: '/negocio/asesoria-impuestos-negocio', image: { src: imgAsesoria, alt: 'Dueña de un food truck anotando en un cuaderno junto a un calendario, recibos y su laptop después del cierre' } },
      { title: 'Declaración de negocio y LLC', body: 'Preparamos la declaración de impuestos de tu negocio, aparte de tus impuestos personales.', href: '/taxes/declaracion-negocio', image: { src: imgDeclaracion, alt: 'Manos con un recibo, una tableta con una gráfica de barras y una pila de papeles sobre un banco de taller' } },
      { title: 'Permisos del condado y la ciudad', body: 'Te ayudamos a preparar tu solicitud de licencia o permiso local.', href: '/negocio/permisos-ciudad-condado', image: { src: imgPermisos, alt: 'Hombre con un mapa en el celular y las llaves de un local vacío, frente a su puerta de vidrio' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    items: [
      { q: '¿Ustedes crean mi LLC?', a: 'Te ayudamos a preparar y presentar tu registro con tus datos y tus decisiones. Tú decides el nombre y la estructura, revisas todo y das el visto bueno. No somos abogados ni damos asesoría legal.' },
      { q: '¿Me conviene una LLC o un Sole Proprietor?', a: 'Depende de tu negocio, y es una decisión legal y de impuestos. No la tomamos por ti: habla antes con un abogado o con un CPA. Cuando ya decidiste, te ayudamos con el registro.' },
      { q: '¿Un Sole Proprietor necesita licencia?', a: 'En Nevada, un Sole Proprietor que hace negocios necesita la State Business License, salvo que la ley lo exente. Si no estás seguro de si te toca, confírmalo con la Secretaría de Estado o con un abogado.' },
      { q: '¿Con la licencia del estado ya puedo abrir?', a: 'No necesariamente. Además del estado, la ciudad o el condado donde opera tu negocio pueden pedir su propia licencia. Mira cómo te ayudamos a prepararla en la página de permisos del condado y la ciudad.' },
      { q: '¿Necesito un agente registrado?', a: 'Una LLC debe nombrar un agente registrado. Nosotros no actuamos como agente registrado: tú eliges a la persona o empresa que lo será.' },
      { q: '¿Me ayudan a registrar mi nombre comercial (DBA)?', a: 'Sí. Si tu negocio usa un nombre distinto al tuyo, te ayudamos a preparar su registro (Fictitious Firm Name) ante el County Clerk de Clark County, con tus datos.' },
      { q: '¿Cuánto cuesta?', a: 'El precio de nuestro servicio depende de tu caso. Te lo decimos en la oficina antes de empezar. Las cuotas del estado, la ciudad o el condado las pagas tú directamente, aparte.' },
      { q: '¿Necesito cita?', a: 'No. Te atendemos por orden de llegada. Trae tu identificación y los datos de tu negocio. Si es urgente, llámanos antes de venir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Nevada LLC and Sole Proprietor Registration Help',
  description: 'We help you prepare and file your Nevada LLC or Sole Proprietor registration, in English or Spanish, with your information. We are not attorneys.',
  breadcrumbLabel: 'LLC and Sole Proprietor Registration in Las Vegas',
  service: { name: 'LLC and Sole Proprietor registration', serviceType: 'Business registration form preparation' },
  hero: {
    eyebrow: 'Business',
    heading: 'LLC and Sole Proprietor Registration',
    headingAccent: 'in Las Vegas',
    image: { src: heroImg, alt: 'Man filling out an online form on his laptop in the garage where he keeps the supplies for his new cleaning business' },
    imagePosition: 'object-[50%_72%]',
    paragraphs: [
      'Opening a business in Nevada starts with a registration with the state. We help you prepare and file that registration, in English or Spanish, with your information and your decisions. You tell us what your business will be called and which structure you chose. We fill out the forms with you and check that nothing is missing.',
      'We are not attorneys and do not give legal advice. We do not tell you whether an LLC or a Sole Proprietor suits you: you decide that, with an attorney or a CPA. Walk-ins welcome, first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why prepare your registration with',
    headingAccent: 'us',
    intro: 'A business registration has forms and details that must match each other. We prepare it with you, in plain language, and we tell you from the start what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor in a dark suit smiling in his office, with a globe in the background" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain every field and every document in plain language, in English or Spanish.' },
      { icon: 'support', title: 'You decide, we prepare', body: 'We use the information you give us. You decide the name, the structure and every answer, and you review everything before it is filed.' },
      { icon: 'clock', title: 'We check nothing is missing', body: 'We go over the details and fields the state asks for before the registration is filed.' },
      { icon: 'pin', title: 'We know Nevada', body: 'We explain what the state registers and which licenses your city or county may also require.' },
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
          { text: 'We help you prepare and file your registration on SilverFlume, Nevada\'s business portal, with the information you give us' },
          { text: 'If it is an LLC: the LLC documents (Articles of Organization), the initial list of managers or members (Initial List) and the State Business License' },
          { text: 'If it is a Sole Proprietor: the State Business License in your name' },
          { text: 'If your business uses a trade name (DBA or Fictitious Firm Name): we help you prepare its registration with the Clark County Clerk' },
          { text: 'We check that no field or detail is missing before filing' },
          { text: 'You decide every answer and review everything before it is filed' },
          { text: 'City or county license or permit', href: '/en/business/business-permits', description: 'After the state registration, the city or county where your business operates may require its own license.' },
          { text: 'EIN application', href: '/en/itin-ein/ein-application', description: 'Once your business is registered, we help you prepare the EIN application.' },
        ],
      },
      {
        id: 'estructuras',
        nav: 'LLC and Sole Proprietor',
        title: 'LLC and Sole Proprietor: the basics',
        intro: 'We explain in general terms what the state registers in each case. Choosing which one suits you is your decision, with an attorney or a CPA.',
        items: [
          { text: 'Sole Proprietor: in Nevada no separate entity is created. You and the business are the same person, and what the state asks for is the State Business License in your name' },
          { text: 'If your business uses a name other than your own (a trade name or DBA), that name is registered separately with the County Clerk\'s office in the county where you operate' },
          { text: 'LLC: it is an entity registered with the Secretary of State. It needs the LLC documents, the initial list, the State Business License and a registered agent that you choose' },
          { text: 'To decide which structure suits you, we refer you to an attorney or a CPA' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your valid official ID' },
          { text: 'Your Social Security Number or ITIN Number' },
          { text: 'Your phone number and email address' },
          { text: 'The business name you want to use, and one or two backup options in case it is taken' },
          { text: 'The business address and what it will do' },
          { text: 'If it is an LLC: the name and address of each owner or manager' },
          { text: 'If it is an LLC: the name of the registered agent you chose' },
          { text: 'A way to pay the state fees, which are paid separately from our service' },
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
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Visit us with your business details', body: 'Walk-ins welcome, first come, first served. Bring your ID and your business information.' },
      { title: 'You confirm the structure you chose', body: 'You tell us whether it will be an LLC or a Sole Proprietor. If you are not sure, speak first with an attorney or a CPA.' },
      { title: 'We prepare the registration with your information', body: 'We fill out the forms with the information you give us and check that nothing is missing.' },
      { title: 'You review and we file it with you present', body: 'You read everything calmly, decide every answer, and we file it with the state with you at our office.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Small business tax advice', body: 'We explain which taxes and dates apply to your business.', href: '/en/business/business-tax-advice', image: { src: imgAsesoria, alt: 'Food truck owner taking notes in a notebook next to a calendar, receipts and her laptop after closing time' } },
      { title: 'Business and LLC tax return', body: 'We prepare the tax return for your business, separate from your personal taxes.', href: '/en/taxes/business-tax-return', image: { src: imgDeclaracion, alt: 'Hands holding a receipt, a tablet with a bar chart and a stack of papers on a workshop bench' } },
      { title: 'County and city permits', body: 'We help you prepare your local license or permit application.', href: '/en/business/business-permits', image: { src: imgPermisos, alt: 'Man holding a map on his phone and the keys to an empty storefront, in front of its glass door' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    items: [
      { q: 'Do you set up my LLC for me?', a: 'We help you prepare and file your registration with your information and your decisions. You decide the name and the structure, review everything and give your approval. We are not attorneys and do not give legal advice.' },
      { q: 'Does an LLC or a Sole Proprietor suit me better?', a: 'It depends on your business, and it is a legal and tax decision. We do not make it for you: speak first with an attorney or a CPA. Once you have decided, we help you with the registration.' },
      { q: 'Does a Sole Proprietor need a license?', a: 'In Nevada, a Sole Proprietor doing business needs the State Business License, unless the law exempts it. If you are not sure whether it applies to you, confirm with the Secretary of State or an attorney.' },
      { q: 'Can I open once I have the state license?', a: 'Not necessarily. Besides the state, the city or county where your business operates may require its own license. See how we help you prepare it on the county and city permits page.' },
      { q: 'Do I need a registered agent?', a: 'An LLC must name a registered agent. We do not act as a registered agent: you choose the person or company that will be one.' },
      { q: 'Can you help me register my trade name (DBA)?', a: 'Yes. If your business uses a name other than your own, we help you prepare its registration (Fictitious Firm Name) with the Clark County Clerk, with your information.' },
      { q: 'How much does it cost?', a: 'The price of our service depends on your case. We tell you at the office before we start. State, city or county fees are paid by you directly, separately.' },
      { q: 'Do I need to book ahead?', a: 'No. We see you first come, first served. Bring your ID and your business details. If it is urgent, call us before you come.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
