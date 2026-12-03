import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS, REAL_ESTATE } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-bienes-raices.webp';
import featureImg from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import faqImg from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import imgCasa from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';
import imgTerreno from '../../assets/images/itin-ein/datamultiservices-itin-ein-renovar-itin-las-vegas.webp';
import imgItin from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';

const es: ServicePageContent = {
  title: 'Bienes Raíces en Español | Las Vegas',
  description: 'Bienes raíces en español en Las Vegas: una agente con licencia de Nevada te acompaña en tu compra. No somos abogados ni prestamistas.',
  breadcrumbLabel: 'Bienes Raíces en Español en Las Vegas',
  service: { name: 'Bienes raíces', serviceType: 'Real estate buyer assistance', provider: false },
  hero: {
    eyebrow: 'Real Estate',
    heading: 'Bienes Raíces en Español',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Familia de espaldas, abrazada, frente a una casa de estuco con techo de tejas y jardín de grava y agave al atardecer' },
    notice: `Servicio de bienes raíces ofrecido por una agente con licencia de Nevada que trabaja bajo ${REAL_ESTATE.brokerage}, licencia ${REAL_ESTATE.license}.`,
    paragraphs: [
      'Comprar es una de las decisiones más grandes que tomas. Aquí te acompañamos en español: una agente de bienes raíces con licencia de Nevada te explica cómo funciona el proceso, te muestra opciones y está contigo en cada paso, a tu ritmo.',
      'Trabajamos sobre todo con personas que quieren comprar una casa o un terreno. No somos abogados ni prestamistas, y no prometemos precios, tasas ni plazos. Te decimos desde el inicio qué hacemos y a quién acudir para lo demás.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué hacer tu compra con',
    headingAccent: 'nuestra agente',
    intro: 'Una compra trae muchas dudas y mucho papeleo. Las resolvemos contigo, en español y sin presión.',
    image: { src: featureImg, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada paso y cada término de la compra en español, sin tecnicismos.' },
      { icon: 'support', title: 'Te acompañamos paso a paso', body: 'Desde la primera plática hasta el cierre, tienes a quién preguntarle. Tú decides cada paso.' },
      { icon: 'idcard', title: 'Te decimos qué reunir', body: 'Te contamos qué documentos suelen pedir los prestamistas para que llegues preparado.' },
      { icon: 'clock', title: 'Sin presión', body: 'Comprar es tu decisión y tu tiempo. No te presionamos para ofertar ni para decidir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina a conversar. Si quieres confirmar que la agente está, llámanos antes de venir.' },
      { icon: 'pin', title: 'Atención local', body: 'Trabajamos con compradores de Las Vegas y sus alrededores.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que necesitas',
    headingAccent: 'saber antes de venir',
    groups: [
      {
        id: 'servicios',
        nav: 'Servicios de Real Estate',
        title: 'Servicios de Real Estate',
        intro: 'Elige lo que quieres comprar.',
        items: [
          { text: 'Compra de casa', href: '/bienes-raices/comprar-casa', description: 'Te acompañamos en todo el proceso para comprar tu casa' },
          { text: 'Compra de terreno', href: '/bienes-raices/comprar-terreno', description: 'Te ayudamos a encontrar y comprar tu terreno' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu primera visita',
        intro: 'No necesitas todo para empezar a conversar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'Tu Social Security Number o tu ITIN Number, si ya los tienes' },
          { text: 'Una idea de lo que buscas: zona, tipo de propiedad y el presupuesto con el que te sientes cómodo' },
          { text: 'Tus preguntas anotadas, para no olvidar ninguna' },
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
          { text: 'No revisamos contratos, títulos ni escrituras, ni damos asesoría fiscal: eso lo hace un abogado, una title o escrow company o un CPA.' },
          { text: 'No somos prestamistas ni aprobamos préstamos: lo decide tu prestamista.' },
          { text: 'No prometemos precios, tasas, plazos ni que te acepten una oferta.' },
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
      { title: 'Cuéntanos qué buscas', body: 'Llega a la oficina o llámanos. Platicamos de qué quieres comprar y qué te preocupa. Es una plática, sin compromiso.' },
      { title: 'Conoces el proceso', body: 'Te explicamos cómo funciona una compra en general y a qué profesionales acudir para cada parte.' },
      { title: 'Das el siguiente paso a tu ritmo', body: 'Decides si sigues. Si sí, la agente te acompaña a buscar, visitar y ofertar.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Lo que más nos piden',
    heading: 'Lo que te ayudamos',
    headingAccent: 'a comprar',
    cards: [
      {
        title: 'Compra de casa',
        body: 'Te acompañamos en todo el proceso para comprar tu casa.',
        href: '/bienes-raices/comprar-casa',
        image: { src: imgCasa, alt: 'Manos llenando una solicitud sobre una mesa de madera, junto a una libreta azul, un celular, una mochila vino y llaves con llavero en forma de casa' },
      },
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
        image: { src: imgItin, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' },
      },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: 'Pila de documentos con un clip y una pluma sobre un escritorio negro, junto a una caja de archivo vino' },
    items: [
      {
        q: '¿Qué servicios de bienes raíces ofrecen?',
        a: 'Te acompañamos sobre todo en la compra de una casa o de un terreno: te explicamos el proceso, te mostramos opciones y te acompañamos a visitarlas y a preparar tu oferta. Una agente con licencia de Nevada, que trabaja bajo un brokerage, lo hace.',
      },
      {
        q: '¿Son abogados o prestamistas?',
        a: 'No. No somos abogados ni damos asesoría legal, y tampoco somos prestamistas. Para revisar contratos, títulos o escrituras, acude a un abogado o a una title o escrow company. Para el préstamo, habla con un prestamista.',
      },
      {
        q: '¿Pueden decirme si me aprueban un préstamo o qué tasa tendré?',
        a: 'No. Eso lo decide tu prestamista. No aprobamos préstamos ni prometemos tasas. Sí te explicamos en general qué suelen pedir y a quién acudir.',
      },
      {
        q: '¿Con quién hablo de los impuestos de mi compra?',
        a: 'Con un CPA. No damos asesoría fiscal sobre la compra. Para tus impuestos personales sí te ayudamos a preparar tu declaración, aparte del servicio de bienes raíces.',
      },
      {
        q: '¿Necesito cita?',
        a: 'No. Te atendemos por orden de llegada. Si quieres confirmar que la agente de Real Estate está disponible, llámanos antes de venir.',
      },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Real Estate in Las Vegas | English and Spanish',
  description: 'Real estate in Las Vegas, in English and Spanish: a Nevada-licensed agent guides you through buying. We are not attorneys or lenders.',
  breadcrumbLabel: 'Real Estate Help in Las Vegas',
  service: { name: 'Real estate', serviceType: 'Real estate buyer assistance', provider: false },
  hero: {
    eyebrow: 'Real Estate',
    heading: 'Real Estate Help',
    headingAccent: 'in Las Vegas',
    image: { src: heroImg, alt: 'A family seen from behind, arms around each other, facing a stucco house with a tile roof and a gravel yard with agave plants at sunset' },
    notice: `Real estate services provided by a Nevada-licensed agent who works under ${REAL_ESTATE.brokerage}, license ${REAL_ESTATE.license}.`,
    paragraphs: [
      "Buying is one of the biggest decisions you will make. Here we walk with you: a Nevada-licensed real estate agent explains how the process works, shows you options and stays with you at every step, at your pace. Service in English and Spanish.",
      "We work mostly with people who want to buy a home or land. We are not attorneys or lenders, and we do not promise prices, rates or timelines. We tell you from the start what we do and who to go to for the rest.",
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why buy with',
    headingAccent: 'our agent',
    intro: 'A purchase comes with many questions and a lot of paperwork. We work through them with you, in English or Spanish and without pressure.',
    image: { src: featureImg, alt: "Front of the Data's & Multiservices office in Las Vegas" },
    items: [
      { icon: 'language', title: 'English and Spanish', body: 'We explain every step and every term of the purchase in plain language, in English or Spanish.' },
      { icon: 'support', title: 'We walk with you step by step', body: 'From the first conversation to closing, you have someone to ask. You decide every step.' },
      { icon: 'idcard', title: 'We tell you what to gather', body: 'We explain which documents lenders usually ask for so you arrive prepared.' },
      { icon: 'clock', title: 'No pressure', body: 'Buying is your decision and your timeline. We do not push you to make an offer or to decide.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Stop by the office to talk. If you want to confirm the agent is in, call us before you come.' },
      { icon: 'pin', title: 'Local service', body: 'We work with buyers in Las Vegas and the surrounding area.' },
    ],
  },
  includes: {
    eyebrow: 'Before you come',
    heading: 'Everything you need',
    headingAccent: 'to know before you come',
    groups: [
      {
        id: 'servicios',
        nav: 'Real estate services',
        title: 'Real estate services',
        intro: 'Choose what you want to buy.',
        items: [
          { text: 'Buying a home', href: '/en/real-estate/buy-a-home', description: 'We guide you through every step of buying your home' },
          { text: 'Buying land', href: '/en/real-estate/buy-land', description: 'We help you find and buy your land' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your first visit',
        intro: 'You do not need everything to start talking. If something is missing, call us before you come.',
        items: [
          { text: 'A valid photo ID' },
          { text: 'Your Social Security Number or ITIN Number, if you already have one' },
          { text: 'An idea of what you want: area, type of property and the budget you feel comfortable with' },
          { text: 'Your questions written down, so you do not forget any' },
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
          { text: 'We do not review contracts, titles or deeds, or give tax advice: an attorney, a title or escrow company or a CPA does that.' },
          { text: 'We are not lenders and do not approve loans: your lender decides.' },
          { text: 'We do not promise prices, rates, timelines or that an offer will be accepted.' },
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
      { title: 'Tell us what you are looking for', body: 'Stop by the office or call us. We talk about what you want to buy and what worries you. It is just a conversation, with no commitment.' },
      { title: 'Learn the process', body: 'We explain how a purchase works in general and which professionals to go to for each part.' },
      { title: 'Take the next step at your pace', body: 'You decide whether to continue. If you do, the agent walks with you as you search, visit and make an offer.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Most requested',
    heading: 'What we help',
    headingAccent: 'you buy',
    cards: [
      {
        title: 'Buying a home',
        body: 'We guide you through every step of buying your home.',
        href: '/en/real-estate/buy-a-home',
        image: { src: imgCasa, alt: 'Hands filling out an application on a wooden table, next to a blue notebook, a phone, a wine-colored backpack and keys with a house-shaped keychain' },
      },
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
        image: { src: imgItin, alt: 'Tax forms, a calculator and a wine-colored folder on a wooden desk' },
      },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: 'A stack of clipped documents and a pen on a black desk, next to a wine-colored file box' },
    items: [
      {
        q: 'What real estate services do you offer?',
        a: 'We mostly help with buying a home or land: we explain the process, show you options and go with you to visit them and prepare your offer. A Nevada-licensed agent, who works under a brokerage, provides the service.',
      },
      {
        q: 'Are you attorneys or lenders?',
        a: 'No. We are not attorneys and do not give legal advice, and we are not lenders. To review contracts, titles or deeds, go to an attorney or a title or escrow company. For the loan, talk to a lender.',
      },
      {
        q: 'Can you tell me if I will be approved for a loan or what rate I will get?',
        a: 'No. Your lender decides that. We do not approve loans or promise rates. We can explain in general what lenders usually ask for and who to go to.',
      },
      {
        q: 'Who do I talk to about taxes on my purchase?',
        a: 'A CPA. We do not give tax advice on the purchase. We do help you prepare your personal tax return, separately from the real estate service.',
      },
      {
        q: 'Do I need an appointment?',
        a: 'No. We serve people in the order they arrive. If you want to confirm the real estate agent is available, call us before you come.',
      },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
