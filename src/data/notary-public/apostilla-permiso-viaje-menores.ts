import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/notary-public/datamultiservices-notary-public-apostilla-permiso-viaje-menores-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: "Apostilla de Permiso de Viaje de Menores | Las Vegas",
  description:
    "Te ayudamos a tramitar la apostilla del permiso de viaje de tu hijo, para países del Convenio de La Haya, en español. Verifica si tu viaje la pide.",
  breadcrumbLabel: "Apostilla de Permiso de Viaje para Menores en Las Vegas",
  service: { name: 'Apostilla de permiso de viaje para menores', serviceType: 'Minor travel permit apostille assistance' },
  hero: {
    eyebrow: "Apostilla de permiso de viaje",
    heading: "Apostilla de Permiso de Viaje para Menores",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos guardando una carpeta con sello dorado en una maleta de niño, junto a dos pasaportes' },
    paragraphs: [
      'A veces un consulado, una aerolínea o una autoridad piden que el permiso de viaje de un menor esté apostillado. No siempre es así: depende del país y de quién viaja con el menor. Antes de pagar este trámite, verifica si tu viaje lo pide.',
      'Primero el permiso se firma ante notary public de Nevada. Después, la Secretaría de Estado de Nevada apostilla esa firma. Nosotros te ayudamos a tramitarla, en español.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "apostilla de permiso de viaje",
    intro: 'Revisa primero si realmente la piden. Si la piden, te ayudamos a hacerlo bien y a tiempo para tu viaje.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué es la apostilla, quién la emite y en qué orden se hace.' },
      { icon: 'support', title: 'Te ayudamos a tramitarla', body: 'Revisamos contigo que el permiso esté listo para apostillar y qué falta para el trámite.' },
      { icon: 'idcard', title: 'Revisamos tu identificación', body: 'Quien hace el trámite viene con una ID vigente con foto.' },
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta nuestro servicio antes de empezar. La apostilla tiene un costo que fija la oficina.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si el viaje está cerca, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con el permiso y tu identificación. Te decimos cómo llegar.' },
    ],
  },
  includes: {
    eyebrow: "Antes de venir",
    heading: "Todo lo que incluye",
    headingAccent: "este servicio",
    groups: [
      {
        id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
        items: [
          { text: 'Explicación de qué es una apostilla y quién la emite' },
          { text: 'Revisión del permiso: que esté completo y firmado ante notary public de Nevada' },
          { text: 'Te ayudamos a tramitar la apostilla ante la Secretaría de Estado de Nevada' },
          { text: 'Orientación sobre el país de destino: si es del Convenio de La Haya o no' },
          { text: 'Permiso de salida para menores', href: '/notary-public/permiso-salida-menores', description: 'Si todavía no tienes el permiso, aquí te explicamos cómo lo hacemos y lo firmas.' },
          { text: 'Apostilla de carta poder', href: '/notary-public/apostilla-carta-poder', description: 'Si también necesitas apostillar una carta poder.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Qué necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'El permiso de viaje original, ya firmado ante notary public de Nevada' },
          { text: 'Si todavía no lo firmas: tu identificación y los datos del viaje, y lo firmas con nosotros primero' },
          { text: 'Una identificación vigente con foto de quien hace el trámite' },
          { text: 'El país de destino y quién pidió la apostilla (consulado, aerolínea o autoridad)' },
          { text: 'Lo que te pidieron, por escrito, si te dieron instrucciones' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Familias a las que un consulado, una aerolínea o una autoridad les pidió el permiso apostillado' },
          { text: 'Quienes ya tienen el permiso firmado ante notary public de Nevada' },
          { text: 'Quienes todavía no lo firman y quieren hacerlo con nosotros antes de apostillar' },
          { text: 'No necesitas traer fotos del menor' },
        ],
      },
      {
        id: 'cuando', nav: 'Cuándo la piden', title: 'Cuándo la piden y cuándo no',
        items: [
          { text: 'La apostilla no siempre es obligatoria: depende del país, del consulado y de la aerolínea' },
          { text: 'Verifícalo antes de pagar este trámite, y por escrito si puedes' },
          { text: 'Si tu viaje no la pide, no necesitas este trámite: basta con el permiso firmado' },
          { text: 'Si la piden, también pueden pedir traducción: pregúntalo' },
        ],
      },
      {
        id: 'orden', nav: 'En qué orden se hace', title: 'En qué orden se hace',
        items: [
          { text: 'Primero: el permiso se firma ante notary public de Nevada' },
          { text: 'Segundo: la Secretaría de Estado de Nevada apostilla esa firma' },
          { text: 'La apostilla certifica la firma y el sello del Notary Public, no el contenido del permiso' },
          { text: 'Para países fuera del Convenio de La Haya, el estado emite una certificación y suele hacer falta además la legalización del consulado' },
        ],
      },
      {
        id: 'no-cubre', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No decidimos qué debe decir tu documento ni si te conviene firmarlo.' },
          { text: 'No emitimos apostillas ni actas: las emiten oficinas del gobierno.' },
          { text: 'No prometemos que una institución, consulado o país acepte tu documento.' },
          { text: 'No tramitamos el pasaporte ni la visa del menor: esos trámites se hacen en otras oficinas.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Verifica si te piden la apostilla', body: 'Pregunta al consulado o a la aerolínea. Si la piden, ven con tu permiso y tu identificación. Sin cita: te atendemos por orden de llegada.' },
      { title: 'Revisamos tu permiso y tu destino', body: 'Vemos que el permiso esté listo y a qué país irá el menor.' },
      { title: 'Te ayudamos a tramitar la apostilla', body: 'Preparamos contigo lo que pide la Secretaría de Estado de Nevada y te explicamos cada parte.' },
      { title: 'Recibes tu permiso apostillado', body: 'El tiempo y el costo de la apostilla los fija la oficina del gobierno. Te contamos qué esperar sin prometer plazos.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Permiso de salida para menores', body: 'Si todavía no tienes el permiso, aquí lo hacemos y lo firmas ante notary public.', href: '/notary-public/permiso-salida-menores', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
      { title: 'Apostilla de acta de nacimiento', body: 'Si también te piden el acta de nacimiento de Nevada apostillada.', href: '/notary-public/apostillas-actas', image: { src: imgDocumentos, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' } },
      { title: 'Apostilla de carta poder', body: 'Para usar tu carta poder en un país del Convenio de La Haya.', href: '/notary-public/apostilla-carta-poder', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿El permiso de viaje de mi hijo necesita apostilla?', a: 'No siempre. Depende del país, del consulado o de la aerolínea. Verifícalo con ellos antes de pagar este trámite. Si te la piden, aquí te ayudamos a tramitarla.' },
      { q: '¿Qué certifica la apostilla de un permiso de viaje?', a: 'Certifica la firma y el sello del Notary Public que firmó el permiso, no lo que dice el permiso. Por eso primero se firma ante notary public y después se apostilla.' },
      { q: '¿Con la apostilla ya puede viajar mi hijo?', a: 'No lo podemos prometer. La aerolínea y las autoridades del país deciden qué aceptan. Pregunta antes qué piden y lleva el permiso original.' },
      { q: '¿Quién emite la apostilla?', a: 'La Secretaría de Estado de Nevada, no un Notary Public ni nosotros. Te ayudamos a tramitarla. Tiene un costo que fija la oficina.' },
      { q: '¿Ya firmé el permiso con otro Notary Public? ¿Sirve?', a: 'Depende de dónde y ante quién se firmó. Para apostillar en Nevada, la firma debe ser de un Notary Public de Nevada. Llámanos o ven con el permiso y lo revisamos contigo.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Minor Travel Consent Apostille | Las Vegas",
  description:
    "We help you request the apostille for your child's travel consent, for Hague Convention countries, in English or Spanish. Check if your trip needs it.",
  breadcrumbLabel: "Minor Travel Consent Apostille in Las Vegas",
  service: { name: 'Minor travel consent apostille', serviceType: 'Minor travel permit apostille assistance' },
  hero: {
    eyebrow: "Travel consent apostille",
    heading: "Minor Travel Consent Apostille",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: "Hands placing a folder with a gold seal into a child's suitcase, next to two passports" },
    paragraphs: [
      "Sometimes a consulate, an airline or an authority asks that a minor's travel consent be apostilled. That is not always the case: it depends on the country and on who travels with the minor. Before you pay for this process, check whether your trip requires it.",
      "First the consent is signed before a Nevada Notary Public. Then the Nevada Secretary of State apostilles that signature. We help you request it, in English or Spanish.",
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "travel consent apostille",
    intro: 'First check whether they really require it. If they do, we help you do it right and in time for your trip.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'In English or Spanish', body: 'We explain what an apostille is, who issues it and in what order it is done.' },
      { icon: 'support', title: 'We help you request it', body: 'We review with you that the consent is ready to apostille and what is still missing.' },
      { icon: 'idcard', title: 'We check your ID', body: 'The person handling the process comes with a valid photo ID.' },
      { icon: 'price', title: 'Clear price before we start', body: 'We tell you what our service costs before we start. The apostille has a fee set by the issuing office.' },
      { icon: 'clock', title: 'No appointment needed', body: 'Walk-ins are welcome, first come, first served. If the trip is soon, call us before you come.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come to the office with the consent and your ID. We tell you how to get here.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "in this service",
    groups: [
      {
        id: 'incluye', nav: "What's included", title: 'What this service includes',
        items: [
          { text: 'An explanation of what an apostille is and who issues it' },
          { text: 'A review of the consent: that it is complete and signed before a Nevada Notary Public' },
          { text: 'We help you request the apostille from the Nevada Secretary of State' },
          { text: 'Guidance on the destination country: whether it is a Hague Convention country or not' },
          { text: 'Minor travel consent', href: '/en/notary-public/minor-travel-permit', description: "If you don't have the consent yet, here we explain how we prepare it and you sign it." },
          { text: 'Letter of attorney apostille', href: '/en/notary-public/apostille-letter-of-attorney', description: 'If you also need to apostille a letter of attorney.' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: "If something on this list is missing, call us before you come: there are often alternatives.",
        items: [
          { text: 'The original travel consent, already signed before a Nevada Notary Public' },
          { text: "If you haven't signed it yet: your ID and the trip details, and you sign it with us first" },
          { text: 'A valid photo ID for the person handling the process' },
          { text: 'The destination country and who asked for the apostille (consulate, airline or authority)' },
          { text: 'What they asked you for, in writing, if they gave you instructions' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'Families whose consulate, airline or authority asked for the consent to be apostilled' },
          { text: 'People who already have the consent signed before a Nevada Notary Public' },
          { text: "People who haven't signed it yet and want to do it with us before the apostille" },
          { text: "You don't need to bring photos of the minor" },
        ],
      },
      {
        id: 'cuando', nav: 'When it is required', title: 'When it is required and when it is not',
        items: [
          { text: 'The apostille is not always mandatory: it depends on the country, the consulate and the airline' },
          { text: 'Check before you pay for this process, and in writing if you can' },
          { text: 'If your trip does not require it, you do not need this process: the signed consent is enough' },
          { text: 'If they do require it, they may also ask for a translation: ask them' },
        ],
      },
      {
        id: 'orden', nav: 'What order it is done in', title: 'What order it is done in',
        items: [
          { text: 'First: the consent is signed before a Nevada Notary Public' },
          { text: 'Second: the Nevada Secretary of State apostilles that signature' },
          { text: 'The apostille confirms the signature and seal of the Notary Public, not the content of the consent' },
          { text: 'For countries outside the Hague Convention, the state issues an authentication instead, and consular legalization is usually needed as well' },
        ],
      },
      {
        id: 'no-cubre', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We prefer that you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not decide what your document should say or whether you should sign it.' },
          { text: 'We do not issue apostilles or vital records: government offices issue them.' },
          { text: 'We do not promise that an institution, consulate or country will accept your document.' },
          { text: "We do not process the minor's passport or visa: those are handled at other offices." },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Check whether they require the apostille', body: 'Ask the consulate or the airline. If they do, come with your consent and your ID. No appointment needed: first come, first served.' },
      { title: 'We review your consent and destination', body: 'We check that the consent is ready and which country the minor will travel to.' },
      { title: 'We help you request the apostille', body: 'We prepare with you what the Nevada Secretary of State requires and explain each part.' },
      { title: 'You receive your apostilled consent', body: 'The processing time and the fee for the apostille are set by the government office. We tell you what to expect without promising timelines.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Minor travel consent', body: "If you don't have the consent yet, we prepare it here and you sign it before a Notary Public.", href: '/en/notary-public/minor-travel-permit', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
      { title: 'Birth certificate apostille', body: 'If you are also asked for the Nevada birth certificate to be apostilled.', href: '/en/notary-public/apostille-birth-certificate', image: { src: imgDocumentos, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored filing cabinet' } },
      { title: 'Letter of attorney apostille', body: 'To use your letter of attorney in a Hague Convention country.', href: '/en/notary-public/apostille-letter-of-attorney', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: "Does my child's travel consent need an apostille?", a: 'Not always. It depends on the country, the consulate or the airline. Check with them before you pay for this process. If they ask for it, we help you request it here.' },
      { q: 'What does the apostille on a travel consent confirm?', a: 'It confirms the signature and seal of the Notary Public who signed the consent, not what the consent says. That is why it is first signed before a Notary Public and then apostilled.' },
      { q: 'Can my child travel once the consent is apostilled?', a: 'We cannot promise that. The airline and the country\'s authorities decide what they accept. Ask beforehand what they require and bring the original consent.' },
      { q: 'Who issues the apostille?', a: 'The Nevada Secretary of State, not a Notary Public or us. We help you request it. It has a fee set by the issuing office.' },
      { q: 'I already signed the consent with another Notary Public. Does that work?', a: 'It depends on where and before whom it was signed. To apostille in Nevada, the signature must be from a Nevada Notary Public. Call us or come in with the consent and we review it with you.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
