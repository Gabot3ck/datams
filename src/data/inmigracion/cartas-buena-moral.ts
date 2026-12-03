import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgTramites from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';

const es: ServicePageContent = {
  title: "Cartas de Buena Moral en Español | Las Vegas",
  description:
    "Te damos un formato para la carta de buena moral y la revisamos contigo. Quien la firma escribe lo que sabe de ti. En español, en Las Vegas. No somos abogados.",
  breadcrumbLabel: "Cartas de Buena Moral en Las Vegas",
  service: { name: 'Cartas de buena moral', serviceType: 'Good moral character letter format and review' },
  hero: {
    eyebrow: "Documentos y apoyo migratorio",
    heading: "Cartas de Buena Moral",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
    paragraphs: [
      'Una carta de buena moral es un testimonio: la escribe alguien que te conoce y cuenta lo que sabe de ti. Si te pidieron una para un trámite migratorio y no sabes cómo ordenarla, te damos un formato y revisamos que quede completa.',
      'Quien firma escribe con sus propias palabras: nosotros no escribimos la carta ni sugerimos qué decir. Atención por orden de llegada, en español.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "carta de buena moral",
    intro: 'Una carta bien ordenada se lee mejor. Te ayudamos con el formato y con los detalles de forma, y el contenido lo pone quien te conoce.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Atención en español', body: 'Te explicamos cómo se ordena la carta con palabras claras, a ti y a quien la va a firmar.' },
      { icon: 'support', title: 'Un formato claro', body: 'Encabezado, fecha, datos de quien escribe, espacio para lo que quiera contar, firma y contacto.' },
      { icon: 'idcard', title: 'Revisamos la forma, no el contenido', body: 'Vemos que tenga fecha, firma, nombre completo y contacto, y que se lea bien. Lo que dice la carta lo decide quien la escribe.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'Te atendemos por orden de llegada, sin cita, también en la tarde y los sábados.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con quien va a firmar. Si tienes dudas antes de venir, llámanos.' },
      { icon: 'pin', title: 'Fácil de ubicar', body: 'Usa "Cómo llegar" para ver la ruta desde donde estés.' },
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
          { text: 'Un formato de carta: encabezado, fecha, datos de quien escribe y su relación contigo, espacio para lo que quiera contar, firma y datos de contacto' },
          { text: 'Revisión de la forma: que tenga fecha, firma, nombre completo y contacto, y que esté legible. No revisamos ni cambiamos lo que dice' },
          { text: 'Si quien firma lo quiere, o si se lo piden, puede firmar ante notary public en nuestra oficina', href: '/notary-public/', description: 'Quien firma viene en persona con su identificación vigente.' },
          { text: 'Traducción de la carta al inglés, si la escribieron en español', href: '/inmigracion/traducciones-certificadas', description: 'Traducción completa de documentos al inglés para trámites migratorios.' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'La identificación vigente con foto de quien firma la carta, si va a firmar ante notary public' },
          { text: 'Los datos de quien necesita la carta: nombre completo y para qué trámite la pidieron' },
          { text: 'La carta o el borrador, si la persona ya empezó a escribirla' },
          { text: 'La indicación de quien te pidió la carta, si te dio una por escrito' },
        ],
      },
      {
        id: 'quien', nav: 'Para quién es', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quien ya tiene quién le escriba la carta y no sabe cómo ordenarla' },
          { text: 'La persona que va a firmar: puede venir contigo o por su cuenta' },
          { text: 'No decimos si la carta es necesaria para tu trámite ni cuántas necesitas: pregúntale a quien te la pidió' },
        ],
      },
      {
        id: 'no-cubre', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No decidimos qué trámite o formulario te corresponde ni si calificas.' },
          { text: 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.' },
          { text: 'No prometemos resultados, tiempos ni que te aprueben el trámite.' },
          { text: 'No escribimos la carta ni elegimos quién la firma: la escribe quien te conoce.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con los datos', body: 'Te atendemos por orden de llegada. Ven con quien va a firmar, o con sus datos y los tuyos.' },
      { title: 'Te damos el formato', body: 'Le explicamos a quien escribe cómo se ordena la carta. Lo que cuenta de ti lo decide esa persona.' },
      { title: 'Quien te conoce escribe y firma', body: 'La persona escribe con sus palabras. Revisamos la forma: fecha, firma, nombre completo y contacto. Si quiere, firma ante notary public aquí.' },
      { title: 'Tú la usas en tu trámite', body: 'Tú presentas la carta donde te la pidieron. Si hace falta traducirla, te ayudamos con eso.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Solicitud de ciudadanía americana (N-400)', body: 'Te ayudamos a llenar el formulario de ciudadanía con tus datos.', href: '/inmigracion/ciudadania-americana', image: { src: imgTramites, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' } },
      { title: 'Traducción de documentos', body: 'Traducción completa al inglés de tus documentos para trámites migratorios.', href: '/inmigracion/traducciones-certificadas', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Notary Public', body: 'Firma tus documentos ante notary public en nuestra oficina.', href: '/notary-public/', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Quién escribe la carta?', a: 'La escribe una persona que te conoce, como un amigo, un empleador o un líder de tu comunidad, con sus propias palabras. Nosotros te damos un formato y revisamos la forma. No escribimos la carta ni sugerimos qué decir.' },
      { q: '¿Cuántas cartas necesito y son obligatorias? ¿Necesito un abogado?', a: 'No lo decidimos nosotros. Pregúntale a quien te pidió la carta o a tu abogado. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).' },
      { q: '¿Debe firmarse ante notary public?', a: 'Depende de quien pide la carta. Pregúntale a esa persona o institución si lo exige. Si quien firma lo quiere o se lo piden, puede hacerlo ante notary public en nuestra oficina, en persona y con su identificación vigente.' },
      { q: '¿Se puede escribir en español?', a: 'Sí se puede escribir en español. Si la vas a presentar ante USCIS, los documentos en otro idioma necesitan traducción al inglés: revisa lo que te pidieron. Te ayudamos con la traducción en otra página de este sitio.' },
      { q: '¿Pueden escribir la carta por mí?', a: 'No. La carta es un testimonio de quien te conoce y debe salir de esa persona. Nosotros no la escribimos ni le damos el texto. Sí te damos el formato y revisamos que esté completa.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Good Moral Character Letters | Las Vegas",
  description:
    "We give you a format for a good moral character letter and review it with you. The writer says what they know of you. Las Vegas. We are not attorneys.",
  breadcrumbLabel: "Good Moral Character Letters in Las Vegas",
  service: { name: 'Good moral character letters', serviceType: 'Good moral character letter format and review' },
  hero: {
    eyebrow: "Immigration documents and support",
    heading: "Good Moral Character Letters",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
    paragraphs: [
      'A good moral character letter is a personal statement: someone who knows you writes what they know about you. If you were asked for one for an immigration process and you do not know how to organize it, we give you a format and check that it is complete.',
      'The person who signs writes in their own words: we do not write the letter or suggest what to say. Service in English and Spanish. Walk-ins welcome.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "character letter",
    intro: 'A well-organized letter reads better. We help with the format and the details of form, and the content comes from the person who knows you.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain how the letter is organized in plain language, to you and to the person who will sign it.' },
      { icon: 'support', title: 'A clear format', body: 'Heading, date, the writer\'s details, space for whatever they want to share, signature and contact information.' },
      { icon: 'idcard', title: 'We review the form, not the content', body: 'We check that it has a date, signature, full name and contact information, and that it is legible. What the letter says is up to the writer.' },
      { icon: 'clock', title: 'First come, first served', body: 'Walk-ins welcome, including evenings and Saturdays.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come to the office with the person who will sign. If you have questions before coming, call us.' },
      { icon: 'pin', title: 'Easy to find', body: 'Use "Get directions" to see the route from where you are.' },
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
          { text: "A letter format: heading, date, the writer's details and relationship to you, space for whatever they want to share, signature and contact information" },
          { text: 'A review of the form: that it has a date, signature, full name and contact information, and that it is legible. We do not review or change what it says' },
          { text: 'If the writer wants to, or is asked to, they can sign before a notary public at our office', href: '/en/notary-public/', description: 'The signer comes in person with a valid ID.' },
          { text: 'Translation of the letter into English, if it was written in Spanish', href: '/en/immigration/certified-translations', description: 'Complete English translation of documents for immigration processes.' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: "The signer's valid photo ID, if they will sign before a notary public" },
          { text: 'The details of the person who needs the letter: full name and the process it was requested for' },
          { text: 'The letter or a draft, if the writer has already started' },
          { text: 'The instructions from whoever asked you for the letter, if you have them in writing' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who already have someone to write the letter and do not know how to organize it' },
          { text: 'The person who will sign: they can come with you or on their own' },
          { text: 'We do not say whether the letter is needed for your process or how many you need: ask whoever requested it' },
        ],
      },
      {
        id: 'no-cubre', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not decide which process or form is right for you, or whether you qualify.' },
          { text: 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.' },
          { text: 'We do not promise results, timelines or that your application will be approved.' },
          { text: 'We do not write the letter or choose who signs it: it is written by someone who knows you.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Bring the details', body: 'Walk-ins welcome, first come, first served. Come with the person who will sign, or with their details and yours.' },
      { title: 'We give you the format', body: 'We explain to the writer how the letter is organized. What they say about you is up to them.' },
      { title: 'Someone who knows you writes and signs', body: 'They write in their own words. We review the form: date, signature, full name and contact information. If they want, they sign before a notary public here.' },
      { title: 'You use it in your process', body: 'You submit the letter where it was requested. If it needs translating, we help with that.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'U.S. citizenship application (N-400)', body: 'We help you fill out the citizenship form with your details.', href: '/en/immigration/us-citizenship', image: { src: imgTramites, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' } },
      { title: 'Document translation', body: 'Complete English translation of your documents for immigration processes.', href: '/en/immigration/certified-translations', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'Notary public', body: 'Sign your documents before a notary public at our office.', href: '/en/notary-public/', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Who writes the letter?', a: 'Someone who knows you, such as a friend, an employer or a community leader, writes it in their own words. We give you a format and review the form. We do not write the letter or suggest what to say.' },
      { q: 'How many letters do I need, and are they required? Do I need an attorney?', a: 'We do not decide that. Ask whoever requested the letter or your attorney. If you do not know which process applies to you, or you have a criminal record, a deportation order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir).' },
      { q: 'Does it have to be signed before a notary public?', a: 'It depends on who is asking for the letter. Ask that person or institution whether they require it. If the signer wants to, or is asked to, they can sign before a notary public at our office, in person and with a valid ID.' },
      { q: 'Can it be written in Spanish?', a: 'Yes. If you will submit it to USCIS, documents in another language need an English translation: check what you were asked for. We can help with the translation on another page of this site.' },
      { q: 'Can you write the letter for me?', a: 'No. The letter is a statement from someone who knows you and has to come from that person. We do not write it or give them the text. We do give you the format and check that it is complete.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
