import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgCta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: 'Petición Familiar I-130 en Español | Las Vegas',
  description: 'Te ayudamos a llenar el formulario I-130 de petición familiar con tus datos, en español, en Las Vegas. No somos abogados ni damos asesoría legal.',
  breadcrumbLabel: 'Petición Familiar (I-130) en Las Vegas',
  service: { name: 'Petición familiar (I-130)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Inmigración',
    heading: 'Petición Familiar (I-130)',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: ['El I-130 es el formulario que usa USCIS para que quien lo presenta demuestre su parentesco con un familiar que quiere inmigrar. Si ya decidiste presentarlo, te ayudamos a llenarlo con la información que tú nos das, en español.', 'Tú decides cada respuesta, revisas todo y lo firmas. No somos abogados: no te decimos quién puede pedir a quién ni qué categoría te corresponde.'],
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
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y la lista oficial de documentos contigo, para que no quede nada vacío.' },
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
          { text: 'Te ayudamos a llenar el formulario I-130 con tus datos y los de tu familiar' },
          { text: 'Los formularios que acompañan al I-130 según sus propias instrucciones, como el I-130A para un cónyuge. Las instrucciones de USCIS dicen cuáles aplican' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta y firmas tu formulario' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué necesitas traer',
        intro: 'La lista oficial está en las instrucciones del I-130. En general:',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'La prueba de tu estatus como peticionario. Las instrucciones del I-130 dicen cuál pide USCIS' },
          { text: 'El acta de nacimiento o de matrimonio que muestre el parentesco con tu familiar' },
          { text: 'Los datos de tu familiar: nombre completo, fecha y lugar de nacimiento y direcciones' },
          { text: 'Traducción de tus documentos para USCIS', href: '/inmigracion/traducciones-certificadas', description: 'USCIS pide la traducción completa al inglés de los documentos que estén en otro idioma.' },
        ],
      },
      {
        id: 'quien',
        nav: 'Quién puede usar este servicio',
        title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que ya decidieron presentar una petición por un familiar' },
          { text: 'Quienes ya saben qué formulario van a presentar' },
          { text: 'Quienes prefieren llenar el formulario en español, con ayuda' },
          { text: 'Si no estás seguro de a quién puedes pedir o con qué categoría, habla antes con un abogado de inmigración o un representante acreditado' },
        ],
      },
      {
        id: 'formularios',
        nav: 'Formularios que acompañan',
        title: 'El I-130 y los formularios que lo acompañan',
        intro: 'Cada petición pide documentos distintos según el parentesco. Esto es lo que dice USCIS:',
        items: [
          { text: 'Cada familiar que se pide lleva su propio I-130, según las instrucciones de USCIS' },
          { text: 'Para un cónyuge, las instrucciones piden además el I-130A' },
          { text: 'La lista de pruebas que pide USCIS está en las instrucciones del formulario' },
          { text: 'Las tarifas del gobierno están en uscis.gov' },
        ],
      },
      {
        id: 'despues',
        nav: 'Después de presentarlo',
        title: 'Después de presentar tu petición',
        items: [
          { text: 'USCIS te manda avisos por correo. Léelos con atención y respóndelos dentro del plazo que indiquen' },
          { text: 'USCIS decide los tiempos de cada petición. Revisa tu estado en uscis.gov' },
          { text: 'Si USCIS te pide más información, habla con un abogado de inmigración o un representante acreditado antes de contestar' },
          { text: 'Solicitud de residencia permanente', href: '/inmigracion/residencia-permanente', description: 'La solicitud de residencia de tu familiar es otro trámite, con su propia página.' },
        ],
      },
      {
        id: 'no-cubre',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [{ text: 'No somos abogados ni damos asesoría legal.' }, { text: 'No decidimos qué trámite o formulario te corresponde ni si calificas.' }, { text: 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.' }, { text: 'No prometemos resultados, tiempos ni que te aprueben el trámite.' }, { text: 'No decidimos si puedes pedir a tu familiar ni cuál categoría te corresponde.' }],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada, sin cita. Trae tu identificación y los documentos que pide el formulario.' },
      {
        title: 'Llenamos el formulario con tus datos',
        body: 'Llenamos el I-130 con la información que tú nos das, y los formularios que lo acompañan según las instrucciones. Si falta algo, te lo decimos.',
      },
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
        title: 'Affidavit of Support (I-864)',
        body: 'Formulario de patrocinio económico que USCIS o el consulado pueden pedir.',
        href: '/inmigracion/affidavit-of-support',
        image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
      },
      {
        title: 'Solicitud de residencia permanente',
        body: 'Formulario I-485 de residencia, un trámite aparte de la petición.',
        href: '/inmigracion/residencia-permanente',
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
        q: '¿Qué es el I-130 y quién lo presenta?',
        a: 'Es el formulario con el que USCIS recibe una petición por un familiar. Lo presenta el ciudadano o el residente permanente que pide a su familiar. Para saber quién puede pedir a quién, lee las instrucciones del formulario en uscis.gov o consúltalo con un abogado de inmigración.',
      },
      {
        q: '¿Qué documentos suelen pedir?',
        a: 'La prueba de tu estatus, actas que muestren el parentesco y, si están en otro idioma, su traducción al inglés. La lista oficial está en las instrucciones del I-130. Trae lo que tengas y lo comparamos con esa lista.',
      },
      { q: '¿Pueden decirme cuánto tarda?', a: 'No. USCIS decide los tiempos y cambian. Revisa los tiempos vigentes en uscis.gov. No prometemos plazos.' },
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
  title: 'Family Petition I-130 Form Help | Las Vegas',
  description: 'We help you fill out Form I-130 for a family petition with the details you give us, in Las Vegas. Not attorneys: no legal advice.',
  breadcrumbLabel: 'Family Petition (I-130) Form Help in Las Vegas',
  service: { name: 'Family petition (I-130)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Immigration',
    heading: 'Family Petition (I-130)',
    headingAccent: 'Form Help in Las Vegas',
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' },
    paragraphs: ['Form I-130 is the form USCIS uses so the person filing it can show their family relationship to a relative who wants to immigrate. If you have already decided to file it, we help you fill it out with the information you give us. Service in English and Spanish.', 'You decide every answer, review everything and sign it. We are not attorneys: we do not tell you who can petition for whom or which category applies to you.'],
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
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the fields and the official document list with you, so nothing is left blank.' },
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
          { text: "We help you fill out Form I-130 with your details and your relative's" },
          { text: 'The forms that go with the I-130 according to its own instructions, such as Form I-130A for a spouse. The USCIS instructions say which ones apply' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer and sign your form' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What you need to bring',
        intro: 'The official list is in the I-130 instructions. In general:',
        items: [
          { text: 'A valid photo ID' },
          { text: 'Proof of your status as the petitioner. The I-130 instructions say which proof USCIS asks for' },
          { text: 'The birth or marriage certificate that shows your relationship to your relative' },
          { text: "Your relative's details: full name, date and place of birth, and addresses" },
          { text: 'Translation of your documents for USCIS', href: '/en/immigration/certified-translations', description: 'USCIS asks for a complete English translation of any document in another language.' },
        ],
      },
      {
        id: 'quien',
        nav: 'Who can use this service',
        title: 'Who can use this service',
        items: [
          { text: 'People who have already decided to file a petition for a relative' },
          { text: 'People who already know which form they will file' },
          { text: 'People who prefer to fill out the form with help, in English or Spanish' },
          { text: 'If you are not sure whom you can petition for or under which category, speak first with an immigration attorney or an accredited representative' },
        ],
      },
      {
        id: 'formularios',
        nav: 'Accompanying forms',
        title: 'The I-130 and the forms that go with it',
        intro: 'Each petition asks for different documents depending on the relationship. This is what USCIS says:',
        items: [
          { text: 'Each relative you petition for gets their own I-130, according to the USCIS instructions' },
          { text: 'For a spouse, the instructions also ask for Form I-130A' },
          { text: 'The list of evidence USCIS asks for is in the form instructions' },
          { text: 'Government fees are listed at uscis.gov' },
        ],
      },
      {
        id: 'despues',
        nav: 'After you file',
        title: 'After you file your petition',
        items: [
          { text: 'USCIS sends you notices by mail. Read them carefully and answer them within the deadline they give' },
          { text: 'USCIS decides the processing time for each petition. Check your status at uscis.gov' },
          { text: 'If USCIS asks you for more information, speak with an immigration attorney or an accredited representative before you answer' },
          { text: 'Permanent residency application', href: '/en/immigration/permanent-residency', description: "Your relative's residency application is a separate process, with its own page." },
        ],
      },
      {
        id: 'no-cubre',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [{ text: 'We are not attorneys and do not give legal advice.' }, { text: 'We do not decide which process or form is right for you, or whether you qualify.' }, { text: 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.' }, { text: 'We do not promise results, timelines or that your application will be approved.' }, { text: 'We do not decide whether you can petition for your relative or which category applies to you.' }],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Arrive with your documents', body: 'No appointment needed: we see you first come, first served. Bring your ID and the documents the form asks for.' },
      {
        title: 'We fill out the form with your details',
        body: 'We fill out the I-130 with the information you give us, plus the forms that go with it according to the instructions. If something is missing, we tell you.',
      },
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
        title: 'Affidavit of Support (I-864)',
        body: 'The financial sponsorship form USCIS or the consulate may ask for.',
        href: '/en/immigration/affidavit-of-support',
        image: { src: imgDocumentos, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
      },
      {
        title: 'Permanent residency application',
        body: 'Form I-485 for residency, a separate process from the petition.',
        href: '/en/immigration/permanent-residency',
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
        q: 'What is the I-130 and who files it?',
        a: 'It is the form USCIS uses to receive a petition for a relative. It is filed by the citizen or permanent resident who petitions for their relative. To know who can petition for whom, read the form instructions at uscis.gov or review it with an immigration attorney.',
      },
      {
        q: 'What documents are usually required?',
        a: 'Proof of your status, birth or marriage certificates that show the relationship and, if they are in another language, an English translation. The official list is in the I-130 instructions. Bring what you have and we compare it with that list.',
      },
      { q: 'Can you tell me how long it takes?', a: 'No. USCIS decides processing times and they change. Check the current times at uscis.gov. We do not promise timelines.' },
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
