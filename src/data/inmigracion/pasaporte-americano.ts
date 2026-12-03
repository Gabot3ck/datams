import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgTramites from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import imgAsesor from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';

const es: ServicePageContent = {
  title: "Pasaporte Americano en Español | Las Vegas",
  description:
    "Te ayudamos a llenar tu solicitud de pasaporte americano (DS-11 o DS-82) y te decimos dónde presentarla, en español, en Las Vegas. No somos abogados.",
  breadcrumbLabel: "Pasaporte Americano en Las Vegas",
  service: { name: 'Pasaporte americano', serviceType: 'Passport application form preparation' },
  hero: {
    eyebrow: "Formularios DS-11 y DS-82",
    heading: "Pasaporte Americano",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' },
    paragraphs: [
      'El pasaporte americano lo emite el Departamento de Estado. Nosotros no somos parte del gobierno: te ayudamos a llenar el formulario DS-11 o DS-82 con tus datos, en español, y te decimos dónde presentarlo.',
      'Cuál de los dos formularios te toca lo indica el Departamento de Estado en travel.state.gov. El DS-11 se presenta en persona en una oficina autorizada y no se firma hasta estar frente al agente. No tomamos fotos de pasaporte ni recibimos tu solicitud.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "pasaporte americano",
    intro: 'Un error en el formulario puede retrasar tu viaje. Aquí lo llenamos contigo con calma y te decimos con claridad qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te leemos cada pregunta del formulario en español y revisamos que estén los documentos de la lista oficial.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Escribimos lo que tú nos dictas y lo que dicen tus documentos. Tú revisas todo.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y los documentos de la lista oficial antes de que salgas de la oficina.' },
      { icon: 'pin', title: 'Te decimos dónde presentarlo', body: 'Te explicamos que se presenta en una oficina autorizada por el Departamento de Estado.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'No hace falta cita con nosotros. Si tienes prisa, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus documentos. Te decimos cómo llegar.' },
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
          { text: 'Te ayudamos a llenar con tus datos el formulario que el Departamento de Estado indica para ti, DS-11 o DS-82. Cuál te toca lo dice su sitio, no nosotros' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Te decimos dónde presentar tu solicitud: una oficina autorizada por el Departamento de Estado (passport acceptance facility)' },
          { text: 'Tú decides cada respuesta y revisas todo. Si es el DS-11, lo firmas frente al agente de la oficina autorizada' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'La lista oficial está en travel.state.gov. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Una prueba de ciudadanía de las que pide el Departamento de Estado' },
          { text: 'Identificación vigente con foto' },
          { text: 'Tu pasaporte anterior, si ya tuviste uno' },
          { text: 'Los datos que pide el formulario, como tu domicilio, tus datos de contacto y, si el formulario los pide, los de tus padres' },
          { text: 'Las fotos de pasaporte que pide el Departamento de Estado. No las tomamos en la oficina' },
        ],
      },
      {
        id: 'quien', nav: 'Quién puede usarlo', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Ciudadanos estadounidenses que necesitan su primer pasaporte, o pedirlo de nuevo o reponerlo' },
          { text: 'Quienes ya saben cuál formulario les toca porque lo indica el sitio del Departamento de Estado' },
          { text: 'Pasaporte de tu país de origen', href: '/inmigracion/pasaporte-otros-paises', description: '¿Necesitas el pasaporte de otro país? Lo emite tu consulado y tiene su propia página.' },
          { text: 'Este servicio no es para resolver dudas sobre tu ciudadanía: para eso habla con un abogado de inmigración o con un representante acreditado por el Departamento de Justicia' },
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
          { text: 'No tomamos fotos de pasaporte ni recibimos tu solicitud: se presenta en una oficina autorizada por el Departamento de Estado.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada. Trae tu identificación y tu prueba de ciudadanía.' },
      { title: 'Llenamos el formulario con tus datos', body: 'Escribimos lo que tú nos dictas en el DS-11 o el DS-82, el que el Departamento de Estado indique para ti.' },
      { title: 'Revisas con calma', body: 'Lees el formulario completo. Si algo no es correcto, se cambia. Nosotros no firmamos por ti.' },
      { title: 'Presentas en una oficina autorizada', body: 'Te decimos dónde. Si es el DS-11, lo firmas frente al agente. Las tarifas y los tiempos los publica travel.state.gov.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Solicitud de ciudadanía americana (N-400)', body: 'Para quien ya decidió naturalizarse y necesita ayuda con el formulario.', href: '/inmigracion/ciudadania-americana', image: { src: imgTramites, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' } },
      { title: 'Pasaporte de tu país de origen', body: 'El pasaporte de otro país lo emite tu consulado. Esa página es la tuya.', href: '/inmigracion/pasaporte-otros-paises', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" } },
      { title: 'Permiso de salida para menores', body: 'Si tu hijo va a viajar sin uno de sus padres, se firma el permiso ante notary public.', href: '/notary-public/permiso-salida-menores', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿DS-11 o DS-82?', a: 'Lo indica el Departamento de Estado en travel.state.gov. En general, el DS-11 se presenta en persona y el DS-82 puede enviarse por correo o en línea si cumples los requisitos de ese sitio. No decidimos cuál te toca: te ayudamos a llenar el que el sitio oficial te indique.' },
      { q: '¿Dónde presento mi solicitud?', a: 'El DS-11 se presenta en persona en una oficina autorizada por el Departamento de Estado (passport acceptance facility). Nosotros no somos esa oficina y no recibimos tu solicitud. El DS-82, si te corresponde, se envía como indica el Departamento de Estado.' },
      { q: '¿Qué documentos suelen pedir?', a: 'Una prueba de ciudadanía, una identificación con foto y las fotos de pasaporte que indica el Departamento de Estado. La lista oficial está en travel.state.gov. Te ayudamos a revisar que no falte nada.' },
      { q: '¿Cuánto tarda y cuánto cuesta?', a: 'No podemos decírtelo: los tiempos y las tarifas los publica el Departamento de Estado en travel.state.gov y cambian.' },
      { q: '¿Y el pasaporte de mi hijo, o si tengo dudas sobre mi ciudadanía?', a: 'Para menores, el Departamento de Estado tiene requisitos propios sobre quién debe firmar o estar presente: revisa los detalles en travel.state.gov. Si tienes dudas sobre tu ciudadanía, antecedentes, una orden de deportación o una negativa anterior, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).' },
    ],
  },
};

const en: ServicePageContent = {
  title: "U.S. Passport Application Help | Las Vegas",
  description:
    "We help you fill out your U.S. passport application (DS-11 or DS-82) and tell you where to submit it, in Las Vegas. We are not the State Department.",
  breadcrumbLabel: "U.S. Passport Application Help in Las Vegas",
  service: { name: 'U.S. passport', serviceType: 'Passport application form preparation' },
  hero: {
    eyebrow: "Forms DS-11 and DS-82",
    heading: "U.S. Passport",
    headingAccent: "Application Help in Las Vegas",
    image: { src: heroImg, alt: 'Hands on some documents on a table next to two closed passports, a dictionary and an open burgundy suitcase' },
    paragraphs: [
      'The U.S. passport is issued by the State Department. We are not part of the government: we help you fill out Form DS-11 or DS-82 with your details and tell you where to submit it. Service in English and Spanish.',
      'Which of the two forms applies to you is shown by the State Department at travel.state.gov. Form DS-11 is submitted in person at an authorized office and is not signed until you are in front of the agent. We do not take passport photos and we do not accept your application.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "U.S. passport",
    intro: 'A mistake on the form can delay your trip. We fill it out with you without rushing and tell you clearly what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We go through each question on the form with you and check that the documents on the official list are there.' },
      { icon: 'support', title: 'You decide every answer', body: 'We write what you tell us and what your documents say. You review everything.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the fields and the documents on the official list before you leave the office.' },
      { icon: 'pin', title: 'We tell you where to submit it', body: 'We explain that it is submitted at an office authorized by the State Department.' },
      { icon: 'clock', title: 'First come, first served', body: 'No appointment needed with us. If you are in a hurry, call us before you come.' },
      { icon: 'office', title: 'A real office in Las Vegas', body: 'Come in with your documents. We tell you how to get here.' },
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
          { text: 'We help you fill out, with your details, the form the State Department indicates for you, DS-11 or DS-82. Its website says which one applies, not us' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'We tell you where to submit your application: an office authorized by the State Department (a passport acceptance facility)' },
          { text: 'You decide every answer and review everything. If it is Form DS-11, you sign it in front of the agent at the authorized office' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'The official list is on travel.state.gov. If something is missing, call us before you come.',
        items: [
          { text: 'Proof of citizenship of the kind the State Department asks for' },
          { text: 'Valid photo ID' },
          { text: 'Your previous passport, if you have had one' },
          { text: "The details the form asks for, such as your address, your contact details and, if the form asks, your parents' details" },
          { text: 'The passport photos the State Department requires. We do not take them at the office' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: "Who it's for",
        items: [
          { text: 'U.S. citizens who need a first passport, or need to request one again or replace it' },
          { text: 'People who already know which form applies because the State Department website says so' },
          { text: 'Foreign passport', href: '/en/immigration/foreign-passport', description: 'Need a passport from another country? Your consulate issues it, and it has its own page.' },
          { text: 'This service is not for answering questions about your citizenship: for that, talk with an immigration attorney or a Department of Justice accredited representative' },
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
          { text: 'We do not take passport photos or accept your application: it is submitted at an office authorized by the State Department.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come in with your documents', body: 'Walk-ins welcome, first come, first served. Bring your ID and your proof of citizenship.' },
      { title: 'We fill out the form with your details', body: 'We write what you tell us on Form DS-11 or DS-82, whichever the State Department indicates for you.' },
      { title: 'You review it carefully', body: 'You read the whole form. If something is wrong, we change it. We do not sign for you.' },
      { title: 'You submit at an authorized office', body: 'We tell you where. If it is Form DS-11, you sign it in front of the agent. travel.state.gov publishes the fees and processing times.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'U.S. citizenship application (N-400)', body: 'For people who have already decided to naturalize and need help with the form.', href: '/en/immigration/us-citizenship', image: { src: imgTramites, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and burgundy notebooks' } },
      { title: 'Foreign passport', body: 'A passport from another country is issued by your consulate. That page is yours.', href: '/en/immigration/foreign-passport', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" } },
      { title: 'Minor travel permit', body: 'If your child will travel without one of the parents, the permit is signed before a notary public.', href: '/en/notary-public/minor-travel-permit', image: { src: imgPoderes, alt: 'Hands signing a document on a burgundy folder while another person holds the sheet, with a stamp on the desk' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'DS-11 or DS-82?', a: 'The State Department says which one at travel.state.gov. In general, Form DS-11 is submitted in person and Form DS-82 can be sent by mail or online if you meet the requirements on that site. We do not decide which one applies to you: we help you fill out the one the official site indicates.' },
      { q: 'Where do I submit my application?', a: 'Form DS-11 is submitted in person at an office authorized by the State Department (a passport acceptance facility). We are not that office and we do not accept your application. Form DS-82, if it applies to you, is sent as the State Department directs.' },
      { q: 'What documents do they usually ask for?', a: 'Proof of citizenship, a photo ID and the passport photos the State Department specifies. The official list is on travel.state.gov. We help you check that nothing is missing.' },
      { q: 'How long does it take and how much does it cost?', a: 'We cannot tell you: the State Department publishes processing times and fees on travel.state.gov, and they change.' },
      { q: 'What about my child\'s passport, or if I have doubts about my citizenship?', a: 'For minors, the State Department has its own requirements about who must sign or be present: check the details on travel.state.gov. If you have questions about your citizenship, a criminal record, a removal order or a prior denial, talk first with an immigration attorney or a Department of Justice accredited representative (official list at justice.gov/eoir).' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
