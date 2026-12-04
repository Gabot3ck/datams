# Copy de Real Estate (2026-12-03)

Borrador para revisión. Categoría con 3 páginas, ES y EN. Cada bloque TypeScript de abajo va completo en `src/data/bienes-raices/<archivo>.ts` (el pilar en `index.ts`). Antes de implementar: `REAL_ESTATE` ya existe o se agrega en `src/config/site.ts` (`{ brokerage: '[PLACEHOLDER: nombre del brokerage]', license: '[PLACEHOLDER: número de licencia]' }`).

| Página | ES | EN | Archivo | Layout |
|---|---|---|---|---|
| Pilar | `/bienes-raices/` | `/en/real-estate/` | `index.ts` | `pillar` |
| Comprar casa | `/bienes-raices/comprar-casa` | `/en/real-estate/buy-a-home` | `comprar-casa.ts` | `child` |
| Comprar terreno | `/bienes-raices/comprar-terreno` | `/en/real-estate/buy-land` | `comprar-terreno.ts` | `child` |

Al implementar: poner `enBuilt: true` en las 3 entradas de `src/config/routes.ts` (las tarjetas EN enlazan entre ellas y el test comprueba que los `/en/` existan).

## 1. Estrategia

**Intención:** comercial/transaccional local. Una persona hispana quiere comprar una casa o un terreno en Las Vegas y busca a alguien que le explique el proceso en español. Es una compra grande y llena de miedos (préstamo, ITIN, papeles), así que el copy acompaña y aclara, no vende ni promete.

**Reparto de keywords (una búsqueda = una página):**

| Página | Keyword principal (inferida, sin volumen) | Secundarias (inferidas, sin volumen) |
|---|---|---|
| Pilar | `bienes raíces en español Las Vegas` | `agente de bienes raíces en español`, `real estate Las Vegas en español`, EN: `Spanish-speaking real estate agent Las Vegas`, `bilingual real estate Las Vegas` |
| Casa | `comprar casa en Las Vegas` | `comprar casa con ITIN`, `cómo comprar una casa en Las Vegas`, `comprar casa por primera vez Las Vegas`, EN: `buy a home Las Vegas Spanish-speaking agent`, `buying a house with an ITIN` |
| Terreno | `comprar terreno en Nevada` | `comprar terreno Las Vegas`, `comprar lote en Nevada`, `terrenos en venta Nevada`, EN: `buy land in Nevada`, `buying land Las Vegas` |

Ninguna tiene datos de Keyword Planner: son inferencias. "Agente de bienes raíces" es válido; nunca "Realtor".

**Canibalización:** el pilar no usa "comprar casa" ni "comprar terreno" en title, H1 ni meta (esas frases son de las hijas) y sirve como puerta que reparte. En la hija de casa no se usa "terreno" salvo el enlace a su hermana, y en la de terreno casi no aparece "casa". "Comprar casa con ITIN" se trabaja en la FAQ de la hija de casa y se enlaza a `/itin-ein/solicitar-itin`.

**Legal (DECISIONES §3.15):**
- Cada página (ES y EN) lleva en `hero.notice` el aviso del brokerage con placeholder (NAC 645.610 y 645.613: nombre del brokerage con prominencia).
- Nunca "Realtor" ni "Real State". Sin promesas de préstamo, tasa, precio, "mejor oferta" ni plazo.
- Se evitan verbos de gestión que sugieran asesoría legal o negociación como servicio profesional ("negociamos" rompe los tests): se dice "te ayudamos a preparar y presentar tu oferta" y "te acompañamos".
- Línea de Equal Housing Opportunity al final de cada página, en el último grupo de `includes` (sin logo, ver R5).
- No se mezcla Notary Public. La asesora solo hace Real Estate.
- Solo compra: no se menciona la venta (pregunta 27).
- ITIN sin promesa: pregunta a la asesora, cada prestamista decide, nosotros no aprobamos préstamos.

**Fórmula del aviso del brokerage (propuesta):**

- ES: `` `Servicio de bienes raíces ofrecido por nuestra agente con licencia de Nevada, quien trabaja bajo ${REAL_ESTATE.brokerage}, licencia ${REAL_ESTATE.license}.` ``
- EN: `` `Real estate services provided by our Nevada-licensed agent, who works under ${REAL_ESTATE.brokerage}, license ${REAL_ESTATE.license}.` ``

Deja claro que la asesora trabaja bajo ese brokerage y no por su cuenta ni bajo el nombre de Data's & Multiservices. Ver R1 y R2.

## 2. Metadatos

Largos contados con node (title ≤60, meta ≤160). Se verifican de nuevo en la sección "Verificación de largos" al final.

| | ES | EN |
|---|---|---|
| **Pilar** Title | `Bienes Raíces en Español | Las Vegas` | `Real Estate in Las Vegas | English and Spanish` |
| Pilar Meta | `Bienes raíces en español en Las Vegas: una agente con licencia de Nevada te acompaña en tu compra. No somos abogados ni prestamistas.` | `Real estate in Las Vegas, in English and Spanish: a Nevada-licensed agent guides you through buying. We are not attorneys or lenders.` |
| Pilar H1 | **Bienes Raíces en Español** + *en Las Vegas* | **Real Estate Help** + *in Las Vegas* |
| **Casa** Title | `Comprar Casa en Las Vegas | En Español` | `Buy a Home in Las Vegas | Bilingual Agent` |
| Casa Meta | `Te acompañamos a comprar tu casa en Las Vegas, paso a paso y en español. No somos abogados ni prestamistas. No prometemos tasas ni precios.` | `We guide you through buying a home in Las Vegas, step by step, in English or Spanish. We are not attorneys or lenders. No promised rates or prices.` |
| Casa H1 | **Comprar Casa** + *en Las Vegas* | **Buy a Home** + *in Las Vegas* |
| **Terreno** Title | `Comprar Terreno en Nevada | Las Vegas` | `Buy Land in Nevada | Las Vegas Agent` |
| Terreno Meta | `Te ayudamos a encontrar y comprar tu terreno en Nevada, en español. No somos abogados ni prestamistas. No prometemos precios ni plazos.` | `We help you find and buy land in Nevada, in English or Spanish. We are not attorneys or lenders. We do not promise prices or timelines.` |
| Terreno H1 | **Comprar Terreno** + *en Nevada* | **Buy Land** + *in Nevada* |

## 3. Imágenes (todas existen en `src/assets/images`)

Solo hay UNA imagen propia de Real Estate (la del menú). No hay foto de terreno: las hijas reutilizan imágenes genéricas. Ver R6.

| Archivo | Qué se ve (para el alt) |
|---|---|
| `megamenu/datamultiservices-bienes-raices.webp` | Familia de espaldas (padre, madre con una niña en brazos y un niño) abrazada frente a una casa de estuco con techo de tejas y jardín de grava y agave, al atardecer |
| `megamenu/datamultiservices-itin-ein.webp` | Mano llenando un formulario sobre una mesa de madera, con una libreta azul, un celular, una mochila vino y unas llaves con llavero en forma de casa |
| `itin-ein/datamultiservices-itin-ein-renovar-itin-las-vegas.webp` | Manos sosteniendo una carta antigua sobre una mesa, con una pila de formularios, un sobre y una mochila infantil |
| `megamenu/datamultiservices-taxes-personales.webp` | Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera |
| `office/datamultiservices-fachada-las-vegas.webp` | Fachada de la oficina en Las Vegas |
| `faq/datamultiservices-preguntas-frecuentes-las-vegas.webp` | Foto de la sección de preguntas (igual que las demás páginas) |

| Página | Hero | Features | FAQ | Tarjetas |
|---|---|---|---|---|
| Pilar | bienes-raices | fachada | faq | casa: itin-ein · terreno: renovar-itin · ITIN: taxes-personales |
| Casa | bienes-raices | fachada | faq | terreno: renovar-itin · ITIN: itin-ein · taxes: taxes-personales |
| Terreno | itin-ein (papeles y llaves) | fachada | faq | casa: bienes-raices · ITIN: renovar-itin · taxes: taxes-personales |

El hero de cada página es distinto de sus tarjetas. No se usa `banners/` ni `team/`, ni `asesora-oficina` (la asesora de Real Estate es otra persona: poner a la de impuestos sugeriría que es la misma).

## 4. Contenido

### 4.1 Pilar: `src/data/bienes-raices/index.ts`

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS, REAL_ESTATE } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-bienes-raices.webp';
import featureImg from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgCasa from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';
import imgTerreno from '../../assets/images/itin-ein/datamultiservices-itin-ein-renovar-itin-las-vegas.webp';
import imgItin from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';

const es: ServicePageContent = {
  title: 'Bienes Raíces en Español | Las Vegas',
  description: 'Bienes raíces en español en Las Vegas: una agente con licencia de Nevada te acompaña en tu compra. No somos abogados ni prestamistas.',
  breadcrumbLabel: 'Bienes Raíces en Español en Las Vegas',
  service: { name: 'Bienes raíces', serviceType: 'Real estate buyer assistance' },
  hero: {
    eyebrow: 'Real Estate',
    heading: 'Bienes Raíces en Español',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Familia de espaldas, abrazada, frente a una casa de estuco con techo de tejas y jardín de grava y agave al atardecer' },
    notice: `Servicio de bienes raíces ofrecido por nuestra agente con licencia de Nevada, quien trabaja bajo ${REAL_ESTATE.brokerage}, licencia ${REAL_ESTATE.license}.`,
    paragraphs: [
      'Comprar es una de las decisiones más grandes que tomas. Aquí te acompañamos en español: una agente de bienes raíces con licencia de Nevada te explica cómo funciona el proceso, te muestra opciones y está contigo en cada paso, a tu ritmo.',
      'Trabajamos sobre todo con personas que quieren comprar una casa o un terreno. No somos abogados ni prestamistas, y no prometemos precios, tasas ni plazos. Te decimos desde el inicio qué hacemos y a quién acudir para lo demás.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué comprar con',
    headingAccent: 'nosotros',
    intro: 'Una compra trae muchas dudas y mucho papeleo. Las resolvemos contigo, en español y sin presión.',
    image: { src: featureImg, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos cada paso y cada término de la compra en español, sin tecnicismos.' },
      { icon: 'support', title: 'Te acompañamos paso a paso', body: 'Desde la primera plática hasta el cierre, tienes a quién preguntarle. Tú decides cada paso.' },
      { icon: 'idcard', title: 'Te decimos qué reunir', body: 'Te contamos qué documentos suelen pedir los prestamistas para que llegues preparado.' },
      { icon: 'clock', title: 'Sin presión', body: 'Comprar es tu decisión y tu tiempo. No te presionamos para ofertar ni para decidir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina a conversar. Si quieres confirmar que la asesora está, llámanos antes de venir.' },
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
      { title: 'Das el siguiente paso a tu ritmo', body: 'Decides si sigues. Si sí, la asesora te acompaña a buscar, visitar y ofertar.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Lo que más nos piden',
    heading: 'Lo que puedes',
    headingAccent: 'comprar con nosotros',
    cards: [
      {
        title: 'Compra de casa',
        body: 'Te acompañamos en todo el proceso para comprar tu casa.',
        href: '/bienes-raices/comprar-casa',
        image: { src: imgCasa, alt: 'Mano llenando un formulario sobre una mesa de madera, junto a un celular, una mochila vino y unas llaves con llavero en forma de casa' },
      },
      {
        title: 'Compra de terreno',
        body: 'Te ayudamos a encontrar y comprar tu terreno.',
        href: '/bienes-raices/comprar-terreno',
        image: { src: imgTerreno, alt: 'Manos sosteniendo una carta sobre una mesa de madera, junto a una pila de formularios y un sobre' },
      },
      {
        title: 'Solicitar tu ITIN Number',
        body: 'Si aún no tienes ITIN ni Social Security, te ayudamos a preparar tu solicitud.',
        href: '/itin-ein/solicitar-itin',
        image: { src: imgItin, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' },
      },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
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
        a: 'No. Te atendemos por orden de llegada. Si quieres confirmar que la asesora de Real Estate está disponible, llámanos antes de venir.',
      },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Real Estate in Las Vegas | English and Spanish',
  description: 'Real estate in Las Vegas, in English and Spanish: a Nevada-licensed agent guides you through buying. We are not attorneys or lenders.',
  breadcrumbLabel: 'Real Estate Help in Las Vegas',
  service: { name: 'Real estate', serviceType: 'Real estate buyer assistance' },
  hero: {
    eyebrow: 'Real Estate',
    heading: 'Real Estate Help',
    headingAccent: 'in Las Vegas',
    image: { src: heroImg, alt: 'A family seen from behind, arms around each other, facing a stucco house with a tile roof and a gravel yard with agave plants at sunset' },
    notice: `Real estate services provided by our Nevada-licensed agent, who works under ${REAL_ESTATE.brokerage}, license ${REAL_ESTATE.license}.`,
    paragraphs: [
      "Buying is one of the biggest decisions you will make. Here we walk with you in English or Spanish: a Nevada-licensed real estate agent explains how the process works, shows you options and stays with you at every step, at your pace. Service in English and Spanish.",
      "We work mostly with people who want to buy a home or land. We are not attorneys or lenders, and we do not promise prices, rates or timelines. We tell you from the start what we do and who to go to for the rest.",
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why buy with',
    headingAccent: 'us',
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
    heading: 'What you can',
    headingAccent: 'buy with us',
    cards: [
      {
        title: 'Buying a home',
        body: 'We guide you through every step of buying your home.',
        href: '/en/real-estate/buy-a-home',
        image: { src: imgCasa, alt: 'A hand filling out a form on a wooden table, next to a phone, a wine-colored backpack and keys with a house-shaped keychain' },
      },
      {
        title: 'Buying land',
        body: 'We help you find and buy your land.',
        href: '/en/real-estate/buy-land',
        image: { src: imgTerreno, alt: 'Hands holding a letter over a wooden table, next to a stack of forms and an envelope' },
      },
      {
        title: 'Apply for your ITIN Number',
        body: 'If you do not have an ITIN or a Social Security number yet, we help you prepare your application.',
        href: '/en/itin-ein/itin-application',
        image: { src: imgItin, alt: 'Tax forms, a calculator and a wine-colored folder on a wooden desk' },
      },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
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
```

### 4.2 Hija: `src/data/bienes-raices/comprar-casa.ts`

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS, REAL_ESTATE } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-bienes-raices.webp';
import featureImg from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgTerreno from '../../assets/images/itin-ein/datamultiservices-itin-ein-renovar-itin-las-vegas.webp';
import imgItin from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';
import imgTaxes from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';

const es: ServicePageContent = {
  title: 'Comprar Casa en Las Vegas | En Español',
  description: 'Te acompañamos a comprar tu casa en Las Vegas, paso a paso y en español. No somos abogados ni prestamistas. No prometemos tasas ni precios.',
  breadcrumbLabel: 'Comprar Casa en Las Vegas',
  service: { name: 'Compra de casa', serviceType: 'Home buyer assistance' },
  hero: {
    eyebrow: 'Bienes raíces',
    heading: 'Comprar Casa',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Familia de espaldas, abrazada, frente a una casa de estuco con techo de tejas y jardín de grava y agave al atardecer' },
    notice: `Servicio de bienes raíces ofrecido por nuestra agente con licencia de Nevada, quien trabaja bajo ${REAL_ESTATE.brokerage}, licencia ${REAL_ESTATE.license}.`,
    paragraphs: [
      'Comprar tu casa se siente grande, y lo es. Aquí una agente de bienes raíces con licencia de Nevada te explica el proceso en español, te muestra casas que se ajusten a lo que buscas y te acompaña a visitarlas, preparar tu oferta y llegar al cierre. Tú decides cada paso.',
      'No somos abogados ni prestamistas. No aprobamos préstamos ni prometemos tasas, precios ni plazos. Te decimos con claridad qué hacemos y a quién acudir para lo demás. Atención por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué comprar tu casa con',
    headingAccent: 'nosotros',
    intro: 'Tu primera casa, o la siguiente, trae muchas preguntas. Las resolvemos contigo, en español y sin presión.',
    image: { src: featureImg, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Cada término de la compra, desde la oferta hasta el cierre, te lo explicamos en español.' },
      { icon: 'support', title: 'Te acompañamos paso a paso', body: 'Desde la primera plática hasta la entrega de llaves, tienes a quién preguntarle.' },
      { icon: 'idcard', title: 'Te decimos qué reunir', body: 'Te contamos qué suelen pedir los prestamistas para que llegues preparado.' },
      { icon: 'clock', title: 'Sin presión', body: 'Tú decides cuándo ver casas y cuándo ofertar. No te apuramos.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a conversar a la oficina. Si quieres confirmar que la asesora está, llámanos antes.' },
      { icon: 'pin', title: 'Casas de Las Vegas y alrededores', body: 'Buscamos contigo según la zona y lo que necesita tu familia.' },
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
          { text: 'Si aún no tienes ITIN ni Social Security, te ayudamos a preparar tu solicitud', href: '/itin-ein/solicitar-itin', description: 'Solicitud de ITIN Number.' },
        ],
      },
      {
        id: 'proceso',
        nav: 'El proceso en general',
        title: 'El proceso de compra, en general',
        intro: 'Así suele ser. Los requisitos y los plazos los define cada prestamista y cada caso.',
        items: [
          { text: 'Hablas con un prestamista para saber qué préstamo podrías pedir. La preaprobación la emite él, no nosotros' },
          { text: 'Buscas y visitas casas con la asesora' },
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
      { title: 'Busca y visita casas', body: 'La asesora te muestra casas que se ajusten a lo que buscas y te acompaña a verlas.' },
      { title: 'Presenta tu oferta y llega al cierre', body: 'Te ayudamos a preparar tu oferta y te acompañamos hasta el cierre. Tú decides en cada paso.' },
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
        image: { src: imgTerreno, alt: 'Manos sosteniendo una carta sobre una mesa de madera, junto a una pila de formularios y un sobre' },
      },
      {
        title: 'Solicitar tu ITIN Number',
        body: 'Si aún no tienes ITIN ni Social Security, te ayudamos a preparar tu solicitud.',
        href: '/itin-ein/solicitar-itin',
        image: { src: imgItin, alt: 'Mano llenando un formulario sobre una mesa de madera, junto a un celular, una mochila vino y unas llaves con llavero en forma de casa' },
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
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      {
        q: '¿Puedo comprar casa con ITIN?',
        a: 'Pregúntale a la asesora. Algunos prestamistas trabajan con compradores que tienen ITIN, pero los requisitos, la tasa y si te aprueban los decide cada prestamista. Nosotros no aprobamos préstamos ni prometemos tasas. Si aún no tienes ITIN, te ayudamos a preparar tu solicitud en la página de ITIN.',
      },
      {
        q: '¿Necesito una preaprobación antes de ver casas?',
        a: 'Lo más común es hablar antes con un prestamista, porque así sabes qué rango de precio puedes considerar. La preaprobación la emite el prestamista, no nosotros, y no prometemos que te la den.',
      },
      {
        q: '¿Cuánto necesito de enganche?',
        a: 'Depende del prestamista y del tipo de préstamo. No damos cifras ni prometemos montos. La asesora te explica en general cómo funciona y te sugiere qué preguntarle a tu prestamista.',
      },
      {
        q: '¿Quién revisa el contrato y los papeles de la compra?',
        a: 'No somos abogados y no revisamos contratos, títulos ni escrituras. Para eso acude a un abogado o a una title o escrow company. Para los impuestos de la compra, habla con un CPA.',
      },
      {
        q: '¿Necesito cita?',
        a: 'No. Te atendemos por orden de llegada. Si quieres confirmar que la asesora de Real Estate está disponible, llámanos antes de venir.',
      },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Buy a Home in Las Vegas | Bilingual Agent',
  description: 'We guide you through buying a home in Las Vegas, step by step, in English or Spanish. We are not attorneys or lenders. No promised rates or prices.',
  breadcrumbLabel: 'Buy a Home in Las Vegas',
  service: { name: 'Buying a home', serviceType: 'Home buyer assistance' },
  hero: {
    eyebrow: 'Real estate',
    heading: 'Buy a Home',
    headingAccent: 'in Las Vegas',
    image: { src: heroImg, alt: 'A family seen from behind, arms around each other, facing a stucco house with a tile roof and a gravel yard with agave plants at sunset' },
    notice: `Real estate services provided by our Nevada-licensed agent, who works under ${REAL_ESTATE.brokerage}, license ${REAL_ESTATE.license}.`,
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
      { icon: 'pin', title: 'Homes in Las Vegas and nearby', body: 'We search with you based on the area and what your family needs.' },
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
      { title: 'Make your offer and reach closing', body: 'We help you prepare your offer and stay with you through closing. You decide at every step.' },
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
        image: { src: imgTerreno, alt: 'Hands holding a letter over a wooden table, next to a stack of forms and an envelope' },
      },
      {
        title: 'Apply for your ITIN Number',
        body: 'If you do not have an ITIN or a Social Security number yet, we help you prepare your application.',
        href: '/en/itin-ein/itin-application',
        image: { src: imgItin, alt: 'A hand filling out a form on a wooden table, next to a phone, a wine-colored backpack and keys with a house-shaped keychain' },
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
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      {
        q: 'Can I buy a home with an ITIN?',
        a: 'Ask the agent. Some lenders work with buyers who have an ITIN, but the requirements, the rate and whether you are approved are each lender\'s decision. We do not approve loans or promise rates. If you do not have an ITIN yet, we help you prepare your application on our ITIN page.',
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
```

### 4.3 Hija: `src/data/bienes-raices/comprar-terreno.ts`

```ts
import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS, REAL_ESTATE } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';
import featureImg from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgCasa from '../../assets/images/megamenu/datamultiservices-bienes-raices.webp';
import imgItin from '../../assets/images/itin-ein/datamultiservices-itin-ein-renovar-itin-las-vegas.webp';
import imgTaxes from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';

const es: ServicePageContent = {
  title: 'Comprar Terreno en Nevada | Las Vegas',
  description: 'Te ayudamos a encontrar y comprar tu terreno en Nevada, en español. No somos abogados ni prestamistas. No prometemos precios ni plazos.',
  breadcrumbLabel: 'Comprar Terreno en Nevada',
  service: { name: 'Compra de terreno', serviceType: 'Land buyer assistance' },
  hero: {
    eyebrow: 'Bienes raíces',
    heading: 'Comprar Terreno',
    headingAccent: 'en Nevada',
    image: { src: heroImg, alt: 'Mano llenando un formulario sobre una mesa de madera, junto a una libreta azul, un celular, una mochila vino y unas llaves con llavero en forma de casa' },
    notice: `Servicio de bienes raíces ofrecido por nuestra agente con licencia de Nevada, quien trabaja bajo ${REAL_ESTATE.brokerage}, licencia ${REAL_ESTATE.license}.`,
    paragraphs: [
      'Un terreno trae preguntas distintas a las de una vivienda ya construida: para qué lo quieres, qué se puede hacer en él y qué servicios tiene cerca. Aquí una agente de bienes raíces con licencia de Nevada te explica el proceso en español, te ayuda a buscar y te acompaña a visitar y a preparar tu oferta.',
      'No somos abogados ni prestamistas. No confirmamos qué se puede construir ni prometemos precios ni plazos. Te decimos con claridad qué hacemos y a quién acudir para lo demás. Atención por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué comprar tu terreno con',
    headingAccent: 'nosotros',
    intro: 'Un terreno tiene sus propios detalles. Los revisamos contigo, en español y sin presión.',
    image: { src: featureImg, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Explicamos en español cada término: lote, parcela, linderos, acceso a servicios y más.' },
      { icon: 'support', title: 'Te acompañamos paso a paso', body: 'De la búsqueda a la visita y a la oferta, tienes a quién preguntarle.' },
      { icon: 'idcard', title: 'Te decimos qué preguntar', body: 'Te damos una lista de cosas por revisar antes de ofertar, y a quién consultar cada una.' },
      { icon: 'clock', title: 'Sin presión', body: 'Tú decides cuándo visitar y cuándo ofertar. No te apuramos.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a conversar a la oficina. Si quieres confirmar que la asesora está, llámanos antes.' },
      { icon: 'pin', title: 'Terrenos en Nevada', body: 'Buscamos contigo según la zona, el tamaño y el uso que le quieres dar.' },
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
          { text: 'Restricciones y cuotas del área, como las de una asociación de vecinos' },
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
      { title: 'Busca y visita terrenos', body: 'La asesora te muestra terrenos que se ajusten a lo que buscas y te acompaña a verlos.' },
      { title: 'Presenta tu oferta y llega al cierre', body: 'Te ayudamos a preparar tu oferta y te acompañamos hasta el cierre. Tú decides en cada paso.' },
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
        body: 'Si aún no tienes ITIN ni Social Security, te ayudamos a preparar tu solicitud.',
        href: '/itin-ein/solicitar-itin',
        image: { src: imgItin, alt: 'Manos sosteniendo una carta sobre una mesa de madera, junto a una pila de formularios y un sobre' },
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
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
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
        a: 'En un terreno pesan más el uso permitido, el acceso a agua, luz y drenaje, y los linderos. La asesora te explica en general qué revisar y a quién consultar cada punto.',
      },
      {
        q: '¿Quién revisa el título y los linderos?',
        a: 'No somos abogados y no revisamos títulos ni escrituras. Para eso acude a un abogado o a una title o escrow company. Los linderos y las medidas los confirma un topógrafo con licencia.',
      },
      {
        q: '¿Necesito cita?',
        a: 'No. Te atendemos por orden de llegada. Si quieres confirmar que la asesora de Real Estate está disponible, llámanos antes de venir.',
      },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Buy Land in Nevada | Las Vegas Agent',
  description: 'We help you find and buy land in Nevada, in English or Spanish. We are not attorneys or lenders. We do not promise prices or timelines.',
  breadcrumbLabel: 'Buy Land in Nevada',
  service: { name: 'Buying land', serviceType: 'Land buyer assistance' },
  hero: {
    eyebrow: 'Real estate',
    heading: 'Buy Land',
    headingAccent: 'in Nevada',
    image: { src: heroImg, alt: 'A hand filling out a form on a wooden table, next to a blue notebook, a phone, a wine-colored backpack and keys with a house-shaped keychain' },
    notice: `Real estate services provided by our Nevada-licensed agent, who works under ${REAL_ESTATE.brokerage}, license ${REAL_ESTATE.license}.`,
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
      { icon: 'pin', title: 'Land in Nevada', body: 'We search with you based on the area, the size and what you want to use it for.' },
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
          { text: 'Area restrictions and fees, such as those of a homeowners association' },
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
      { title: 'Make your offer and reach closing', body: 'We help you prepare your offer and stay with you through closing. You decide at every step.' },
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
        body: 'If you do not have an ITIN or a Social Security number yet, we help you prepare your application.',
        href: '/en/itin-ein/itin-application',
        image: { src: imgItin, alt: 'Hands holding a letter over a wooden table, next to a stack of forms and an envelope' },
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
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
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
```

## 5. Dudas

Supuesto seguro con que se redactó y qué cambia según la respuesta.

| # | Duda | Supuesto de redacción | Si responden… cambia |
|---|---|---|---|
| R1 | ¿Cuál es el nombre del brokerage y qué número de licencia es el que se muestra (del brokerage, de la agente o ambos)? ¿El brokerage aprueba que su nombre aparezca en este sitio? (preguntas 25 y 26 de DECISIONES) | Una sola constante `REAL_ESTATE` con `brokerage` y `license`; el aviso dice "licencia {license}" sin precisar de quién | `src/config/site.ts` (valores). Si son dos números (brokerage y agente), agregar `agentLicense` y reescribir `hero.notice` en las 3 páginas, ES y EN |
| R2 | ¿Ella es salesperson, broker-salesperson o broker? | "Agente con licencia de Nevada, quien trabaja bajo {brokerage}" (válido para salesperson y broker-salesperson) | `hero.notice` y las FAQ "¿Qué servicios…?" (ES y EN) de las 3 páginas. Si es broker independiente, el aviso se reescribe y las frases "trabaja bajo un brokerage" salen |
| R3 | ¿Aceptan compradores con ITIN? (pregunta 26) | FAQ sin promesa: "pregúntale a la asesora; algunos prestamistas trabajan con ITIN" | Si sí: FAQ y posible página propia "Comprar casa con ITIN" (EN `buying-a-home-with-an-itin`). Si no: borrar la FAQ y su variante EN, y reemplazar por otra de 5 |
| R4 | ¿Ofrecen venta de casas y terrenos? (pregunta 27) | Solo compra; no se menciona la venta | Si sí: nueva hija `/bienes-raices/vender-casa`, y se ajustan pilar (hero, grupo `servicios`, cards), título/meta del pilar y menús |
| R5 | ¿Quieren el logo de Equal Housing Opportunity? | Solo la línea de texto, sin logo, en el último grupo de `includes` | Agregar el logo en `ServicePage` (cambio de componente) o dejar el texto |
| R6 | ¿Hay fotos propias de la agente (con permiso, no generada con IA), de casas y de un terreno? | Se reusan imágenes genéricas: la del menú, la fachada, papeles y llaves, y la de taxes. Ninguna foto de terreno | `hero.image`, `features.image` y las tarjetas (ES y EN, alts incluidos). Pendiente generar imagen de terreno en el estilo de las demás |
| R7 | ¿La agente atiende por orden de llegada o necesita coordinar? | "Por orden de llegada. Si quieres confirmar que está, llámanos antes de venir" | FAQ "¿Necesito cita?", la feature de oficina, y el paso 1 de cada página (ES y EN) |
| R8 | ¿La comisión o los costos se pueden mencionar en el sitio? | Sin precios ni comisiones en ninguna parte | Si sí: feature de precio y FAQ "¿Cuánto cuesta?" en las 3 páginas |
| R9 | ¿Se sirve a otras ciudades de Nevada además de Las Vegas? | "Las Vegas y sus alrededores" (casa) y "Nevada" (terreno, por la keyword) | `title`, H1, `features.items[5]` y la `meta` de comprar-terreno; confirmar que el terreno sea de Nevada y no solo del área de Las Vegas |
| R10 | ¿Confirman que el nombre del servicio en la oficina es "Real Estate"? | Menú y eyebrow dicen "Real Estate"; el H1 del pilar usa "Bienes Raíces" (lo que se busca) | `hero.heading` del pilar y la `service.name` |

## 6. Keywords

Todas **inferidas, sin volumen** (no hay export de Keyword Planner para esta categoría).

- **Pilar ES:** `bienes raíces en español Las Vegas` (principal), `agente de bienes raíces en español`, `real estate Las Vegas en español`, `bienes raíces Las Vegas`.
- **Pilar EN:** `Spanish-speaking real estate agent Las Vegas` (principal), `bilingual real estate Las Vegas`, `real estate agent Las Vegas English and Spanish`.
- **Casa ES:** `comprar casa en Las Vegas` (principal), `comprar casa con ITIN`, `cómo comprar una casa en Las Vegas`, `comprar casa por primera vez`, `casas en venta Las Vegas en español`.
- **Casa EN:** `buy a home Las Vegas Spanish-speaking agent` (principal), `buying a house with an ITIN`, `first-time home buyer Las Vegas`, `bilingual real estate agent buying a home`.
- **Terreno ES:** `comprar terreno en Nevada` (principal), `comprar terreno Las Vegas`, `comprar lote en Nevada`, `terrenos en venta Nevada`.
- **Terreno EN:** `buy land in Nevada` (principal), `buying land Las Vegas`, `land for sale Nevada Spanish-speaking agent`.

Nunca "Realtor".

## 7. Constantes de exclusión para los tests

Para `src/test/service-page.ts`. Las 4 filas fijas y su orden son idénticas en las 3 páginas (la fila 5 propia de cada hija no entra en el test).

```ts
/** Textos literales de "Lo que no hacemos / no cubre" de las 3 páginas de Real Estate. */
export const NO_CUBRE_REAL_ESTATE: readonly string[] = [
  'No somos abogados ni damos asesoría legal.',
  'No revisamos contratos, títulos ni escrituras, ni damos asesoría fiscal: eso lo hace un abogado, una title o escrow company o un CPA.',
  'No somos prestamistas ni aprobamos préstamos: lo decide tu prestamista.',
  'No prometemos precios, tasas, plazos ni que te acepten una oferta.',
];

/** Versión EN de NO_CUBRE_REAL_ESTATE: mismos 4 textos, mismo orden. */
export const NO_CUBRE_REAL_ESTATE_EN: readonly string[] = [
  'We are not attorneys and do not give legal advice.',
  'We do not review contracts, titles or deeds, or give tax advice: an attorney, a title or escrow company or a CPA does that.',
  'We are not lenders and do not approve loans: your lender decides.',
  'We do not promise prices, rates, timelines or that an offer will be accepted.',
];
```

Notas para el test:
- Pilar: `noCubreTitle` es "Lo que no hacemos" (EN "What we don't do"); las hijas usan el default ("Lo que no cubre" / "What's not covered").
- Los tests de `expectLegalCopy` prohíben "negociamos"/"negotiat", "garantizamos"/"guarantee", "certificad"/"certifi", "realtor": este copy no los usa. El `hero.notice` contiene los placeholders `[PLACEHOLDER: ...]` (que contienen la palabra "licencia" y "brokerage", sin términos prohibidos).
- `describeEnServicePages` exige que el pilar EN sea `/en/real-estate/` y que los `/en/` enlazados estén con `enBuilt: true`.
- Estructura ES = EN verificada: mismos 6 íconos, mismos ids/tone de grupos, mismo número de pasos, FAQ y tarjetas (mismos `image.src`).

## 8. Verificación de largos

Contados con node: title ES/EN (pilar 36/46, casa 38/41, terreno 37/36) y meta ES/EN (pilar 133/133, casa 139/147, terreno 135/135). Todos dentro de 60 y 160. Regex de palabras prohibidas sobre los bloques de código: sin coincidencias.

## 9. Estado al implementar (2026-12-03)

Implementado en `src/data/bienes-raices/` (ES+EN) con la revisión independiente aplicada. Cambios frente al borrador de arriba (el código manda):
- **Sin "comprar con nosotros"**: títulos "Por qué hacer tu compra con nuestra agente", "Lo que te ayudamos a comprar" (EN "Why buy with our agent", "What we help you buy"). Los actos que exigen licencia (buscar, preparar la oferta) los hace "la agente", no "nosotros".
- **"La agente" en todo el ES** (antes "la asesora"): el aviso dice agente y §1.8 evita "asesoría". Aviso: "ofrecido por **una** agente con licencia de Nevada que trabaja bajo…".
- **FAQ sin personas**: la foto del FAQ del Home es una Tax Preparer del equipo y se leía como la agente. Ahora: `megamenu/notary-documentos` (papeles y caja de archivo). Alts unificados por imagen.
- **ITIN**: fuera de "Qué incluye"; la tarjeta dice "Si tienes que declarar impuestos y aún no tienes ITIN… (servicio aparte)". La FAQ no promete.
- **JSON-LD `Service` sin `provider`** (NAC 645.610: el proveedor es el brokerage, no Data's & Multiservices). Terreno con `areaServed` State Nevada.
- **`noindex` automático mientras `REAL_ESTATE` tenga placeholder** (`REAL_ESTATE_PENDING` en `site.ts` → `routes.ts`): las 6 URLs llevan `noindex,follow` y no entran al sitemap. Al cargar el brokerage real se vuelven indexables solas.
- Títulos EN sin "Bilingual Agent" / "Las Vegas Agent" (no está confirmado que la agente atienda en inglés: R7). Eyebrow "Real Estate" en las 3.

Dudas nuevas del equipo:
- **R11**: la imagen de la tarjeta "Compra de terreno" (carta antigua, mochila infantil) y el hero de terreno (manos llenando una solicitud) no muestran un terreno. Se resuelve con R6.
- **R12**: la VisitCard de las 3 páginas muestra el horario general de la oficina (temporada de taxes incluida). Si la agente tiene otro horario (R7), hay que decidir si la VisitCard admite un horario propio.
- **R13**: el menú en producción ya enlaza a estas páginas (decisión del usuario: no tocarlo). Al publicar, las páginas existirán con `noindex` y el aviso con placeholder visible.
