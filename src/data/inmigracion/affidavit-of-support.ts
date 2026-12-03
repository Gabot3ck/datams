import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgTramites from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgNotaryDocs from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';

const es: ServicePageContent = {
  title: "Affidavit of Support I-864 en Español | Las Vegas",
  description:
    "Te ayudamos a llenar el I-864 y el I-864A con tus datos para la petición de tu familiar, en español, en Las Vegas. No somos abogados ni damos asesoría legal.",
  breadcrumbLabel: "Affidavit of Support (I-864) en Las Vegas",
  service: { name: 'Affidavit of Support (I-864)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Documentos y apoyo migratorio",
    heading: "Affidavit of Support (I-864)",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
    paragraphs: [
      'No es el affidavit común de Notary Public: el I-864 es un formulario de USCIS en el que el patrocinador se compromete a mantener económicamente a su familiar. Te ayudamos a llenar el I-864, y el I-864A si un familiar suma sus ingresos a los tuyos, con tus datos.',
      'Tú decides cada respuesta, revisas todo y firmas. Los límites de ingresos los publica USCIS en uscis.gov: no los calculamos ni decimos si calificas. Atención por orden de llegada, en español.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "I-864",
    intro: 'El I-864 pide muchos datos y documentos, y un campo vacío puede retrasarte. Te ayudamos a llegar con todo en orden.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Atención en español', body: 'Te leemos cada pregunta del formulario en español y revisamos que estén los documentos de la lista oficial.' },
      { icon: 'support', title: 'Tú decides y firmas', body: 'Llenamos el formulario con la información que tú nos das. Tú revisas cada respuesta y lo firmas.' },
      { icon: 'idcard', title: 'I-864 e I-864A en un solo lugar', body: 'Si un familiar suma sus ingresos a los tuyos, llenamos también su I-864A en la misma visita.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'Te atendemos por orden de llegada, sin cita, también en la tarde y los sábados.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tus documentos. Si tienes dudas antes de venir, llámanos.' },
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
          { text: 'Te ayudamos a llenar el I-864 con tus datos' },
          { text: 'I-864A: el contrato del familiar que suma sus ingresos a los del patrocinador, con los datos de esa persona' },
          { text: 'Te decimos qué documentos de ingresos y de impuestos pide el formulario, según sus instrucciones' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta, revisas todo y firmas' },
          { text: 'Petición familiar (I-130)', href: '/inmigracion/peticiones-familiares', description: 'El I-864 se usa junto con la petición de tu familiar. Si necesitas ese formulario, mira esta página.' },
          { text: 'Residencia permanente', href: '/inmigracion/residencia-permanente', description: 'También se pide con la solicitud de residencia de tu familiar.' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'La lista exacta está en las instrucciones del I-864 en uscis.gov. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación vigente con foto' },
          { text: 'Los documentos de ingresos que pide el formulario, como talones de pago, carta de tu empleador o W-2' },
          { text: 'Tu declaración de impuestos más reciente, o una copia de tu transcripción del IRS', href: '/irs/transcripciones', description: 'Si necesitas una copia de tus declaraciones, mira Transcripciones del IRS.' },
          { text: 'La prueba de tu ciudadanía o de tu residencia' },
          { text: 'Los datos de tu familiar a quien patrocinas' },
          { text: 'Si alguien suma ingresos con el I-864A: sus datos y sus documentos de ingresos' },
        ],
      },
      {
        id: 'quien', nav: 'Para quién es', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quien ya sabe que USCIS o el consulado le pide el I-864' },
          { text: 'Familiares que suman ingresos con el I-864A' },
          { text: 'Solo para llenar el formulario. No evaluamos si calificas como patrocinador ni calculamos si tus ingresos alcanzan' },
          { text: '¿Buscas una declaración jurada común? Es otro trámite', href: '/notary-public/affidavit', description: 'El affidavit o declaración jurada que se firma ante notary public tiene su propia página.' },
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
          { text: 'No decidimos si calificas como patrocinador, no te conseguimos un co-patrocinador y no calculamos si tus ingresos alcanzan.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada. Trae tu identificación, tus documentos de ingresos y tu declaración de impuestos.' },
      { title: 'Llenamos el I-864 con tus datos', body: 'Tú nos das la información y nosotros la escribimos en el I-864, y en el I-864A si lo necesitas.' },
      { title: 'Revisas y firmas tú', body: 'Lees cada respuesta. Si algo está mal, lo corregimos. Las instrucciones vigentes de USCIS dicen cómo se firma cada formulario y te las mostramos.' },
      { title: 'Presentas tú tu formulario', body: 'Tú lo presentas junto con el trámite de tu familiar, como indique USCIS o el consulado.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Petición familiar (I-130)', body: 'Te ayudamos a llenar el formulario de la petición por tu familiar con tus datos.', href: '/inmigracion/peticiones-familiares', image: { src: imgTramites, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' } },
      { title: 'Solicitud de residencia permanente', body: 'Te ayudamos a llenar los formularios de la solicitud de green card.', href: '/inmigracion/residencia-permanente', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Affidavit o declaración jurada', body: 'La declaración jurada común, que se firma ante notary public. No es el I-864.', href: '/notary-public/affidavit', image: { src: imgNotaryDocs, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Qué es el I-864 y qué es el I-864A?', a: 'El I-864 es un formulario de USCIS en el que el patrocinador se compromete a mantener económicamente a su familiar. El I-864A es el contrato de un familiar que suma sus ingresos a los del patrocinador. Te ayudamos a llenar los dos con tus datos.' },
      { q: '¿Qué documentos pide?', a: 'Pide datos de las personas que participan y pruebas de ingresos, como talones de pago o una carta de tu empleador, además de tu declaración de impuestos más reciente. La lista oficial está en las instrucciones del I-864 en uscis.gov y la revisamos contigo.' },
      { q: '¿Se firma ante notary public?', a: 'Las instrucciones vigentes de USCIS para el I-864 y el I-864A dicen cómo se firma cada formulario. Te las mostramos y firmas como ellas indican. Si lo que buscas es una declaración jurada común, esa tiene su propia página en Notary Public.' },
      { q: '¿Pueden decirme si califico como patrocinador o si necesito un abogado?', a: 'No decidimos si calificas ni calculamos si tus ingresos alcanzan: USCIS publica los límites cada año en uscis.gov. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).' },
      { q: '¿Es lo mismo que un affidavit de Notary Public?', a: 'No. El affidavit de Notary Public es una declaración jurada común, firmada ante notary public. El I-864 es un formulario de USCIS con sus propias reglas, y por eso tiene esta página.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Affidavit of Support I-864 Form Help | Las Vegas",
  description:
    "We help you fill out Form I-864 and I-864A with your details for your relative's petition, in Las Vegas. We are not attorneys.",
  breadcrumbLabel: "Affidavit of Support (I-864) Form Help in Las Vegas",
  service: { name: 'Affidavit of Support (I-864) form help', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Immigration documents and support",
    heading: "Affidavit of Support (I-864)",
    headingAccent: "Form Help in Las Vegas",
    image: { src: heroImg, alt: 'Hands resting on documents on a table next to two closed passports, a dictionary and an open wine-colored suitcase' },
    paragraphs: [
      'This is not the common affidavit signed before a notary public: Form I-864 is a USCIS form in which the sponsor agrees to financially support a relative. We help you fill out the I-864, and the I-864A if a relative adds their income to yours, with your details.',
      'You decide every answer, review everything and sign. USCIS publishes the income limits at uscis.gov: we do not calculate them or tell you whether you qualify. Service in English and Spanish. Walk-ins welcome.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "I-864",
    intro: 'The I-864 asks for a lot of details and documents, and one empty field can slow you down. We help you arrive with everything in order.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We go through each question on the form with you and check that the documents on the official list are there.' },
      { icon: 'support', title: 'You decide and sign', body: 'We fill out the form with the information you give us. You review every answer and sign it.' },
      { icon: 'idcard', title: 'I-864 and I-864A in one place', body: 'If a relative adds their income to yours, we fill out their I-864A in the same visit.' },
      { icon: 'clock', title: 'First come, first served', body: 'Walk-ins welcome, including evenings and Saturdays.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come to the office with your documents. If you have questions before coming, call us.' },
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
          { text: 'We help you fill out Form I-864 with your details' },
          { text: "I-864A: the contract for a relative who adds their income to the sponsor's, with that person's details" },
          { text: 'We tell you which income and tax documents the form asks for, based on its instructions' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer, review everything and sign' },
          { text: 'Family petition (I-130)', href: '/en/immigration/family-petitions', description: "The I-864 is used together with your relative's petition. If you need that form, see this page." },
          { text: 'Permanent residency', href: '/en/immigration/permanent-residency', description: "It is also requested with your relative's residency application." },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'The exact list is in the I-864 instructions at uscis.gov. If something is missing, call us before you come.',
        items: [
          { text: 'Your valid photo ID' },
          { text: 'The income documents the form asks for, such as pay stubs, a letter from your employer or a W-2' },
          { text: 'Your most recent tax return, or a copy of your IRS transcript', href: '/en/irs/irs-transcripts', description: 'If you need a copy of your returns, see IRS transcripts.' },
          { text: 'Proof of your citizenship or residency' },
          { text: 'The details of the relative you are sponsoring' },
          { text: 'If someone adds income with the I-864A: their details and income documents' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who already know that USCIS or the consulate asks them for the I-864' },
          { text: 'Relatives who add income with the I-864A' },
          { text: 'Only to fill out the form. We do not evaluate whether you qualify as a sponsor or calculate whether your income is enough' },
          { text: 'Looking for a common sworn statement? That is a different service', href: '/en/notary-public/affidavit', description: 'The affidavit or sworn statement signed before a notary public has its own page.' },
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
          { text: 'We do not decide whether you qualify as a sponsor, find you a joint sponsor or calculate whether your income is enough.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Bring your documents', body: 'Walk-ins welcome, first come, first served. Bring your ID, your income documents and your tax return.' },
      { title: 'We fill out the I-864 with your details', body: 'You give us the information and we write it on the I-864, and on the I-864A if you need it.' },
      { title: 'You review and sign', body: 'You read every answer. If something is wrong, we fix it. The current USCIS instructions say how each form is signed, and we show them to you.' },
      { title: 'You submit your form', body: "You submit it with your relative's process, as USCIS or the consulate indicates." },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Family petition (I-130)', body: 'We help you fill out the petition form for your relative with your details.', href: '/en/immigration/family-petitions', image: { src: imgTramites, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' } },
      { title: 'Permanent residency application', body: 'We help you fill out the forms for the green card application.', href: '/en/immigration/permanent-residency', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'Affidavit or sworn statement', body: 'The common sworn statement, signed before a notary public. It is not the I-864.', href: '/en/notary-public/affidavit', image: { src: imgNotaryDocs, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored binder' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'What are the I-864 and the I-864A?', a: 'The I-864 is a USCIS form in which the sponsor agrees to financially support a relative. The I-864A is the contract for a relative who adds their income to the sponsor\'s. We help you fill out both with your details.' },
      { q: 'Which documents does it ask for?', a: 'It asks for details of the people involved and proof of income, such as pay stubs or a letter from your employer, plus your most recent tax return. The official list is in the I-864 instructions at uscis.gov and we go over it with you.' },
      { q: 'Is it signed before a notary public?', a: 'The current USCIS instructions for the I-864 and the I-864A say how each form is signed. We show them to you and you sign as they indicate. If you are looking for a common sworn statement, that has its own page under Notary Public.' },
      { q: 'Can you tell me if I qualify as a sponsor, or if I need an attorney?', a: 'We do not decide whether you qualify or calculate whether your income is enough: USCIS publishes the limits every year at uscis.gov. If you do not know which process applies to you, or you have a criminal record, a deportation order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir).' },
      { q: 'Is it the same as a notary public affidavit?', a: 'No. The notary public affidavit is a common sworn statement signed before a notary public. The I-864 is a USCIS form with its own rules, which is why it has this page.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
