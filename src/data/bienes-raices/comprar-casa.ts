import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS, REAL_ESTATE } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-bienes-raices.webp';
import featureImg from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import faqImg from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import imgTerreno from '../../assets/images/itin-ein/datamultiservices-itin-ein-renovar-itin-las-vegas.webp';
import imgItin from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';
import imgTaxes from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';

const es: ServicePageContent = {
  title: 'Comprar Casa en Las Vegas | En Español',
  description: 'Te acompañamos a comprar tu casa en Las Vegas, paso a paso y en español. No somos abogados ni prestamistas. No prometemos tasas ni precios.',
  breadcrumbLabel: 'Comprar Casa en Las Vegas',
  service: { name: 'Compra de casa', serviceType: 'Home buyer assistance', provider: false },
  hero: {
    eyebrow: 'Real Estate',
    heading: 'Comprar Casa',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Familia de espaldas, abrazada, frente a una casa de estuco con techo de tejas y jardín de grava y agave al atardecer' },
    notice: `Servicio de bienes raíces ofrecido por una agente con licencia de Nevada que trabaja bajo ${REAL_ESTATE.brokerage}, licencia ${REAL_ESTATE.license}.`,
    paragraphs: [
      'Comprar tu casa se siente grande, y lo es. Aquí una agente de bienes raíces con licencia de Nevada te explica el proceso en español, te muestra casas que se ajusten a lo que buscas y te acompaña a visitarlas, preparar tu oferta y llegar al cierre. Tú decides cada paso.',
      'No somos abogados ni prestamistas. No aprobamos préstamos ni prometemos tasas, precios ni plazos. Te decimos con claridad qué hacemos y a quién acudir para lo demás. Atención por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué comprar tu casa con',
    headingAccent: 'nuestra agente',
    intro: 'Tu primera casa, o la siguiente, trae muchas preguntas. Las resolvemos contigo, en español y sin presión.',
    image: { src: featureImg, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Cada término de la compra, desde la oferta hasta el cierre, te lo explicamos en español.' },
      { icon: 'support', title: 'Te acompañamos paso a paso', body: 'Desde la primera plática hasta la entrega de llaves, tienes a quién preguntarle.' },
      { icon: 'idcard', title: 'Te decimos qué reunir', body: 'Te contamos qué suelen pedir los prestamistas para que llegues preparado.' },
      { icon: 'clock', title: 'Sin presión', body: 'Tú decides cuándo ver casas y cuándo ofertar. No te apuramos.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a conversar a la oficina. Si quieres confirmar que la agente está, llámanos antes.' },
      { icon: 'pin', title: 'Casas de Las Vegas y alrededores', body: 'La agente busca contigo según la zona y lo que necesita tu familia.' },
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
          { text: 'Una plática para entender qué buscas: zona, tipo de casa y tus prioridades' },
          { text: 'Explicación, en general, de cómo funciona la compra de una casa' },
          { text: 'Búsqueda de casas que se ajusten a lo que buscas, y visitas contigo' },
          { text: 'Ayuda para preparar y presentar tu oferta, sin prometer que la acepten' },
          { text: 'Acompañamiento hasta el cierre, en coordinación con tu prestamista y la title o escrow company' },
        ],
      },
      {
        id: 'proceso',
        nav: 'El proceso en general',
        title: 'El proceso de compra, en general',
        intro: 'Así suele ser. Los requisitos y los plazos los define cada prestamista y cada caso.',
        items: [
          { text: 'Hablas con un prestamista para saber qué préstamo podrías pedir. La preaprobación la emite él, no nosotros' },
          { text: 'Buscas y visitas casas con la agente' },
          { text: 'Presentas una oferta por la casa que te gustó' },
          { text: 'Se hacen la inspección y el avalúo, a cargo de profesionales aparte' },
          { text: 'Firmas y cierras en una title o escrow company' },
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
          { text: 'Los documentos de ingresos que tu prestamista te pida, como talones de pago o tus declaraciones de impuestos' },
          { text: 'Una lista de lo que buscas: zona, número de recámaras y el presupuesto con el que te sientes cómodo' },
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
          { text: 'No hacemos la inspección ni el avalúo de la casa: los hacen profesionales con licencia aparte.' },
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
      { title: 'Cuéntanos qué buscas', body: 'Ven a la oficina o llámanos. Platicamos de la casa que imaginas y de lo que te preocupa. Es solo una plática.' },
      { title: 'Habla con tu prestamista', body: 'Te explicamos qué es una preaprobación y qué suelen pedir. La emite tu prestamista, no nosotros.' },
      { title: 'Busca y visita casas', body: 'La agente te muestra casas que se ajusten a lo que buscas y te acompaña a verlas.' },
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
        title: 'Compra de terreno',
        body: 'Te ayudamos a encontrar y comprar tu terreno.',
        href: '/bienes-raices/comprar-terreno',
        image: { src: imgTerreno, alt: 'Manos sosteniendo una carta antigua sobre una mesa de madera, junto a una pila de formularios, un sobre, una mochila infantil y un tazón de cereal' },
      },
      {
        title: 'Solicitar tu ITIN Number',
        body: 'Si tienes que declarar impuestos y aún no tienes ITIN, te ayudamos a preparar tu solicitud (servicio aparte).',
        href: '/itin-ein/solicitar-itin',
        image: { src: imgItin, alt: 'Manos llenando una solicitud sobre una mesa de madera, junto a una libreta azul, un celular, una mochila vino y llaves con llavero en forma de casa' },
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
        q: '¿Puedo comprar casa con ITIN?',
        a: 'Pregúntale a la agente. Algunos prestamistas trabajan con compradores que tienen ITIN, pero los requisitos, la tasa y si te aprueban los decide cada prestamista. Nosotros no aprobamos préstamos ni prometemos tasas. Si aún no tienes ITIN, te ayudamos a preparar tu solicitud como servicio aparte.',
      },
      {
        q: '¿Necesito una preaprobación antes de ver casas?',
        a: 'Lo más común es hablar antes con un prestamista, porque así sabes qué rango de precio puedes considerar. La preaprobación la emite el prestamista, no nosotros, y no prometemos que te la den.',
      },
      {
        q: '¿Cuánto necesito de enganche?',
        a: 'Depende del prestamista y del tipo de préstamo. No damos cifras ni prometemos montos. La agente te explica en general cómo funciona y te sugiere qué preguntarle a tu prestamista.',
      },
      {
        q: '¿Quién revisa el contrato y los papeles de la compra?',
        a: 'No somos abogados y no revisamos contratos, títulos ni escrituras. Para eso acude a un abogado o a una title o escrow company. Para los impuestos de la compra, habla con un CPA.',
      },
      {
        q: '¿Necesito cita?',
        a: 'No. Te atendemos por orden de llegada. Si quieres confirmar que la agente de Real Estate está disponible, llámanos antes de venir.',
      },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Buy a Home in Las Vegas | English and Spanish',
  description: 'We guide you through buying a home in Las Vegas, step by step, in English or Spanish. We are not attorneys or lenders. No promised rates or prices.',
  breadcrumbLabel: 'Buy a Home in Las Vegas',
  service: { name: 'Buying a home', serviceType: 'Home buyer assistance', provider: false },
  hero: {
    eyebrow: 'Real Estate',
    heading: 'Buy a Home',
    headingAccent: 'in Las Vegas',
    image: { src: heroImg, alt: 'A family seen from behind, arms around each other, facing a stucco house with a tile roof and a gravel yard with agave plants at sunset' },
    notice: `Real estate services provided by a Nevada-licensed agent who works under ${REAL_ESTATE.brokerage}, license ${REAL_ESTATE.license}.`,
    paragraphs: [
      "Buying your home feels big, and it is. Here a Nevada-licensed real estate agent explains the process, shows you homes that fit what you are looking for and goes with you to visit them, prepare your offer and reach closing. You decide every step. Service in English and Spanish.",
      "We are not attorneys or lenders. We do not approve loans or promise rates, prices or timelines. We tell you clearly what we do and who to go to for the rest. We serve people in the order they arrive.",
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why buy your home with',
    headingAccent: 'us',
    intro: 'Your first home, or your next one, comes with many questions. We work through them with you, in English or Spanish and without pressure.',
    image: { src: featureImg, alt: "Front of the Data's & Multiservices office in Las Vegas" },
    items: [
      { icon: 'language', title: 'English and Spanish', body: 'Every term of the purchase, from the offer to closing, explained in English or Spanish.' },
      { icon: 'support', title: 'We walk with you step by step', body: 'From the first conversation to getting your keys, you have someone to ask.' },
      { icon: 'idcard', title: 'We tell you what to gather', body: 'We explain what lenders usually ask for so you arrive prepared.' },
      { icon: 'clock', title: 'No pressure', body: 'You decide when to see homes and when to make an offer. We do not rush you.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Stop by the office to talk. If you want to confirm the agent is in, call us first.' },
      { icon: 'pin', title: 'Homes in Las Vegas and nearby', body: 'The agent searches with you based on the area and what your family needs.' },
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
          { text: 'A conversation to understand what you want: area, type of home and your priorities' },
          { text: 'A general explanation of how buying a home works' },
          { text: 'A search for homes that fit what you want, and visits with you' },
          { text: 'Help preparing and submitting your offer, without promising it will be accepted' },
          { text: 'Support through closing, coordinating with your lender and the title or escrow company' },
          { text: 'If you do not have an ITIN or a Social Security number yet, we help you prepare your application', href: '/en/itin-ein/itin-application', description: 'ITIN Number application.' },
        ],
      },
      {
        id: 'proceso',
        nav: 'The process in general',
        title: 'The buying process, in general',
        intro: 'This is how it usually goes. Requirements and timelines depend on each lender and each case.',
        items: [
          { text: 'You talk to a lender to learn what loan you could apply for. The lender issues the pre-approval, not us' },
          { text: 'You search for and visit homes with the agent' },
          { text: 'You submit an offer on the home you like' },
          { text: 'The inspection and the appraisal are done by separate professionals' },
          { text: 'You sign and close at a title or escrow company' },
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
          { text: 'The income documents your lender asks for, such as pay stubs or your tax returns' },
          { text: 'A list of what you want: area, number of bedrooms and the budget you feel comfortable with' },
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
          { text: 'We do not do the home inspection or the appraisal: separate licensed professionals do them.' },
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
      { title: 'Tell us what you are looking for', body: 'Stop by the office or call us. We talk about the home you picture and what worries you. It is just a conversation.' },
      { title: 'Talk to your lender', body: 'We explain what a pre-approval is and what lenders usually ask for. Your lender issues it, not us.' },
      { title: 'Search and visit homes', body: 'The agent shows you homes that fit what you are looking for and goes with you to see them.' },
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
        title: 'Buying land',
        body: 'We help you find and buy your land.',
        href: '/en/real-estate/buy-land',
        image: { src: imgTerreno, alt: 'Hands holding an old letter over a wooden table, next to a stack of forms, an envelope, a child\'s backpack and a bowl of cereal' },
      },
      {
        title: 'Apply for your ITIN Number',
        body: 'If you need to file taxes and do not have an ITIN yet, we help you prepare your application (a separate service).',
        href: '/en/itin-ein/itin-application',
        image: { src: imgItin, alt: 'Hands filling out an application on a wooden table, next to a blue notebook, a phone, a wine-colored backpack and keys with a house-shaped keychain' },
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
        q: 'Can I buy a home with an ITIN?',
        a: 'Ask the agent. Some lenders work with buyers who have an ITIN, but the requirements, the rate and whether you are approved are each lender\'s decision. We do not approve loans or promise rates. If you do not have an ITIN yet, we help you prepare your application as a separate service.',
      },
      {
        q: 'Do I need a pre-approval before I look at homes?',
        a: 'It is common to talk to a lender first, because it shows you what price range you can consider. The lender issues the pre-approval, not us, and we do not promise you will get one.',
      },
      {
        q: 'How much do I need for a down payment?',
        a: 'It depends on the lender and the type of loan. We do not give figures or promise amounts. The agent explains in general how it works and suggests what to ask your lender.',
      },
      {
        q: 'Who reviews the contract and the purchase paperwork?',
        a: 'We are not attorneys and do not review contracts, titles or deeds. For that, go to an attorney or a title or escrow company. For taxes on the purchase, talk to a CPA.',
      },
      {
        q: 'Do I need an appointment?',
        a: 'No. We serve people in the order they arrive. If you want to confirm the real estate agent is available, call us before you come.',
      },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
