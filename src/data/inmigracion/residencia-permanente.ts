import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgCta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: 'Solicitud de Green Card en Español | Las Vegas',
  description: 'Te ayudamos a llenar los formularios de tu solicitud de residencia permanente (green card) con tus datos, en español, en Las Vegas. No somos abogados.',
  breadcrumbLabel: 'Solicitud de Residencia Permanente (Green Card) en Las Vegas',
  service: { name: 'Solicitud de residencia permanente (green card)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Inmigración',
    heading: 'Solicitud de Residencia Permanente (Green Card)',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: ['El I-485 es el formulario que se usa para pedir la residencia permanente desde Estados Unidos, lo que USCIS llama ajuste de estatus. Si ya sabes que lo vas a presentar, te ayudamos a llenarlo con tus datos, en español.', 'Tú decides cada respuesta, revisas todo y firmas. No somos abogados: no elegimos tu vía migratoria ni te decimos si tienes derecho a la residencia.'],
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
        id: 'incluye',
        nav: 'Qué incluye',
        title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a llenar el I-485 con tus datos, y los formularios que lo acompañan según las instrucciones de USCIS' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta y firmas tu formulario' },
          { text: 'Traducción de tus documentos para USCIS', href: '/inmigracion/traducciones-certificadas', description: 'USCIS pide la traducción completa al inglés de los documentos que estén en otro idioma.' },
          { text: 'Tarjeta de Social Security', href: '/inmigracion/tarjeta-social-security', description: 'Si necesitas tu tarjeta, tiene su propia página.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué necesitas traer',
        intro: 'La lista oficial está en las instrucciones del I-485. En general:',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'Tu pasaporte y los documentos migratorios que ya tienes' },
          { text: 'El recibo o la aprobación de USCIS de tu petición, si ya la tienes' },
          { text: 'Actas de nacimiento y de matrimonio, según pida el formulario' },
          { text: 'Los datos que pide el formulario: domicilios, empleos y viajes' },
        ],
      },
      {
        id: 'quien',
        nav: 'Quién puede usar este servicio',
        title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que ya saben que van a pedir la residencia desde Estados Unidos' },
          { text: 'Quienes ya tienen definida su base para pedirla, por ejemplo una petición familiar' },
          { text: 'Quienes prefieren llenar los formularios en español, con ayuda' },
          { text: 'Si no sabes si puedes pedirla, habla antes con un abogado de inmigración o un representante acreditado' },
        ],
      },
      {
        id: 'renovar',
        nav: '¿Ya tienes tu green card?',
        title: '¿Ya tienes tu green card?',
        intro: 'Esta página es para pedir la residencia por primera vez. Si ya la tienes, ve a la página que corresponde.',
        items: [
          { text: 'Renovación de residencia permanente', href: '/inmigracion/renovacion-residencia', description: 'Si tu tarjeta está por vencer, vencida, perdida o dañada.' },
          { text: 'Petición familiar (I-130)', href: '/inmigracion/peticiones-familiares', description: 'Si lo que necesitas es que un familiar presente su petición.' },
          { text: 'Elegir entre pedir la residencia desde Estados Unidos o desde un consulado es una decisión legal. La toma un abogado de inmigración o un representante acreditado, no nosotros' },
        ],
      },
      {
        id: 'patrocinio',
        nav: 'Patrocinio económico',
        title: 'Si te piden un patrocinador',
        items: [
          { text: 'En algunos trámites, USCIS pide el I-864, un formulario en el que el patrocinador se compromete a apoyar económicamente a su familiar' },
          { text: 'Affidavit of Support (I-864)', href: '/inmigracion/affidavit-of-support', description: 'Te ayudamos a llenar el I-864 con tus datos.' },
          { text: 'USCIS decide cuándo hace falta. Lo dicen las instrucciones del formulario' },
          { text: 'Las tarifas del gobierno están en uscis.gov' },
        ],
      },
      {
        id: 'no-cubre',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [{ text: 'No somos abogados ni damos asesoría legal.' }, { text: 'No decidimos qué trámite o formulario te corresponde ni si calificas.' }, { text: 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.' }, { text: 'No prometemos resultados, tiempos ni que te aprueben el trámite.' }, { text: 'No elegimos tu vía migratoria ni decimos si tienes derecho a la residencia.' }],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada, sin cita. Trae tu identificación y los documentos que pide el formulario.' },
      { title: 'Llenamos el I-485 con tus datos', body: 'Llenamos el I-485 y los formularios que lo acompañan con los datos que tú nos das.' },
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
        body: 'Formulario de patrocinio económico que USCIS puede pedir.',
        href: '/inmigracion/affidavit-of-support',
        image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
      },
      {
        title: 'Petición familiar (I-130)',
        body: 'El formulario con el que un familiar presenta su petición.',
        href: '/inmigracion/peticiones-familiares',
        image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" },
      },
      {
        title: 'Tarjeta de Social Security',
        body: 'Formulario SS-5 para primera vez, duplicado o cambio de nombre.',
        href: '/inmigracion/tarjeta-social-security',
        image: { src: imgCta, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" },
      },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      {
        q: '¿Es lo mismo que renovar mi green card?',
        a: 'No. Esta página es para pedir la residencia por primera vez. Para renovar o reemplazar una tarjeta de 10 años se usa el I-90, que tiene su propia página: Renovación de residencia permanente.',
      },
      {
        q: '¿Qué documentos suelen pedir?',
        a: 'Identificación, documentos migratorios, actas y la prueba de tu petición, según tu caso. La lista oficial está en las instrucciones del I-485. Trae lo que tengas y lo comparamos con esa lista.',
      },
      {
        q: '¿Qué es el affidavit of support (I-864)?',
        a: 'Es un formulario de USCIS en el que el patrocinador se compromete a apoyar económicamente a su familiar. USCIS decide cuándo lo pide. Te ayudamos a llenarlo en su propia página.',
      },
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
  title: 'Green Card Application Form Help | Las Vegas',
  description: 'We help you fill out your green card (permanent residency) application forms with the details you give us, in Las Vegas. We are not attorneys.',
  breadcrumbLabel: 'Green Card Application Form Help in Las Vegas',
  service: { name: 'Permanent residency application (green card)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Immigration',
    heading: 'Green Card Application',
    headingAccent: 'Form Help in Las Vegas',
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' },
    paragraphs: ['Form I-485 is the form used to apply for permanent residency from inside the United States, which USCIS calls adjustment of status. If you already know you will file it, we help you fill it out with your details. Service in English and Spanish.', 'You decide every answer, review everything and sign. We are not attorneys: we do not choose your immigration path or tell you whether you are entitled to residency.'],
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
        id: 'incluye',
        nav: "What's included",
        title: "What's included in this service",
        items: [
          { text: 'We help you fill out Form I-485 with your details, plus the forms that go with it according to the USCIS instructions' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer and sign your form' },
          { text: 'Translation of your documents for USCIS', href: '/en/immigration/certified-translations', description: 'USCIS asks for a complete English translation of any document in another language.' },
          { text: 'Social Security card', href: '/en/immigration/social-security-card', description: 'If you need your card, it has its own page.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What you need to bring',
        intro: 'The official list is in the I-485 instructions. In general:',
        items: [
          { text: 'A valid photo ID' },
          { text: 'Your passport and the immigration documents you already have' },
          { text: 'The USCIS receipt or approval for your petition, if you already have it' },
          { text: 'Birth certificates and marriage certificates, as the form asks' },
          { text: 'The details the form asks for: addresses, jobs and trips' },
        ],
      },
      {
        id: 'quien',
        nav: 'Who can use this service',
        title: 'Who can use this service',
        items: [
          { text: 'People who already know they will apply for residency from inside the United States' },
          { text: 'People who already have a basis to apply, for example a family petition' },
          { text: 'People who prefer to fill out the forms with help, in English or Spanish' },
          { text: 'If you do not know whether you can apply, speak first with an immigration attorney or an accredited representative' },
        ],
      },
      {
        id: 'renovar',
        nav: 'Already have a green card?',
        title: 'Already have a green card?',
        intro: 'This page is for applying for residency for the first time. If you already have it, go to the right page.',
        items: [
          { text: 'Residency renewal', href: '/en/immigration/residency-renewal', description: 'If your card is about to expire, expired, lost or damaged.' },
          { text: 'Family petition (I-130)', href: '/en/immigration/family-petitions', description: 'If what you need is for a relative to file their petition.' },
          { text: 'Choosing between applying from inside the United States or through a consulate is a legal decision. An immigration attorney or an accredited representative makes it, not us' },
        ],
      },
      {
        id: 'patrocinio',
        nav: 'Financial sponsorship',
        title: 'If you are asked for a sponsor',
        items: [
          { text: 'In some processes, USCIS asks for Form I-864, in which the sponsor commits to support a relative financially' },
          { text: 'Affidavit of Support (I-864)', href: '/en/immigration/affidavit-of-support', description: 'We help you fill out the I-864 with your details.' },
          { text: 'USCIS decides when it is needed. The form instructions say so' },
          { text: 'Government fees are listed at uscis.gov' },
        ],
      },
      {
        id: 'no-cubre',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [{ text: 'We are not attorneys and do not give legal advice.' }, { text: 'We do not decide which process or form is right for you, or whether you qualify.' }, { text: 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.' }, { text: 'We do not promise results, timelines or that your application will be approved.' }, { text: 'We do not choose your immigration path or say whether you are entitled to residency.' }],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Arrive with your documents', body: 'No appointment needed: we see you first come, first served. Bring your ID and the documents the form asks for.' },
      { title: 'We fill out the I-485 with your details', body: 'We fill out the I-485 and the forms that go with it with the details you give us.' },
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
        body: 'The financial sponsorship form USCIS may ask for.',
        href: '/en/immigration/affidavit-of-support',
        image: { src: imgDocumentos, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
      },
      {
        title: 'Family petition (I-130)',
        body: 'The form a relative files to submit their petition.',
        href: '/en/immigration/family-petitions',
        image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the sign for taxes and notary public services on the glass" },
      },
      {
        title: 'Social Security card',
        body: 'Form SS-5 for a first card, a replacement or a name change.',
        href: '/en/immigration/social-security-card',
        image: { src: imgCta, alt: "Data's & Multiservices advisor in a gray suit sitting at his desk in the office" },
      },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      {
        q: 'Is this the same as renewing my green card?',
        a: 'No. This page is for applying for residency for the first time. To renew or replace a 10-year card, the form is the I-90, which has its own page: Residency renewal.',
      },
      {
        q: 'What documents are usually required?',
        a: 'ID, immigration documents, birth and marriage records and proof of your petition, depending on your situation. The official list is in the I-485 instructions. Bring what you have and we compare it with that list.',
      },
      {
        q: 'What is the affidavit of support (I-864)?',
        a: 'It is a USCIS form in which the sponsor commits to support a relative financially. USCIS decides when it asks for it. We help you fill it out on its own page.',
      },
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
