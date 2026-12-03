import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgCta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: 'Trámites de Inmigración en Español | Las Vegas',
  description: 'Te ayudamos a llenar formularios de inmigración en español en Las Vegas: familia, residencia, ciudadanía, DACA y más. Por orden de llegada. No somos abogados.',
  breadcrumbLabel: 'Trámites de Inmigración en Español en Las Vegas',
  service: { name: 'Formularios de inmigración', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Inmigración',
    heading: 'Trámites de Inmigración en Español',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: ['Aquí te ayudamos a llenar formularios de inmigración en español. Tú nos das la información, decides cada respuesta, revisas y firmas. Nosotros llenamos el formulario y revisamos que no falte ningún campo ni documento de la lista oficial.', 'No somos abogados ni damos asesoría legal: no decidimos qué trámite te toca ni representamos a nadie ante USCIS. Te atendemos por orden de llegada, sin cita.'],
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
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y la lista oficial de documentos contigo antes de que firmes.' },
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
        id: 'servicios-tramites',
        nav: 'Trámites Migratorios',
        title: 'Trámites Migratorios',
        intro: 'Elige el trámite que ya decidiste hacer. Si no estás seguro de cuál te corresponde, no adivines: habla antes con un abogado de inmigración o un representante acreditado.',
        items: [
          { text: 'Peticiones familiares', href: '/inmigracion/peticiones-familiares', description: 'Formulario I-130 de petición familiar' },
          { text: 'Ciudadanía americana', href: '/inmigracion/ciudadania-americana', description: 'Formulario N-400 de ciudadanía' },
          { text: 'Renovación de DACA', href: '/inmigracion/renovacion-daca', description: 'Te ayudamos a llenar tu renovación de DACA' },
          { text: 'Solicitud de residencia permanente', href: '/inmigracion/residencia-permanente', description: 'Formulario I-485 de residencia permanente (green card)' },
          { text: 'Renovación de residencia permanente', href: '/inmigracion/renovacion-residencia', description: 'Formulario I-90 para renovar o reemplazar tu tarjeta de 10 años' },
          { text: 'Solicitud de permiso de trabajo', href: '/inmigracion/permiso-trabajo', description: 'Formulario I-765 de permiso de trabajo (EAD)' },
          { text: 'Renovación de permiso de trabajo', href: '/inmigracion/renovacion-permiso-trabajo', description: 'Formulario I-765 para renovar tu permiso de trabajo' },
          { text: 'Solicitud de asilo', href: '/inmigracion/asilo', description: 'Formulario I-589 de asilo' },
        ],
      },
      {
        id: 'servicios-documentos',
        nav: 'Documentos y Apoyo Migratorio',
        title: 'Documentos y Apoyo Migratorio',
        items: [
          { text: 'Pasaporte americano', href: '/inmigracion/pasaporte-americano', description: 'Formularios DS-11 y DS-82 de pasaporte americano' },
          { text: 'Pasaporte para otros países', href: '/inmigracion/pasaporte-otros-paises', description: 'Formularios y requisitos del pasaporte de tu país, que emite tu consulado' },
          { text: 'Tarjeta de Social Security', href: '/inmigracion/tarjeta-social-security', description: 'Formulario SS-5: primera vez, duplicado o cambio de nombre' },
          { text: 'Affidavit of Support (I-864)', href: '/inmigracion/affidavit-of-support', description: 'Formularios I-864 y I-864A de patrocinio económico' },
          { text: 'Cartas de buena moral', href: '/inmigracion/cartas-buena-moral', description: 'Formato y revisión de tu carta de buena moral' },
          { text: 'Traducciones certificadas', href: '/inmigracion/traducciones-certificadas', description: 'Traducciones con la certificación del traductor' },
          { text: 'Otros formularios migratorios', href: '/inmigracion/formularios-inmigracion', description: 'Ayuda con formularios de USCIS que no tienen página propia' },
        ],
      },
      {
        id: 'caso',
        nav: '¿Cuál es tu caso?',
        title: '¿Cuál es tu caso?',
        intro: 'Según el trámite que ya decidiste hacer, empieza por aquí:',
        items: [
          { text: 'Mi permiso de trabajo está por vencer', href: '/inmigracion/renovacion-permiso-trabajo', description: 'Renovación de permiso de trabajo.' },
          { text: 'Mi green card está por vencer', href: '/inmigracion/renovacion-residencia', description: 'Renovación de residencia permanente.' },
          { text: 'Mi DACA está por vencer', href: '/inmigracion/renovacion-daca', description: 'Renovación de DACA.' },
          { text: 'Ya voy a presentar una petición por un familiar', href: '/inmigracion/peticiones-familiares', description: 'Petición familiar (I-130).' },
          { text: 'Me pidieron un I-864', href: '/inmigracion/affidavit-of-support', description: 'Affidavit of Support.' },
          { text: 'Necesito traducir mi acta de nacimiento para USCIS', href: '/inmigracion/traducciones-certificadas', description: 'Traducciones con la certificación del traductor.' },
          { text: 'Voy a sacar mi pasaporte americano', href: '/inmigracion/pasaporte-americano', description: 'Formularios DS-11 y DS-82.' },
          { text: 'No sé qué trámite necesito', description: 'No lo decidimos nosotros. Habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu primera visita',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir.',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'Los documentos migratorios que ya tienes: green card, permiso de trabajo, recibos de USCIS, pasaporte' },
          { text: 'El formulario o la carta que USCIS te envió, si es el caso' },
          { text: 'Los datos que mencionan los formularios: familiares, direcciones, historial de viajes y de empleo' },
          { text: 'Los documentos que estén en otro idioma. USCIS pide su traducción al inglés' },
        ],
      },
      {
        id: 'quien',
        nav: 'Quién puede usar este servicio',
        title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que ya saben qué trámite necesitan y quieren ayuda para llenar el formulario' },
          { text: 'Quienes ya tienen sus documentos, o saben cuáles les piden' },
          { text: 'Quienes prefieren llenar sus formularios en español, con ayuda' },
          { text: 'Quienes entienden que las respuestas son suyas y firman por voluntad propia' },
          { text: 'Si no sabes qué trámite te corresponde, habla antes con un abogado de inmigración o un representante acreditado' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: 'Lo que no hacemos',
        title: 'Lo que no hacemos',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [{ text: 'No somos abogados ni damos asesoría legal.' }, { text: 'No decidimos qué trámite o formulario te corresponde ni si calificas.' }, { text: 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.' }, { text: 'No prometemos resultados, tiempos ni que te aprueben el trámite.' }, { text: 'No arreglamos situaciones migratorias: llenamos formularios con la información que tú nos das.' }],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada, sin cita. Trae tu identificación y los documentos que pide el formulario.' },
      { title: 'Llenamos el formulario con tus datos', body: 'Con la información que tú nos das, llenamos el formulario y revisamos que no falte nada.' },
      { title: 'Revisas, firmas y presentas tú', body: 'Lees todo con calma, decides cada respuesta y firmas. Tú presentas el formulario, según las instrucciones de USCIS.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Lo que más nos piden',
    heading: 'Los trámites que',
    headingAccent: 'más nos piden',
    cards: [
      {
        title: 'Petición familiar (I-130)',
        body: 'Te ayudamos a llenar el formulario con el que un familiar presenta su petición.',
        href: '/inmigracion/peticiones-familiares',
        image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
      },
      {
        title: 'Solicitud de residencia permanente',
        body: 'Te ayudamos a llenar el I-485 con tus datos.',
        href: '/inmigracion/residencia-permanente',
        image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" },
      },
      {
        title: 'Solicitud de ciudadanía americana',
        body: 'Te ayudamos a llenar el N-400 con tus datos.',
        href: '/inmigracion/ciudadania-americana',
        image: { src: imgCta, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" },
      },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      {
        q: '¿Pueden arreglarme los papeles?',
        a: 'No arreglamos situaciones migratorias ni decidimos qué trámite te corresponde: eso lo hace un abogado de inmigración o un representante acreditado por el Departamento de Justicia. Nosotros llenamos formularios con la información que tú nos das.',
      },
      {
        q: '¿Son abogados? ¿Cuándo necesito uno?',
        a: 'No somos abogados ni damos asesoría legal. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).',
      },
      {
        q: '¿Cómo sé qué formulario me toca?',
        a: 'No lo decidimos nosotros. Lo define tu trámite, la carta o el recibo que te mandó USCIS, o un abogado de inmigración o un representante acreditado. Cuando ya sabes cuál es, lo llenamos contigo.',
      },
      {
        q: '¿Cómo me cuido del fraude en inmigración?',
        a: 'Desconfía de quien promete resolver tu caso, asegura que te aprueben o te cobra por "arreglar" tus papeles. En Estados Unidos, un Notary Public no es abogado y no puede aconsejarte sobre tu caso migratorio, aunque en otros países esa persona sí lo sea. Solo los abogados y los representantes acreditados pueden asesorarte o representarte. Aquí solo llenamos formularios con tu información.',
      },
      {
        q: '¿Hablan con USCIS por mí?',
        a: 'No. No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte. Tú recibes tus avisos, los lees y decides. Si necesitas que alguien te represente, busca a un abogado de inmigración o a un representante acreditado.',
      },
      { q: '¿Necesito cita?', a: 'No. Te atendemos por orden de llegada. Trae tu identificación y los documentos que tengas. Si es urgente, llámanos antes de venir.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Immigration Form Preparation in Las Vegas | Bilingual',
  description: 'Immigration form preparation in Las Vegas: family petitions, green card, citizenship, DACA and more. Walk in, no appointment needed. We are not attorneys.',
  breadcrumbLabel: 'Immigration Form Preparation in Las Vegas',
  service: { name: 'Immigration forms', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Immigration',
    heading: 'Immigration Form Preparation',
    headingAccent: 'in Las Vegas',
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' },
    paragraphs: ['We help you fill out immigration forms with the information you give us. You decide every answer, review and sign. We fill out the form and check that no field or document on the official list is missing. Service in English and Spanish.', 'We are not attorneys and do not give legal advice: we do not decide which process applies to you, and we do not represent anyone before USCIS. We see you first come, first served, with no appointment.'],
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
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the fields and the official document list with you before you sign.' },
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
        id: 'servicios-tramites',
        nav: 'Immigration Procedures',
        title: 'Immigration Procedures',
        intro: 'Choose the process you have already decided to do. If you are not sure which one applies to you, do not guess: speak first with an immigration attorney or an accredited representative.',
        items: [
          { text: 'Family petitions', href: '/en/immigration/family-petitions', description: 'Form I-130 for a family petition' },
          { text: 'U.S. citizenship', href: '/en/immigration/us-citizenship', description: 'Form N-400 for citizenship' },
          { text: 'DACA renewal', href: '/en/immigration/daca-renewal', description: 'We help you fill out your DACA renewal' },
          { text: 'Permanent residency', href: '/en/immigration/permanent-residency', description: 'Form I-485 for permanent residency (green card)' },
          { text: 'Residency renewal', href: '/en/immigration/residency-renewal', description: 'Form I-90 to renew or replace your 10-year card' },
          { text: 'Work permit application', href: '/en/immigration/work-permit', description: 'Form I-765 for a work permit (EAD)' },
          { text: 'Work permit renewal', href: '/en/immigration/work-permit-renewal', description: 'Form I-765 to renew your work permit' },
          { text: 'Asylum application', href: '/en/immigration/asylum', description: 'Form I-589 for asylum' },
        ],
      },
      {
        id: 'servicios-documentos',
        nav: 'Documents & Immigration Support',
        title: 'Documents & Immigration Support',
        items: [
          { text: 'U.S. passport', href: '/en/immigration/us-passport', description: 'Forms DS-11 and DS-82 for a U.S. passport' },
          { text: 'Foreign passport', href: '/en/immigration/foreign-passport', description: 'Forms and requirements for your home country passport, issued by your consulate' },
          { text: 'Social Security card', href: '/en/immigration/social-security-card', description: 'Form SS-5: first card, replacement or name change' },
          { text: 'Affidavit of Support (I-864)', href: '/en/immigration/affidavit-of-support', description: 'Forms I-864 and I-864A for financial sponsorship' },
          { text: 'Good moral character letters', href: '/en/immigration/good-moral-letter', description: 'A format and a review of your good moral character letter' },
          { text: 'Certified translations', href: '/en/immigration/certified-translations', description: "Translations with the translator's certification" },
          { text: 'Other immigration forms', href: '/en/immigration/immigration-forms', description: 'Help with USCIS forms that do not have their own page' },
        ],
      },
      {
        id: 'caso',
        nav: 'What is your situation?',
        title: 'What is your situation?',
        intro: 'Depending on the process you have already decided to do, start here:',
        items: [
          { text: 'My work permit is about to expire', href: '/en/immigration/work-permit-renewal', description: 'Work permit renewal.' },
          { text: 'My green card is about to expire', href: '/en/immigration/residency-renewal', description: 'Residency renewal.' },
          { text: 'My DACA is about to expire', href: '/en/immigration/daca-renewal', description: 'DACA renewal.' },
          { text: 'I am about to file a petition for a relative', href: '/en/immigration/family-petitions', description: 'Family petition (I-130).' },
          { text: 'I was asked for an I-864', href: '/en/immigration/affidavit-of-support', description: 'Affidavit of Support.' },
          { text: 'I need to translate my birth certificate for USCIS', href: '/en/immigration/certified-translations', description: "Translations with the translator's certification." },
          { text: 'I am going to get my U.S. passport', href: '/en/immigration/us-passport', description: 'Forms DS-11 and DS-82.' },
          { text: 'I do not know which process I need', description: 'We do not decide that. Speak first with an immigration attorney or a representative accredited by the Department of Justice.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your first visit',
        intro: 'If you are missing something on this list, call us before you come.',
        items: [
          { text: 'A valid photo ID' },
          { text: 'The immigration documents you already have: green card, work permit, USCIS receipts, passport' },
          { text: 'The form or the letter USCIS sent you, if that applies' },
          { text: 'The details the forms mention: relatives, addresses, travel and employment history' },
          { text: 'Any document in another language. USCIS asks for an English translation' },
        ],
      },
      {
        id: 'quien',
        nav: 'Who can use this service',
        title: 'Who can use this service',
        items: [
          { text: 'People who already know which process they need and want help filling out the form' },
          { text: 'People who already have their documents, or know which ones they are asked for' },
          { text: 'People who prefer to fill out their forms with help, in English or Spanish' },
          { text: 'People who understand that the answers are their own and who sign voluntarily' },
          { text: 'If you do not know which process applies to you, speak first with an immigration attorney or an accredited representative' },
        ],
      },
      {
        id: 'no-hacemos',
        nav: "What we don't do",
        title: "What we don't do",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [{ text: 'We are not attorneys and do not give legal advice.' }, { text: 'We do not decide which process or form is right for you, or whether you qualify.' }, { text: 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.' }, { text: 'We do not promise results, timelines or that your application will be approved.' }, { text: 'We do not fix immigration situations: we fill out forms with the information you give us.' }],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Arrive with your documents', body: 'No appointment needed: we see you first come, first served. Bring your ID and the documents the form asks for.' },
      { title: 'We fill out the form with your details', body: 'With the information you give us, we fill out the form and check that nothing is missing.' },
      { title: 'You review, sign and file it yourself', body: 'You read everything calmly, decide every answer and sign. You file the form yourself, following the USCIS instructions.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Most requested',
    heading: 'The services',
    headingAccent: 'we get asked for most',
    cards: [
      {
        title: 'Family petition (I-130)',
        body: 'We help you fill out the form a relative files to submit their petition.',
        href: '/en/immigration/family-petitions',
        image: { src: imgDocumentos, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
      },
      {
        title: 'Permanent residency application',
        body: 'We help you fill out the I-485 with your details.',
        href: '/en/immigration/permanent-residency',
        image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the sign for taxes and notary public services on the glass" },
      },
      {
        title: 'U.S. citizenship application',
        body: 'We help you fill out the N-400 with your details.',
        href: '/en/immigration/us-citizenship',
        image: { src: imgCta, alt: "Data's & Multiservices advisor in a gray suit sitting at his desk in the office" },
      },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      {
        q: 'Can you fix my immigration papers?',
        a: 'We do not fix immigration situations or decide which process applies to you: an immigration attorney or a representative accredited by the Department of Justice does that. We fill out forms with the information you give us.',
      },
      {
        q: 'Are you attorneys? When do I need one?',
        a: 'We are not attorneys and do not give legal advice. If you are not sure which process applies to you, or if you have a criminal record, a removal order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir).',
      },
      {
        q: 'How do I know which form I need?',
        a: 'We do not decide that. It is set by your process, the letter or receipt USCIS sent you, or an immigration attorney or an accredited representative. Once you know which one it is, we fill it out with you.',
      },
      {
        q: 'How do I protect myself from immigration fraud?',
        a: 'Be wary of anyone who promises to solve your case, assures you of an approval or charges you to "fix" your papers. In the United States, a notary public is not an attorney and cannot advise you on your immigration case, even though in other countries that person may be one. Only attorneys and accredited representatives can advise or represent you. Here we only fill out forms with your information.',
      },
      {
        q: 'Do you speak with USCIS for me?',
        a: 'No. We do not speak with USCIS for you or represent you before USCIS, a consulate or a court. You receive your notices, read them and decide. If you need someone to represent you, look for an immigration attorney or an accredited representative.',
      },
      { q: 'Do I need an appointment?', a: 'No. We see you first come, first served. Bring your ID and the documents you have. If it is urgent, call us before you come.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
