import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgCta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: 'Ciudadanía Americana N-400 | Las Vegas',
  description: 'Te ayudamos a llenar el formulario N-400 de ciudadanía americana con tus datos, en español, en Las Vegas. No somos abogados ni damos asesoría legal.',
  breadcrumbLabel: 'Solicitud de Ciudadanía Americana (N-400) en Las Vegas',
  service: { name: 'Solicitud de ciudadanía americana (N-400)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Inmigración',
    heading: 'Solicitud de Ciudadanía Americana (N-400)',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: ['El N-400 es el formulario que usa USCIS para la naturalización, el trámite para hacerse ciudadano estadounidense. Si ya decidiste solicitarla, te ayudamos a llenarlo con tus datos, en español.', 'El N-400 pide historial de viajes, domicilios y empleos. Esa información la das tú y tú decides cada respuesta. No somos abogados: no te decimos si cumples los requisitos ni preparamos tu examen o tu entrevista.'],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué llenar tu formulario con',
    headingAccent: 'nosotros',
    intro: 'Un formulario de inmigración tiene muchos campos y cualquier error pesa. Aquí lo llenamos contigo, en español, y te decimos desde el inicio qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te leemos cada pregunta del formulario en español y revisamos que estén los documentos de la lista oficial.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Llenamos con la información que tú nos das. Tú decides qué se escribe y revisas todo antes de firmar.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos contigo cada sección del N-400 para que no queden campos vacíos.' },
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación y tus documentos. Te decimos cómo llegar.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que necesitas',
    headingAccent: 'saber antes de venir',
    groups: [
      {
        id: 'incluye',
        nav: 'Qué incluye',
        title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a llenar el formulario N-400 campo por campo con tus datos' },
          { text: 'Ordenamos contigo el historial de viajes, domicilios y empleos que tú nos das' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta y firmas tu formulario' },
          { text: 'Pasaporte americano', href: '/inmigracion/pasaporte-americano', description: 'Cuando ya seas ciudadano, aquí te ayudamos a llenar tu solicitud de pasaporte.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué necesitas traer',
        intro: 'La lista oficial está en las instrucciones del N-400. En general:',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'Tu green card y los documentos migratorios que ya tienes' },
          { text: 'Fechas y direcciones de tus domicilios, empleos y viajes fuera de EE. UU., como pide el formulario' },
          { text: 'Los documentos que indique USCIS para tu caso, según las instrucciones del N-400' },
          { text: 'Traducción de tus documentos para USCIS', href: '/inmigracion/traducciones-certificadas', description: 'USCIS pide la traducción completa al inglés de los documentos que estén en otro idioma.' },
        ],
      },
      {
        id: 'quien',
        nav: 'Quién puede usar este servicio',
        title: 'Quién puede usar este servicio',
        items: [
          { text: 'Residentes permanentes que ya decidieron solicitar la ciudadanía' },
          { text: 'Quienes ya leyeron los requisitos de USCIS y quieren ayuda para llenar el formulario' },
          { text: 'Quienes prefieren llenar el N-400 en español, con ayuda' },
          { text: 'Si no estás seguro de cumplir los requisitos, habla antes con un abogado de inmigración o un representante acreditado' },
        ],
      },
      {
        id: 'requisitos',
        nav: 'Requisitos',
        title: 'Los requisitos los publica USCIS',
        intro: 'No decidimos si los cumples. USCIS los publica en uscis.gov: léelos antes de venir.',
        items: [
          { text: 'Lee los requisitos de la naturalización en uscis.gov antes de presentar tu solicitud' },
          { text: 'Si tienes dudas sobre un requisito, consúltalas con un abogado de inmigración o un representante acreditado' },
          { text: 'Si tienes un arresto, una multa o una negativa anterior, habla con un abogado antes de presentar el formulario' },
          { text: 'Las tarifas del gobierno están en uscis.gov' },
        ],
      },
      {
        id: 'despues',
        nav: 'Después de enviarlo',
        title: 'Después de enviar tu N-400',
        items: [
          { text: 'USCIS te manda avisos y citas por correo. Léelos con atención' },
          { text: 'USCIS decide los tiempos. Revisa tu estado en uscis.gov' },
          { text: 'Estudiar para el examen y la entrevista es cosa tuya: USCIS publica material de estudio en su sitio' },
          { text: 'Cartas de buena moral', href: '/inmigracion/cartas-buena-moral', description: 'Formato y revisión de la carta. No decimos que sea necesaria para tu trámite.' },
        ],
      },
      {
        id: 'no-cubre',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [{ text: 'No somos abogados ni damos asesoría legal.' }, { text: 'No decidimos qué trámite o formulario te corresponde ni si calificas.' }, { text: 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.' }, { text: 'No prometemos resultados, tiempos ni que te aprueben el trámite.' }, { text: 'No preparamos tu examen ni tu entrevista, ni decidimos si cumples los requisitos.' }],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada, sin cita. Trae tu identificación y los documentos que pide el formulario.' },
      { title: 'Llenamos el N-400 con tus datos', body: 'Llenamos el N-400 sección por sección, con el historial y los datos que tú nos das.' },
      { title: 'Revisas cada respuesta', body: 'Lees todo con calma. Tú decides cada respuesta y corriges lo que haga falta. Nosotros no cambiamos tus datos.' },
      {
        title: 'Firmas y presentas tú',
        body: 'Firmas tu formulario y lo presentas tú, según las instrucciones de USCIS. Nosotros firmamos solo la sección de preparador, si el formulario la tiene.',
      },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      {
        title: 'Pasaporte americano',
        body: 'Formularios DS-11 y DS-82, para cuando ya seas ciudadano.',
        href: '/inmigracion/pasaporte-americano',
        image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
      },
      {
        title: 'Cartas de buena moral',
        body: 'Un formato y la revisión de la carta de quien te conoce.',
        href: '/inmigracion/cartas-buena-moral',
        image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" },
      },
      {
        title: 'Traducción de documentos para USCIS',
        body: 'Traducción completa al inglés de tus actas y otros documentos.',
        href: '/inmigracion/traducciones-certificadas',
        image: { src: imgCta, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" },
      },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      {
        q: '¿Qué trae el N-400?',
        a: 'Es la solicitud de naturalización de USCIS. Pide tus datos personales, domicilios, empleos, viajes fuera de EE. UU. y otras preguntas sobre tu historial. Las instrucciones oficiales están en uscis.gov.',
      },
      {
        q: '¿Qué pasa después de enviarlo?',
        a: 'USCIS te manda avisos y citas por correo. No hablamos con USCIS por ti: tú recibes y lees cada aviso. Si tienes dudas sobre uno, consúltalo con un abogado de inmigración o un representante acreditado.',
      },
      { q: '¿Preparan el examen o la entrevista?', a: 'No. No preparamos el examen cívico ni la entrevista, y no vamos contigo. USCIS publica material de estudio en su sitio.' },
      {
        q: '¿Pueden decirme si califico?',
        a: 'No. Decidir si calificas es asesoría legal y no la damos. USCIS publica los requisitos de cada trámite en uscis.gov: léelos o consúltalos con un abogado de inmigración o un representante acreditado. Nosotros llenamos el formulario con lo que tú nos dices.',
      },
      {
        q: '¿Necesito un abogado?',
        a: 'Eso depende de tu situación y no lo decidimos nosotros. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir). Nosotros solo llenamos el formulario con la información que tú nos das.',
      },
    ],
  },
};

const en: ServicePageContent = {
  title: 'U.S. Citizenship N-400 Form Help | Las Vegas',
  description: 'We help you fill out Form N-400 for U.S. citizenship with the details you give us, in Las Vegas. We are not attorneys and give no legal advice.',
  breadcrumbLabel: 'U.S. Citizenship (N-400) Form Help in Las Vegas',
  service: { name: 'U.S. citizenship application (N-400)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Immigration',
    heading: 'U.S. Citizenship (N-400)',
    headingAccent: 'Form Help in Las Vegas',
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' },
    paragraphs: ['Form N-400 is the form USCIS uses for naturalization, the process of becoming a U.S. citizen. If you have already decided to apply, we help you fill it out with your details. Service in English and Spanish.', 'The N-400 asks for your travel, address and employment history. You provide that information and you decide every answer. We are not attorneys: we do not tell you whether you meet the requirements, and we do not prepare you for the test or the interview.'],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why fill out your form with',
    headingAccent: 'us',
    intro: 'An immigration form has many fields, and any mistake matters. Here we fill it out with you, in English or Spanish, and tell you from the start what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We go through each question on the form with you and check that the documents on the official list are there.' },
      { icon: 'support', title: 'You decide every answer', body: 'We fill out the form with the information you give us. You decide what is written and review everything before signing.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over each section of the N-400 with you so no field is left blank.' },
      { icon: 'price', title: 'Clear price before we start', body: 'We tell you the cost before we start.' },
      { icon: 'clock', title: 'No appointment needed', body: 'We see you first come, first served. If it is urgent, call us before you come.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come with your ID and your documents. We tell you how to get here.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything you need',
    headingAccent: 'to know before you come',
    groups: [
      {
        id: 'incluye',
        nav: "What's included",
        title: "What's included in this service",
        items: [
          { text: 'We help you fill out Form N-400 field by field with your details' },
          { text: 'We organize with you the travel, address and employment history you give us' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer and sign your form' },
          { text: 'U.S. passport', href: '/en/immigration/us-passport', description: 'Once you are a citizen, we help you fill out your passport application here.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What you need to bring',
        intro: 'The official list is in the N-400 instructions. In general:',
        items: [
          { text: 'A valid photo ID' },
          { text: 'Your green card and the immigration documents you already have' },
          { text: 'Dates and addresses of your residences, jobs and trips outside the U.S., as the form asks' },
          { text: 'The documents USCIS lists for your situation, according to the N-400 instructions' },
          { text: 'Translation of your documents for USCIS', href: '/en/immigration/certified-translations', description: 'USCIS asks for a complete English translation of any document in another language.' },
        ],
      },
      {
        id: 'quien',
        nav: 'Who can use this service',
        title: 'Who can use this service',
        items: [
          { text: 'Permanent residents who have already decided to apply for citizenship' },
          { text: 'People who have already read the USCIS requirements and want help filling out the form' },
          { text: 'People who prefer to fill out the N-400 with help, in English or Spanish' },
          { text: 'If you are not sure you meet the requirements, speak first with an immigration attorney or an accredited representative' },
        ],
      },
      {
        id: 'requisitos',
        nav: 'Requirements',
        title: 'USCIS publishes the requirements',
        intro: 'We do not decide whether you meet them. USCIS publishes them at uscis.gov: read them before you come.',
        items: [
          { text: 'Read the naturalization requirements at uscis.gov before you file your application' },
          { text: 'If you have questions about a requirement, review them with an immigration attorney or an accredited representative' },
          { text: 'If you have an arrest, a fine or a prior denial, speak with an attorney before filing the form' },
          { text: 'Government fees are listed at uscis.gov' },
        ],
      },
      {
        id: 'despues',
        nav: 'After you file',
        title: 'After you file your N-400',
        items: [
          { text: 'USCIS sends you notices and appointments by mail. Read them carefully' },
          { text: 'USCIS decides the processing time. Check your status at uscis.gov' },
          { text: 'Studying for the test and the interview is up to you: USCIS publishes study materials on its website' },
          { text: 'Good moral character letters', href: '/en/immigration/good-moral-letter', description: 'A format and a review of the letter. We do not say it is required for your process.' },
        ],
      },
      {
        id: 'no-cubre',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [{ text: 'We are not attorneys and do not give legal advice.' }, { text: 'We do not decide which process or form is right for you, or whether you qualify.' }, { text: 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.' }, { text: 'We do not promise results, timelines or that your application will be approved.' }, { text: 'We do not prepare you for the test or the interview, and we do not decide whether you meet the requirements.' }],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Arrive with your documents', body: 'No appointment needed: we see you first come, first served. Bring your ID and the documents the form asks for.' },
      { title: 'We fill out the N-400 with your details', body: 'We fill out the N-400 section by section, with the history and details you give us.' },
      { title: 'You review every answer', body: 'You read everything calmly. You decide every answer and fix whatever needs fixing. We do not change your information.' },
      { title: 'You sign and file it yourself', body: 'You sign your form and file it yourself, following the USCIS instructions. We sign only the preparer section, if the form has one.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      {
        title: 'U.S. passport',
        body: 'Forms DS-11 and DS-82, for when you are already a citizen.',
        href: '/en/immigration/us-passport',
        image: { src: imgDocumentos, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
      },
      {
        title: 'Good moral character letters',
        body: 'A format and a review of the letter from someone who knows you.',
        href: '/en/immigration/good-moral-letter',
        image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the sign for taxes and notary public services on the glass" },
      },
      {
        title: 'Document translation for USCIS',
        body: 'Complete English translation of your records and other documents.',
        href: '/en/immigration/certified-translations',
        image: { src: imgCta, alt: "Data's & Multiservices advisor in a gray suit sitting at his desk in the office" },
      },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      {
        q: 'What does the N-400 include?',
        a: 'It is the USCIS naturalization application. It asks for your personal details, addresses, jobs, trips outside the U.S. and other questions about your history. The official instructions are at uscis.gov.',
      },
      {
        q: 'What happens after I file it?',
        a: 'USCIS sends you notices and appointments by mail. We do not speak with USCIS for you: you receive and read each notice. If you have questions about one, review it with an immigration attorney or an accredited representative.',
      },
      { q: 'Do you prepare the test or the interview?', a: 'No. We do not prepare the civics test or the interview, and we do not go with you. USCIS publishes study materials on its website.' },
      {
        q: 'Can you tell me if I qualify?',
        a: 'No. Deciding whether you qualify is legal advice, and we do not give it. USCIS publishes the requirements for each process at uscis.gov: read them or review them with an immigration attorney or a DOJ-accredited representative. We fill out the form with what you tell us.',
      },
      {
        q: 'Do I need an attorney?',
        a: 'That depends on your situation, and it is not for us to decide. If you are not sure which process applies to you, or if you have a criminal record, a removal order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir). We only fill out the form with the information you give us.',
      },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
