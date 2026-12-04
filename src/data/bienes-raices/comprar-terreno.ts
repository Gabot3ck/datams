import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS, REAL_ESTATE } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';
import featureImg from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import faqImg from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import imgCasa from '../../assets/images/megamenu/datamultiservices-bienes-raices.webp';
import imgItin from '../../assets/images/itin-ein/datamultiservices-itin-ein-renovar-itin-las-vegas.webp';
import imgTaxes from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';

const es: ServicePageContent = {
  title: 'Comprar Terreno en Nevada | Las Vegas',
  description: 'Te ayudamos a encontrar y comprar tu terreno en Nevada, en español. No somos abogados ni prestamistas. No prometemos precios ni plazos.',
  breadcrumbLabel: 'Comprar Terreno en Nevada',
  service: { name: 'Compra de terreno', serviceType: 'Land buyer assistance', provider: false, areaServed: { '@type': 'State', name: 'Nevada' } },
  hero: {
    eyebrow: 'Real Estate',
    heading: 'Comprar Terreno',
    headingAccent: 'en Nevada',
    image: { src: heroImg, alt: 'Manos llenando una solicitud sobre una mesa de madera, junto a una libreta azul, un celular, una mochila vino y llaves con llavero en forma de casa' },
    notice: `Servicio de bienes raíces ofrecido por una agente con licencia de Nevada que trabaja bajo ${REAL_ESTATE.brokerage}, licencia ${REAL_ESTATE.license}.`,
    paragraphs: [
      'Un terreno trae preguntas distintas a las de una vivienda ya construida: para qué lo quieres, qué se puede hacer en él y qué servicios tiene cerca. Aquí una agente de bienes raíces con licencia de Nevada te explica el proceso en español, te ayuda a buscar y te acompaña a visitar y a preparar tu oferta.',
      'No somos abogados ni prestamistas. No confirmamos qué se puede construir ni prometemos precios ni plazos. Te decimos con claridad qué hacemos y a quién acudir para lo demás. Atención por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué comprar tu terreno con',
    headingAccent: 'nuestra agente',
    intro: 'Un terreno tiene sus propios detalles. Los revisamos contigo, en español y sin presión.',
    image: { src: featureImg, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Explicamos en español cada término: lote, parcela, linderos, acceso a servicios y más.' },
      { icon: 'support', title: 'Te acompañamos paso a paso', body: 'De la búsqueda a la visita y a la oferta, tienes a quién preguntarle.' },
      { icon: 'idcard', title: 'Te decimos qué preguntar', body: 'Te damos una lista de cosas por revisar antes de ofertar, y a quién consultar cada una.' },
      { icon: 'clock', title: 'Sin presión', body: 'Tú decides cuándo visitar y cuándo ofertar. No te apuramos.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a conversar a la oficina. Si quieres confirmar que la agente está, llámanos antes.' },
      { icon: 'pin', title: 'Terrenos en Nevada', body: 'La agente busca contigo según la zona, el tamaño y el uso que le quieres dar.' },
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
          { text: 'Una plática para entender qué buscas: ubicación, tamaño y para qué lo quieres' },
          { text: 'Explicación, en general, de cómo funciona la compra de un terreno' },
          { text: 'Búsqueda de terrenos disponibles que se ajusten a lo que buscas, y visitas contigo' },
          { text: 'Una lista de cosas por revisar antes de ofertar, y a quién consultar cada una' },
          { text: 'Ayuda para preparar y presentar tu oferta, sin prometer que la acepten' },
          { text: 'Acompañamiento hasta el cierre, en coordinación con tu prestamista, si lo hay, y la title o escrow company' },
        ],
      },
      {
        id: 'revisar',
        nav: 'Qué revisar',
        title: 'Qué revisar antes de comprar un terreno',
        intro: 'En términos generales. Las respuestas las dan la ciudad, el condado u otros profesionales, no nosotros.',
        items: [
          { text: 'Zonificación y uso permitido: consulta a la ciudad o al condado' },
          { text: 'Acceso a agua, luz, drenaje y caminos: consulta a las compañías de servicios y al condado' },
          { text: 'Medidas y linderos: un topógrafo con licencia puede confirmarlos' },
          { text: 'Restricciones y cuotas del área, como las de una asociación de vecinos: pregúntale a la asociación o a la title company' },
          { text: 'Impuestos de propiedad: consulta a un CPA o al condado' },
          { text: 'Financiamiento: el de un terreno puede ser distinto al de una vivienda, pregúntale a tu prestamista' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu primera visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'Tu Social Security Number o tu ITIN Number, si ya los tienes' },
          { text: 'Una idea de lo que buscas: ubicación, tamaño y uso que le quieres dar' },
          { text: 'El presupuesto con el que te sientes cómodo' },
          { text: 'Tus preguntas anotadas, para no olvidar ninguna' },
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
          { text: 'No revisamos contratos, títulos ni escrituras, ni damos asesoría fiscal: eso lo hace un abogado, una title o escrow company o un CPA.' },
          { text: 'No somos prestamistas ni aprobamos préstamos: lo decide tu prestamista.' },
          { text: 'No prometemos precios, tasas, plazos ni que te acepten una oferta.' },
          { text: 'No confirmamos qué se puede construir en el terreno: eso lo define la ciudad o el condado.' },
        ],
      },
      {
        id: 'igualdad',
        nav: 'Vivienda justa',
        title: 'Igualdad de oportunidades en la vivienda',
        items: [
          { text: 'Igualdad de oportunidades en la vivienda (Equal Housing Opportunity).' },
          { text: 'Atendemos a todas las personas por igual, sin distinción por raza, color, religión, sexo, discapacidad, estado familiar, origen nacional ni ninguna otra categoría que proteja la ley.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Cuéntanos qué buscas', body: 'Ven a la oficina o llámanos. Platicamos de dónde, de qué tamaño y para qué quieres el terreno. Es solo una plática.' },
      { title: 'Revisa lo importante', body: 'Te damos una lista de cosas por revisar y te decimos a quién consultar cada una.' },
      { title: 'Busca y visita terrenos', body: 'La agente te muestra terrenos que se ajusten a lo que buscas y te acompaña a verlos.' },
      { title: 'Presenta tu oferta y llega al cierre', body: 'La agente te ayuda a preparar tu oferta y te acompaña hasta el cierre. Tú decides en cada paso.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'También te puede interesar',
    heading: 'Servicios',
    headingAccent: 'relacionados',
    cards: [
      {
        title: 'Compra de casa',
        body: 'Te acompañamos en todo el proceso para comprar tu casa.',
        href: '/bienes-raices/comprar-casa',
        image: { src: imgCasa, alt: 'Familia de espaldas, abrazada, frente a una casa de estuco con techo de tejas y jardín de grava y agave al atardecer' },
      },
      {
        title: 'Solicitar tu ITIN Number',
        body: 'Si tienes que declarar impuestos y aún no tienes ITIN, te ayudamos a preparar tu solicitud (servicio aparte).',
        href: '/itin-ein/solicitar-itin',
        image: { src: imgItin, alt: 'Manos sosteniendo una carta antigua sobre una mesa de madera, junto a una pila de formularios, un sobre, una mochila infantil y un tazón de cereal' },
      },
      {
        title: 'Taxes personales',
        body: 'Preparamos tu declaración de impuestos, aparte del servicio de bienes raíces.',
        href: '/taxes/declaracion-personal',
        image: { src: imgTaxes, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' },
      },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: 'Pila de documentos con un clip y una pluma sobre un escritorio negro, junto a una caja de archivo vino' },
    items: [
      {
        q: '¿Puedo construir en cualquier terreno?',
        a: 'No siempre. Lo que se puede construir depende de la zonificación y de los permisos de la ciudad o del condado. No lo confirmamos nosotros: te decimos que lo preguntes antes de ofertar y a qué oficina acudir.',
      },
      {
        q: '¿Se puede financiar un terreno?',
        a: 'Depende de cada prestamista y de cada terreno, y puede ser distinto al financiamiento de una vivienda. No somos prestamistas ni prometemos que te aprueben. Habla con un prestamista.',
      },
      {
        q: '¿Qué cambia respecto a comprar una vivienda ya construida?',
        a: 'En un terreno pesan más el uso permitido, el acceso a agua, luz y drenaje, y los linderos. La agente te explica en general qué revisar y a quién consultar cada punto.',
      },
      {
        q: '¿Quién revisa el título y los linderos?',
        a: 'No somos abogados y no revisamos títulos ni escrituras. Para eso acude a un abogado o a una title o escrow company. Los linderos y las medidas los confirma un topógrafo con licencia.',
      },
      {
        q: '¿Necesito cita?',
        a: 'No. Te atendemos por orden de llegada. Si quieres confirmar que la agente de Real Estate está disponible, llámanos antes de venir.',
      },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Buy Land in Nevada | English and Spanish',
  description: 'We help you find and buy land in Nevada, in English or Spanish. We are not attorneys or lenders. We do not promise prices or timelines.',
  breadcrumbLabel: 'Buy Land in Nevada',
  service: { name: 'Buying land', serviceType: 'Land buyer assistance', provider: false, areaServed: { '@type': 'State', name: 'Nevada' } },
  hero: {
    eyebrow: 'Real Estate',
    heading: 'Buy Land',
    headingAccent: 'in Nevada',
    image: { src: heroImg, alt: 'Hands filling out an application on a wooden table, next to a blue notebook, a phone, a wine-colored backpack and keys with a house-shaped keychain' },
    notice: `Real estate services provided by a Nevada-licensed agent who works under ${REAL_ESTATE.brokerage}, license ${REAL_ESTATE.license}.`,
    paragraphs: [
      "Land raises different questions than a finished home: what you want it for, what can be done on it and which services are nearby. Here a Nevada-licensed real estate agent explains the process, helps you search and goes with you to visit and prepare your offer. Service in English and Spanish.",
      "We are not attorneys or lenders. We do not confirm what can be built, and we do not promise prices or timelines. We tell you clearly what we do and who to go to for the rest. We serve people in the order they arrive.",
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why buy your land with',
    headingAccent: 'us',
    intro: 'Land has its own details. We go over them with you, in English or Spanish and without pressure.',
    image: { src: featureImg, alt: "Front of the Data's & Multiservices office in Las Vegas" },
    items: [
      { icon: 'language', title: 'English and Spanish', body: 'We explain every term in English or Spanish: lot, parcel, boundaries, utility access and more.' },
      { icon: 'support', title: 'We walk with you step by step', body: 'From the search to the visit and the offer, you have someone to ask.' },
      { icon: 'idcard', title: 'We tell you what to ask', body: 'We give you a list of things to check before you make an offer, and who to ask about each one.' },
      { icon: 'clock', title: 'No pressure', body: 'You decide when to visit and when to make an offer. We do not rush you.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Stop by the office to talk. If you want to confirm the agent is in, call us first.' },
      { icon: 'pin', title: 'Land in Nevada', body: 'The agent searches with you based on the area, the size and what you want to use it for.' },
    ],
  },
  includes: {
    eyebrow: 'Before you come',
    heading: 'Everything this',
    headingAccent: 'service includes',
    groups: [
      {
        id: 'incluye',
        nav: "What's included",
        title: "What's included in this service",
        items: [
          { text: 'A conversation to understand what you want: location, size and what you plan to use it for' },
          { text: 'A general explanation of how buying land works' },
          { text: 'A search for available land that fits what you want, and visits with you' },
          { text: 'A list of things to check before you make an offer, and who to ask about each one' },
          { text: 'Help preparing and submitting your offer, without promising it will be accepted' },
          { text: 'Support through closing, coordinating with your lender, if you have one, and the title or escrow company' },
        ],
      },
      {
        id: 'revisar',
        nav: 'What to check',
        title: 'What to check before buying land',
        intro: 'In general terms. The city, the county or other professionals give the answers, not us.',
        items: [
          { text: 'Zoning and permitted use: ask the city or the county' },
          { text: 'Access to water, power, sewer and roads: ask the utility companies and the county' },
          { text: 'Measurements and boundaries: a licensed surveyor can confirm them' },
          { text: 'Area restrictions and fees, such as those of a homeowners association: ask the association or the title company' },
          { text: 'Property taxes: ask a CPA or the county' },
          { text: 'Financing: it can differ from financing a home, so ask your lender' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your first visit',
        intro: 'You do not need everything to start. If something is missing, call us before you come.',
        items: [
          { text: 'A valid photo ID' },
          { text: 'Your Social Security Number or ITIN Number, if you already have one' },
          { text: 'An idea of what you want: location, size and what you plan to use it for' },
          { text: 'The budget you feel comfortable with' },
          { text: 'Your questions written down, so you do not forget any' },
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
          { text: 'We do not review contracts, titles or deeds, or give tax advice: an attorney, a title or escrow company or a CPA does that.' },
          { text: 'We are not lenders and do not approve loans: your lender decides.' },
          { text: 'We do not promise prices, rates, timelines or that an offer will be accepted.' },
          { text: 'We do not confirm what can be built on the land: the city or the county decides that.' },
        ],
      },
      {
        id: 'igualdad',
        nav: 'Fair housing',
        title: 'Equal Housing Opportunity',
        items: [
          { text: 'Equal Housing Opportunity.' },
          { text: 'We serve everyone equally, regardless of race, color, religion, sex, disability, familial status, national origin or any other category the law protects.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'No hassle',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Tell us what you are looking for', body: 'Stop by the office or call us. We talk about where, how big and what you want the land for. It is just a conversation.' },
      { title: 'Check what matters', body: 'We give you a list of things to check and tell you who to ask about each one.' },
      { title: 'Search and visit land', body: 'The agent shows you land that fits what you are looking for and goes with you to see it.' },
      { title: 'Make your offer and reach closing', body: 'The agent helps you prepare your offer and stays with you through closing. You decide at every step.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'You may also like',
    heading: 'Related',
    headingAccent: 'services',
    cards: [
      {
        title: 'Buying a home',
        body: 'We guide you through every step of buying your home.',
        href: '/en/real-estate/buy-a-home',
        image: { src: imgCasa, alt: 'A family seen from behind, arms around each other, facing a stucco house with a tile roof and a gravel yard with agave plants at sunset' },
      },
      {
        title: 'Apply for your ITIN Number',
        body: 'If you need to file taxes and do not have an ITIN yet, we help you prepare your application (a separate service).',
        href: '/en/itin-ein/itin-application',
        image: { src: imgItin, alt: 'Hands holding an old letter over a wooden table, next to a stack of forms, an envelope, a child\'s backpack and a bowl of cereal' },
      },
      {
        title: 'Personal taxes',
        body: 'We prepare your tax return, separately from the real estate service.',
        href: '/en/taxes/personal-tax-return',
        image: { src: imgTaxes, alt: 'Tax forms, a calculator and a wine-colored folder on a wooden desk' },
      },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: 'A stack of clipped documents and a pen on a black desk, next to a wine-colored file box' },
    items: [
      {
        q: 'Can I build on any piece of land?',
        a: 'Not always. What you can build depends on zoning and on permits from the city or the county. We do not confirm it: we tell you to ask before you make an offer and which office to go to.',
      },
      {
        q: 'Can land be financed?',
        a: 'It depends on each lender and each property, and it can differ from financing a home. We are not lenders and do not promise approval. Talk to a lender.',
      },
      {
        q: 'How is it different from buying a finished home?',
        a: 'With land, permitted use, access to water, power and sewer, and boundaries weigh more. The agent explains in general what to check and who to ask about each point.',
      },
      {
        q: 'Who reviews the title and the boundaries?',
        a: 'We are not attorneys and do not review titles or deeds. For that, go to an attorney or a title or escrow company. A licensed surveyor confirms boundaries and measurements.',
      },
      {
        q: 'Do I need an appointment?',
        a: 'No. We serve people in the order they arrive. If you want to confirm the real estate agent is available, call us before you come.',
      },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
