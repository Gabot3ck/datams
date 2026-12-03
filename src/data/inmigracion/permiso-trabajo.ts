import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import imgAsesor from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import imgItin from '../../assets/images/megamenu/datamultiservices-itin-ein.webp';

const es: ServicePageContent = {
  title: "Permiso de Trabajo I-765 en Español | Las Vegas",
  description:
    "Te ayudamos a llenar el formulario I-765 de tu solicitud de permiso de trabajo (EAD) con tus datos, en español, en Las Vegas. No somos abogados.",
  breadcrumbLabel: "Solicitud de Permiso de Trabajo (I-765) en Las Vegas",
  service: { name: 'Solicitud de permiso de trabajo (I-765)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Formulario I-765",
    heading: "Solicitud de Permiso de Trabajo (I-765)",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: [
      'El I-765 es el formulario que USCIS usa para pedir un permiso de trabajo (EAD). Te ayudamos a llenarlo con la información y los documentos que tú nos das, en español. Tú decides cada respuesta, revisas todo y firmas.',
      'Esta página es para quien ya sabe que va a pedir su primer permiso de trabajo. No decidimos si tienes derecho a uno ni qué categoría te toca: eso lo indican tus documentos y las instrucciones de USCIS. Preparamos formularios; no somos abogados.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "permiso de trabajo",
    intro: 'Un formulario de inmigración da nervios, sobre todo en otro idioma. Aquí lo llenamos contigo, campo por campo, y te decimos con claridad qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te leemos cada pregunta del formulario en español y revisamos que estén los documentos de la lista oficial.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Escribimos lo que tú nos dictas y lo que dicen tus documentos. Tú revisas y firmas.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y los documentos de la lista oficial antes de que firmes.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'No hace falta cita. Si tienes prisa, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus documentos. Te decimos cómo llegar.' },
      { icon: 'pin', title: 'Información oficial a la mano', body: 'Te mostramos dónde están las instrucciones y las tarifas vigentes del formulario en uscis.gov.' },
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
          { text: 'Te ayudamos a llenar el formulario I-765 con tus datos' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Revisamos que tengas a la mano el documento que prueba tu base para pedir el permiso, como tu recibo o tu aprobación de USCIS' },
          { text: 'La categoría que pide el formulario la indicas tú, según tus documentos y las instrucciones de USCIS. Nosotros solo la escribimos donde tú nos dices' },
          { text: 'Tú decides cada respuesta, revisas todo y firmas tu formulario' },
          { text: 'Tarjeta de Social Security', href: '/inmigracion/tarjeta-social-security', description: 'Si el formulario lo permite, puedes pedir tu tarjeta en el mismo trámite. Revisa las instrucciones vigentes de USCIS.' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'Según tu caso, las instrucciones del I-765 indican la lista oficial. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Identificación vigente con foto' },
          { text: 'Tu pasaporte, tu visa o tu I-94, según lo que tengas' },
          { text: 'Los documentos migratorios que ya tienes, como recibos o aprobaciones de USCIS (I-797)' },
          { text: 'El documento que prueba tu base para pedir el permiso (la lista oficial está en las instrucciones del I-765)' },
          { text: 'Tu número de Seguro Social y tu número de registro de extranjero (A-Number), si los tienes' },
          { text: 'Las fotos de pasaporte que pida tu caso. No las tomamos en la oficina' },
        ],
      },
      {
        id: 'quien', nav: 'Quién puede usarlo', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que ya saben que van a pedir un permiso de trabajo' },
          { text: 'Quienes ya tienen clara su categoría porque lo dicen sus documentos o su abogado' },
          { text: 'Quienes prefieren llenar el formulario en español, con alguien que les lea cada pregunta' },
          { text: 'Renovación de permiso de trabajo', href: '/inmigracion/renovacion-permiso-trabajo', description: '¿Ya tienes un permiso y necesitas otro? Esa página es la tuya.' },
          { text: 'Este servicio no es para quien no sabe qué categoría o qué trámite le toca: esa decisión es de un abogado de inmigración o de un representante acreditado por el Departamento de Justicia' },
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
          { text: 'No decidimos qué categoría de permiso te corresponde.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada. Trae tu identificación y los documentos migratorios que ya tienes.' },
      { title: 'Llenamos el formulario con tus datos', body: 'Escribimos en el I-765 lo que tú nos dictas y lo que dicen tus documentos. Tú decides cada respuesta.' },
      { title: 'Revisas y firmas', body: 'Lees el formulario completo con calma. Si algo no es correcto, se cambia. Tú firmas; nosotros firmamos solo la sección de quien prepara el formulario.' },
      { title: 'Presentas tú', body: 'Tú presentas tu solicitud a USCIS, como indican sus instrucciones. Los tiempos y las tarifas los publica USCIS en uscis.gov.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Tarjeta de Social Security', body: 'Si ya tienes tu permiso aprobado y necesitas tu tarjeta, te ayudamos a llenar el formulario SS-5.', href: '/inmigracion/tarjeta-social-security', image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' } },
      { title: 'Renovación de permiso de trabajo', body: 'Para quien ya tiene un permiso y necesita pedirlo de nuevo, hay una página aparte.', href: '/inmigracion/renovacion-permiso-trabajo', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" } },
      { title: 'Solicitar ITIN', body: 'Un ITIN no autoriza a trabajar ni es un número de Seguro Social. Si necesitas un ITIN para tus impuestos, mira esta página.', href: '/itin-ein/solicitar-itin', image: { src: imgItin, alt: 'Persona llenando un formulario de solicitud junto a un pasaporte azul, unas llaves y una mochila vino' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Qué es el I-765 y para qué se usa?', a: 'Es el formulario que USCIS usa para pedir un permiso de trabajo, también llamado EAD (Employment Authorization Document). Te ayudamos a llenarlo con tu información. USCIS decide cada solicitud.' },
      { q: '¿Pueden decirme si tengo derecho a un permiso o qué categoría pongo?', a: 'No. El formulario pide un código de categoría y lo que te corresponde lo indican tus documentos y las instrucciones de USCIS. Nosotros no decidimos si calificas ni cuál categoría te toca. Si tienes dudas, habla con un abogado de inmigración o con un representante acreditado por el Departamento de Justicia.' },
      { q: '¿Cuánto tarda y puedo trabajar mientras espero?', a: 'No podemos responderte ninguna de las dos cosas. Los tiempos los publica USCIS en uscis.gov y cambian. Si puedes trabajar mientras esperas depende de tu caso: pregúntalo a un abogado de inmigración o a un representante acreditado por el Departamento de Justicia.' },
      { q: '¿Cómo saco mi Social Security después?', a: 'Según las instrucciones vigentes de USCIS, el formulario puede permitirte pedir tu tarjeta de Social Security en el mismo trámite. Si ya tienes tu permiso y todavía no tienes tu tarjeta, en la página Tarjeta de Social Security te explicamos cómo te ayudamos a llenar el SS-5.' },
      { q: '¿Necesito un abogado?', a: 'Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir). Nosotros solo llenamos el formulario con la información que tú nos das.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Work Permit I-765 (EAD) Form Help | Las Vegas",
  description:
    "We help you fill out Form I-765 for your work permit (EAD) with the details you give us, in Las Vegas. We are not attorneys and give no legal advice.",
  breadcrumbLabel: "Work Permit (I-765) Form Help in Las Vegas",
  service: { name: 'Work permit application (I-765)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Form I-765",
    heading: "Work Permit (I-765)",
    headingAccent: "Form Help in Las Vegas",
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and burgundy notebooks' },
    paragraphs: [
      'Form I-765 is what USCIS uses to request a work permit (EAD). We help you fill it out with the information and documents you give us. You decide every answer, review everything and sign. Service in English and Spanish.',
      'This page is for people who already know they are applying for their first work permit. We do not decide whether you are entitled to one or which category applies: your documents and the USCIS instructions say that. We prepare forms; we are not attorneys.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "work permit form",
    intro: 'An immigration form can be stressful, especially in a second language. We fill it out with you, field by field, and tell you clearly what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We go through each question on the form with you and check that the documents on the official list are there.' },
      { icon: 'support', title: 'You decide every answer', body: 'We write what you tell us and what your documents say. You review and sign.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the fields and the documents on the official list before you sign.' },
      { icon: 'clock', title: 'First come, first served', body: 'No appointment needed. If you are in a hurry, call us before you come.' },
      { icon: 'office', title: 'A real office in Las Vegas', body: 'Come in with your documents. We tell you how to get here.' },
      { icon: 'pin', title: 'Official information at hand', body: 'We show you where the current form instructions and fees are on uscis.gov.' },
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
          { text: 'We help you fill out Form I-765 with your details' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'We check that you have the document that supports your request for the permit, such as your USCIS receipt or approval notice' },
          { text: 'You tell us the category the form asks for, based on your documents and the USCIS instructions. We only write it where you tell us' },
          { text: 'You decide every answer, review everything and sign your form' },
          { text: 'Social Security card', href: '/en/immigration/social-security-card', description: 'If the form allows it, you can request your card in the same filing. Check the current USCIS instructions.' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'Depending on your case, the I-765 instructions give the official list. If something is missing, call us before you come.',
        items: [
          { text: 'Valid photo ID' },
          { text: 'Your passport, your visa or your I-94, depending on what you have' },
          { text: 'The immigration documents you already have, such as USCIS receipts or approval notices (I-797)' },
          { text: 'The document that supports your request for the permit (the official list is in the I-765 instructions)' },
          { text: 'Your Social Security number and your Alien Registration Number (A-Number), if you have them' },
          { text: 'Any passport photos your case calls for. We do not take them at the office' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: "Who it's for",
        items: [
          { text: 'People who already know they are applying for a work permit' },
          { text: 'People whose category is already clear because their documents or their attorney say so' },
          { text: 'People who prefer to fill out the form with someone who goes through each question with them' },
          { text: 'Work permit renewal', href: '/en/immigration/work-permit-renewal', description: 'Already have a permit and need another one? That page is yours.' },
          { text: 'This service is not for people who do not know which category or process applies to them: that decision belongs to an immigration attorney or a Department of Justice accredited representative' },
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
          { text: 'We do not decide which work permit category applies to you.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come in with your documents', body: 'Walk-ins welcome, first come, first served. Bring your ID and the immigration documents you already have.' },
      { title: 'We fill out the form with your details', body: 'We write on the I-765 what you tell us and what your documents say. You decide every answer.' },
      { title: 'You review and sign', body: 'You read the whole form without rushing. If something is wrong, we change it. You sign; we sign only the preparer section.' },
      { title: 'You file it', body: 'You submit your application to USCIS as its instructions say. USCIS publishes the processing times and fees on uscis.gov.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Social Security card', body: 'If your permit is already approved and you need your card, we help you fill out Form SS-5.', href: '/en/immigration/social-security-card', image: { src: imgDocumentos, alt: 'Hands on some documents on a table next to two closed passports, a dictionary and an open burgundy suitcase' } },
      { title: 'Work permit renewal', body: 'For people who already have a permit and need to request it again, there is a separate page.', href: '/en/immigration/work-permit-renewal', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" } },
      { title: 'Apply for an ITIN', body: 'An ITIN does not authorize you to work and is not a Social Security number. If you need an ITIN for your taxes, see this page.', href: '/en/itin-ein/itin-application', image: { src: imgItin, alt: 'Person filling out an application form next to a blue passport, a set of keys and a wine-colored backpack' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'What is Form I-765 and what is it for?', a: 'It is the form USCIS uses to request a work permit, also called an EAD (Employment Authorization Document). We help you fill it out with your information. USCIS decides each application.' },
      { q: 'Can you tell me if I am entitled to a permit or which category to choose?', a: 'No. The form asks for a category code, and what applies to you is shown by your documents and the USCIS instructions. We do not decide whether you qualify or which category fits. If you have doubts, talk with an immigration attorney or a Department of Justice accredited representative.' },
      { q: 'How long does it take, and can I work while I wait?', a: 'We cannot answer either one. USCIS publishes processing times on uscis.gov and they change. Whether you can work while you wait depends on your case: ask an immigration attorney or a Department of Justice accredited representative.' },
      { q: 'How do I get my Social Security card afterward?', a: 'According to the current USCIS instructions, the form may let you request your Social Security card in the same filing. If you already have your permit and no card yet, our Social Security card page explains how we help you fill out Form SS-5.' },
      { q: 'Do I need an attorney?', a: 'If you are not sure which process applies to you, or you have a criminal record, a removal order, a prior denial or questions about your status, talk first with an immigration attorney or a Department of Justice accredited representative (official list at justice.gov/eoir). We only fill out the form with the information you give us.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
