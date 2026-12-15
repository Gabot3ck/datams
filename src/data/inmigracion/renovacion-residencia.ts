import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/inmigracion/datamultiservices-inmigracion-renovacion-residencia-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgCta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: 'Renovar Green Card I-90 en Español | Las Vegas',
  description: 'Te ayudamos a llenar el formulario I-90 para renovar o reemplazar tu green card de 10 años, en español, en Las Vegas. No somos abogados.',
  breadcrumbLabel: 'Renovación de Residencia Permanente (I-90) en Las Vegas',
  service: { name: 'Renovación de residencia permanente (I-90)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Inmigración',
    heading: 'Renovación de Residencia Permanente (I-90)',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Mujer con un recordatorio en el celular y una carpeta en una lavandería' },
    paragraphs: ['El I-90 es el formulario de USCIS para renovar o reemplazar tu tarjeta de residente permanente de 10 años: por vencer, vencida, perdida o dañada. Si ya decidiste presentarlo, te ayudamos a llenarlo con tus datos, en español.', 'Según el plazo oficial de USCIS, puedes renovarla desde 6 meses antes de que venza. Tú decides cada respuesta y firmas. No somos abogados ni damos asesoría legal.'],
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
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y los documentos de la lista oficial contigo antes de que firmes.' },
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Un precio por trámite, que te decimos antes de empezar. La tarifa de USCIS va aparte.' },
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
          { text: 'Te ayudamos a llenar el I-90 con tus datos' },
          { text: 'Los motivos del formulario son los que describe USCIS: tarjeta por vencer o vencida, perdida, robada o dañada. Tú indicas cuál es el tuyo' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta y firmas tu formulario' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué necesitas traer',
        intro: 'Las instrucciones del I-90 dicen qué aplica según tu motivo. En general:',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'Tu green card actual, si la tienes' },
          { text: 'Tu pasaporte u otro documento que pida el formulario' },
          { text: 'Los datos que pide el formulario: nombre, fecha de nacimiento, domicilio y número de registro de extranjero (A-Number)' },
          { text: 'Si cambió tu nombre, el documento que lo muestra' },
        ],
      },
      {
        id: 'quien',
        nav: 'Quién puede usar este servicio',
        title: 'Quién puede usar este servicio',
        items: [
          { text: 'Residentes permanentes con tarjeta de 10 años que quieren renovarla o reemplazarla' },
          { text: 'Quienes ya saben que van a presentar el I-90' },
          { text: 'Quienes prefieren llenar el formulario en español, con ayuda' },
          { text: 'Si tu tarjeta es de 2 años (residencia condicional) y está por vencer, el trámite no es el I-90: lee la sección siguiente' },
        ],
      },
      {
        id: 'plazo',
        nav: 'Plazo y tipo de tarjeta',
        title: 'Plazo oficial y tipo de tarjeta',
        intro: 'Mira qué dice tu tarjeta antes de presentar el formulario.',
        items: [
          { text: 'El plazo oficial de USCIS para renovar la tarjeta de 10 años es desde 6 meses antes de que venza' },
          { text: 'Te recomendamos venir 5 meses antes, para renovarla a tiempo' },
          { text: 'La tarjeta de 2 años es una residencia condicional. No se renueva con el I-90: tiene otro trámite, el I-751, que se presenta dentro de los 90 días antes del vencimiento' },
          { text: 'El I-751 lo llenamos aparte, en otros formularios migratorios. Si te divorciaste o tienes dudas sobre tu caso, habla antes con un abogado de inmigración o un representante acreditado', href: '/inmigracion/formularios-inmigracion' },
          { text: 'Las tarifas del gobierno están en uscis.gov' },
        ],
      },
      {
        id: 'viajes',
        nav: 'Viajes y ciudadanía',
        title: 'Viajes y ciudadanía',
        items: [
          { text: 'Si puedes viajar mientras USCIS procesa tu I-90 es una pregunta para USCIS o para un abogado de inmigración. No la respondemos' },
          { text: 'USCIS decide los tiempos. Revisa tu estado en uscis.gov' },
          { text: 'Solicitud de ciudadanía americana', href: '/inmigracion/ciudadania-americana', description: 'Renovar tu green card no te hace ciudadano. La ciudadanía es otro trámite.' },
          { text: 'Solicitud de residencia permanente', href: '/inmigracion/residencia-permanente', description: '¿Es tu primera vez pidiendo la residencia? Ve a esta página.' },
        ],
      },
      {
        id: 'no-cubre',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [{ text: 'No somos abogados ni damos asesoría legal.' }, { text: 'No decidimos qué trámite o formulario te corresponde ni si calificas.' }, { text: 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.' }, { text: 'No prometemos resultados, tiempos ni que te aprueben el trámite.' }, { text: 'No decidimos si debes renovar, reemplazar o hacer otro trámite.' }],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada, sin cita. Trae tu identificación y los documentos que pide el formulario.' },
      { title: 'Llenamos el I-90 con tus datos', body: 'Llenamos el I-90 con tus datos y el motivo que tú nos indicas.' },
      { title: 'Revisas cada respuesta', body: 'Lees todo con calma. Tú decides cada respuesta y corriges lo que haga falta. Nosotros no cambiamos tus datos.' },
      {
        title: 'Firmas y lo enviamos a USCIS',
        body: 'Firmas tu formulario y nosotros lo enviamos por correo a USCIS, según sus instrucciones. Te damos una copia y el comprobante de envío, y USCIS te escribe a ti. Firmamos la sección de preparador, si el formulario la tiene. La tarifa de USCIS va aparte y la pagas tú.',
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
        title: 'Solicitud de residencia permanente',
        body: 'Si es tu primera vez pidiendo la residencia, ve aquí.',
        href: '/inmigracion/residencia-permanente',
        image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
      },
      {
        title: 'Solicitud de ciudadanía americana',
        body: 'Formulario N-400, para quien ya decidió naturalizarse.',
        href: '/inmigracion/ciudadania-americana',
        image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" },
      },
      {
        title: 'Otros formularios de inmigración',
        body: 'Formularios de USCIS que no tienen página propia.',
        href: '/inmigracion/formularios-inmigracion',
        image: { src: imgCta, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" },
      },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    items: [
      { q: '¿Cuándo puedo renovar?', a: 'El plazo oficial de USCIS es desde 6 meses antes de que venza tu tarjeta de 10 años. Te recomendamos venir 5 meses antes, para renovarla a tiempo. USCIS decide los tiempos: revisa las reglas vigentes en uscis.gov.' },
      {
        q: '¿Mi tarjeta es de 2 o de 10 años, y por qué importa?',
        a: 'Lo dice tu tarjeta. La de 10 años se renueva con el I-90. La de 2 años es una residencia condicional y no se renueva con el I-90: tiene otro trámite, el I-751, que se presenta dentro de los 90 días antes del vencimiento. Esta página no cubre el I-751: lo llenamos aparte, en otros formularios migratorios.',
      },
      { q: '¿Qué pasa si se me perdió?', a: 'El formulario es el mismo, el I-90, con otro motivo. Tú indicas el motivo y nosotros llenamos el formulario con tus datos.' },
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
  title: 'Green Card Renewal I-90 Form Help | Las Vegas',
  description: 'We help you fill out Form I-90 to renew or replace a 10-year green card, in Las Vegas. USCIS decides each case. We are not attorneys.',
  breadcrumbLabel: 'Green Card Renewal (I-90) Form Help in Las Vegas',
  service: { name: 'Green card renewal (I-90)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Immigration',
    heading: 'Green Card Renewal (I-90)',
    headingAccent: 'Form Help in Las Vegas',
    image: { src: heroImg, alt: 'Woman with a phone reminder and a folder at a laundromat' },
    paragraphs: ['Form I-90 is the USCIS form to renew or replace your 10-year permanent resident card: about to expire, expired, lost or damaged. If you have already decided to file it, we help you fill it out with your details. Service in English and Spanish.', 'Under the official USCIS window, you can renew starting 6 months before the card expires. You decide every answer and sign. We are not attorneys and do not give legal advice.'],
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
      { icon: 'price', title: 'Clear price before we start', body: 'One price per process, which we tell you before we start. The USCIS fee is separate.' },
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
          { text: 'We help you fill out Form I-90 with your details' },
          { text: 'The reasons on the form are the ones USCIS describes: card about to expire or expired, lost, stolen or damaged. You tell us which one is yours' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer and sign your form' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What you need to bring',
        intro: 'The I-90 instructions say what applies for your reason. In general:',
        items: [
          { text: 'A valid photo ID' },
          { text: 'Your current green card, if you have it' },
          { text: 'Your passport or another document the form asks for' },
          { text: 'The details the form asks for: name, date of birth, address and Alien Registration Number (A-Number)' },
          { text: 'If your name changed, the document that shows it' },
        ],
      },
      {
        id: 'quien',
        nav: 'Who can use this service',
        title: 'Who can use this service',
        items: [
          { text: 'Permanent residents with a 10-year card who want to renew or replace it' },
          { text: 'People who already know they will file the I-90' },
          { text: 'People who prefer to fill out the form with help, in English or Spanish' },
          { text: 'If your card is a 2-year card (conditional residence) and it is about to expire, the process is not the I-90: read the next section' },
        ],
      },
      {
        id: 'plazo',
        nav: 'Window and card type',
        title: 'Official window and card type',
        intro: 'Check what your card says before you file the form.',
        items: [
          { text: 'The official USCIS window to renew the 10-year card is starting 6 months before it expires' },
          { text: 'We recommend coming in 5 months before, so you renew on time' },
          { text: 'The 2-year card is conditional residence. It is not renewed with the I-90: it has a different process, Form I-751, filed within the 90 days before it expires' },
          { text: 'We fill out the I-751 separately, under other immigration forms. If you divorced or have questions about your case, speak first with an immigration attorney or an accredited representative', href: '/en/immigration/immigration-forms' },
          { text: 'Government fees are listed at uscis.gov' },
        ],
      },
      {
        id: 'viajes',
        nav: 'Travel and citizenship',
        title: 'Travel and citizenship',
        items: [
          { text: 'Whether you can travel while USCIS processes your I-90 is a question for USCIS or for an immigration attorney. We do not answer it' },
          { text: 'USCIS decides the processing time. Check your status at uscis.gov' },
          { text: 'U.S. citizenship application', href: '/en/immigration/us-citizenship', description: 'Renewing your green card does not make you a citizen. Citizenship is a separate process.' },
          { text: 'Permanent residency application', href: '/en/immigration/permanent-residency', description: 'Is this your first time applying for residency? Go to this page.' },
        ],
      },
      {
        id: 'no-cubre',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [{ text: 'We are not attorneys and do not give legal advice.' }, { text: 'We do not decide which process or form is right for you, or whether you qualify.' }, { text: 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.' }, { text: 'We do not promise results, timelines or that your application will be approved.' }, { text: 'We do not decide whether you should renew, replace or file something else.' }],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Arrive with your documents', body: 'No appointment needed: we see you first come, first served. Bring your ID and the documents the form asks for.' },
      { title: 'We fill out the I-90 with your details', body: 'We fill out the I-90 with your details and the reason you tell us.' },
      { title: 'You review every answer', body: 'You read everything calmly. You decide every answer and fix whatever needs fixing. We do not change your information.' },
      { title: 'You sign and we mail it to USCIS', body: 'You sign your form and we mail it to USCIS, following its instructions. We give you a copy and the mailing receipt, and USCIS writes to you. We sign the preparer section, if the form has one. The USCIS fee is separate and you pay it.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      {
        title: 'Permanent residency application',
        body: 'If this is your first time applying for residency, go here.',
        href: '/en/immigration/permanent-residency',
        image: { src: imgDocumentos, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
      },
      {
        title: 'U.S. citizenship application',
        body: 'Form N-400, for people who have already decided to naturalize.',
        href: '/en/immigration/us-citizenship',
        image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the sign for taxes and notary public services on the glass" },
      },
      {
        title: 'Other immigration forms',
        body: 'USCIS forms that do not have their own page.',
        href: '/en/immigration/immigration-forms',
        image: { src: imgCta, alt: "Data's & Multiservices advisor in a gray suit sitting at his desk in the office" },
      },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    items: [
      { q: 'When can I renew?', a: 'The official USCIS window starts 6 months before your 10-year card expires. We recommend coming in 5 months before, so you renew on time. USCIS decides processing times: check the current rules at uscis.gov.' },
      {
        q: 'Is my card a 2-year or a 10-year card, and why does it matter?',
        a: 'Your card says. The 10-year card is renewed with the I-90. The 2-year card is conditional residence and is not renewed with the I-90: it has a different process, Form I-751, filed within the 90 days before it expires. This page does not cover the I-751: we fill it out separately, under other immigration forms.',
      },
      { q: 'What if I lost my card?', a: 'The form is the same, the I-90, with a different reason. You tell us the reason and we fill out the form with your details.' },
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
