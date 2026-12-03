import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgCta from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: 'Renovación de DACA en Español | Las Vegas',
  description: 'Te ayudamos a llenar tu renovación de DACA con tus datos, en español, en Las Vegas. USCIS decide cada caso. No somos abogados ni damos asesoría legal.',
  breadcrumbLabel: 'Renovación de DACA en Las Vegas',
  service: { name: 'Renovación de DACA', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Inmigración',
    heading: 'Renovación de DACA',
    headingAccent: 'en Las Vegas',
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: ['Si ya tienes una aprobación de DACA y quieres renovarla, te ayudamos a llenar los formularios de la renovación con tus datos, en español. Las instrucciones vigentes de USCIS dicen qué formularios van juntos.', 'Tú decides cada respuesta, revisas todo y firmas. USCIS decide cada caso y no podemos prometer un resultado. No somos abogados ni damos asesoría legal.'],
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
          { text: 'Te ayudamos a llenar los formularios de la renovación que USCIS indica en sus instrucciones vigentes, como el I-821D y la solicitud de permiso de trabajo que lo acompaña' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta y firmas tu formulario' },
          { text: '¿Renuevas un permiso de trabajo que no es de DACA?', href: '/inmigracion/renovacion-permiso-trabajo', description: 'Ve a Renovación de permiso de trabajo.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué necesitas traer',
        intro: 'La lista oficial está en las instrucciones de USCIS. En general:',
        items: [
          { text: 'Una identificación vigente con foto' },
          { text: 'Tu aprobación o tu permiso de trabajo de DACA actual' },
          { text: 'Los datos que pide el formulario, como domicilios y otros datos personales' },
          { text: 'Cualquier aviso que USCIS te haya mandado, si lo tienes' },
        ],
      },
      {
        id: 'quien',
        nav: 'Quién puede usar este servicio',
        title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas con una aprobación de DACA que quieren renovarla' },
          { text: 'Quienes ya saben que van a presentar la renovación' },
          { text: 'Quienes prefieren llenar los formularios en español, con ayuda' },
          { text: 'Si tu DACA ya venció o tienes antecedentes, habla antes con un abogado de inmigración o un representante acreditado' },
        ],
      },
      {
        id: 'ventana',
        nav: 'Cuándo enviarlo',
        title: 'Cuándo enviar tu renovación',
        intro: 'Los plazos los define USCIS y pueden cambiar. No prometemos que tu renovación llegue a tiempo.',
        items: [
          { text: 'USCIS recomienda enviar la renovación con varios meses de anticipación' },
          { text: 'Revisa la ventana vigente en uscis.gov antes de enviar' },
          { text: 'Si ya pasó la fecha de vencimiento, habla con un abogado de inmigración o un representante acreditado' },
          { text: 'Las tarifas del gobierno están en uscis.gov' },
        ],
      },
      {
        id: 'permiso',
        nav: 'Tu permiso de trabajo',
        title: 'Tu permiso de trabajo',
        items: [
          { text: 'Según USCIS, el permiso de trabajo de DACA se pide junto con la renovación. Las instrucciones vigentes dicen qué formularios van juntos' },
          { text: 'Renovación de permiso de trabajo', href: '/inmigracion/renovacion-permiso-trabajo', description: 'Para permisos de trabajo que no son de DACA.' },
          { text: 'Revisa en uscis.gov si tu permiso tiene alguna extensión. No cuentes con ella y presenta la renovación cuanto antes' },
          { text: 'Si tu permiso ya venció o tienes dudas sobre tu empleo, habla con un abogado de inmigración o un representante acreditado' },
        ],
      },
      {
        id: 'no-cubre',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [{ text: 'No somos abogados ni damos asesoría legal.' }, { text: 'No decidimos qué trámite o formulario te corresponde ni si calificas.' }, { text: 'No hablamos con USCIS por ti ni te representamos ante USCIS, un consulado o una corte.' }, { text: 'No prometemos resultados, tiempos ni que te aprueben el trámite.' }, { text: 'Esta página es solo para renovar un DACA que ya tienes. No vemos otros casos aquí.' }],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada, sin cita. Trae tu identificación y los documentos que pide el formulario.' },
      { title: 'Llenamos los formularios con tus datos', body: 'Llenamos los formularios de la renovación con la información que tú nos das, siguiendo las instrucciones vigentes de USCIS.' },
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
        title: 'Renovación de permiso de trabajo',
        body: 'Si tu permiso de trabajo no es de DACA, esta es su página.',
        href: '/inmigracion/renovacion-permiso-trabajo',
        image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
      },
      {
        title: 'Tarjeta de Social Security',
        body: 'Formulario SS-5 para primera vez, duplicado o cambio de nombre.',
        href: '/inmigracion/tarjeta-social-security',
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
        q: '¿Cuándo debo enviar mi renovación?',
        a: 'USCIS recomienda enviarla con varios meses de anticipación. La ventana exacta la define USCIS y puede cambiar: revísala en uscis.gov antes de enviar. No prometemos que tu renovación llegue a tiempo.',
      },
      {
        q: '¿Qué pasa si mi DACA ya venció?',
        a: 'Las reglas de USCIS son distintas en ese caso y no decidimos qué te conviene hacer. Habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia.',
      },
      {
        q: '¿Mi permiso de trabajo también se renueva?',
        a: 'Según USCIS, el permiso de trabajo de DACA se pide junto con la renovación. Te ayudamos a llenar esa solicitud con tus datos. Las instrucciones vigentes dicen qué formularios van juntos.',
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
  title: 'DACA Renewal Form Help | Las Vegas',
  description: 'We help you fill out your DACA renewal forms with the details you give us, in Las Vegas. USCIS decides each case. We are not attorneys.',
  breadcrumbLabel: 'DACA Renewal Form Help in Las Vegas',
  service: { name: 'DACA renewal', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: 'Immigration',
    heading: 'DACA Renewal',
    headingAccent: 'Form Help in Las Vegas',
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' },
    paragraphs: ['If you already have a DACA approval and want to renew it, we help you fill out the renewal forms with your details. The current USCIS instructions say which forms are filed together. Service in English and Spanish.', 'You decide every answer, review everything and sign. USCIS decides each case and we cannot promise a result. We are not attorneys and do not give legal advice.'],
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
          { text: 'We help you fill out the renewal forms USCIS lists in its current instructions, such as Form I-821D and the work permit application that goes with it' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer and sign your form' },
          { text: 'Renewing a work permit that is not DACA?', href: '/en/immigration/work-permit-renewal', description: 'Go to Work permit renewal.' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What you need to bring',
        intro: 'The official list is in the USCIS instructions. In general:',
        items: [
          { text: 'A valid photo ID' },
          { text: 'Your current DACA approval or work permit' },
          { text: 'The details the form asks for, such as addresses and other personal information' },
          { text: 'Any notice USCIS has sent you, if you have one' },
        ],
      },
      {
        id: 'quien',
        nav: 'Who can use this service',
        title: 'Who can use this service',
        items: [
          { text: 'People with a DACA approval who want to renew it' },
          { text: 'People who already know they will file the renewal' },
          { text: 'People who prefer to fill out the forms with help, in English or Spanish' },
          { text: 'If your DACA has already expired or you have a record, speak first with an immigration attorney or an accredited representative' },
        ],
      },
      {
        id: 'ventana',
        nav: 'When to file',
        title: 'When to file your renewal',
        intro: 'USCIS sets the deadlines and they can change. We do not promise that your renewal will arrive on time.',
        items: [
          { text: 'USCIS recommends filing the renewal several months ahead of time' },
          { text: 'Check the current window at uscis.gov before you file' },
          { text: 'If the expiration date has already passed, speak with an immigration attorney or an accredited representative' },
          { text: 'Government fees are listed at uscis.gov' },
        ],
      },
      {
        id: 'permiso',
        nav: 'Your work permit',
        title: 'Your work permit',
        items: [
          { text: 'According to USCIS, the DACA work permit is requested together with the renewal. The current instructions say which forms go together' },
          { text: 'Work permit renewal', href: '/en/immigration/work-permit-renewal', description: 'For work permits that are not DACA.' },
          { text: 'Check at uscis.gov whether your permit has any extension. Do not count on it and file the renewal as soon as you can' },
          { text: 'If your permit has already expired or you have questions about your job, speak with an immigration attorney or an accredited representative' },
        ],
      },
      {
        id: 'no-cubre',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [{ text: 'We are not attorneys and do not give legal advice.' }, { text: 'We do not decide which process or form is right for you, or whether you qualify.' }, { text: 'We do not speak with USCIS for you or represent you before USCIS, a consulate or a court.' }, { text: 'We do not promise results, timelines or that your application will be approved.' }, { text: 'This page is only for renewing a DACA approval you already have. We do not handle other cases here.' }],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Arrive with your documents', body: 'No appointment needed: we see you first come, first served. Bring your ID and the documents the form asks for.' },
      { title: 'We fill out the forms with your details', body: 'We fill out the renewal forms with the information you give us, following the current USCIS instructions.' },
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
        title: 'Work permit renewal',
        body: 'If your work permit is not DACA, this is its page.',
        href: '/en/immigration/work-permit-renewal',
        image: { src: imgDocumentos, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
      },
      {
        title: 'Social Security card',
        body: 'Form SS-5 for a first card, a replacement or a name change.',
        href: '/en/immigration/social-security-card',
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
        q: 'When should I send my renewal?',
        a: 'USCIS recommends sending it several months ahead of time. The exact window is set by USCIS and can change: check it at uscis.gov before you file. We do not promise that your renewal will arrive on time.',
      },
      {
        q: 'What if my DACA has already expired?',
        a: 'USCIS has different rules in that case, and we do not decide what is best for you. Speak first with an immigration attorney or a representative accredited by the Department of Justice.',
      },
      {
        q: 'Is my work permit renewed too?',
        a: 'According to USCIS, the DACA work permit is requested together with the renewal. We help you fill out that application with your details. The current instructions say which forms go together.',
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
