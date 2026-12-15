import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/inmigracion/datamultiservices-inmigracion-formularios-inmigracion-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgTramites from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgAsesor from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: "Formularios de Inmigración en Español | Las Vegas",
  description:
    "Te ayudamos a llenar formularios de inmigración que no tienen página propia, con tus datos, en español, en Las Vegas. No somos abogados ni damos asesoría legal.",
  breadcrumbLabel: "Formularios de Inmigración en Español en Las Vegas",
  service: { name: 'Formularios de inmigración', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Documentos y apoyo migratorio",
    heading: "Formularios de Inmigración en Español",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Mano marcando con resaltador una hoja de instrucciones junto a una carpeta' },
    paragraphs: [
      'Si tienes un formulario de USCIS que no encaja en las otras páginas, te ayudamos a llenarlo con tus datos. Tú decides cada respuesta, revisas todo y firmas. Atención por orden de llegada, en español.',
      'Esta página no te dice qué formulario necesitas: eso lo define tu trámite, tu abogado o la carta que recibiste de USCIS. Si no estás seguro, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "formulario",
    intro: 'Un formulario con un campo vacío o un dato mal escrito puede regresarte el trámite. Te ayudamos a llenarlo completo y con tus datos.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Atención en español', body: 'Te leemos cada pregunta del formulario en español y revisamos que estén los documentos de la lista oficial.' },
      { icon: 'support', title: 'Tú decides y firmas', body: 'Llenamos el formulario con la información que tú nos das. Tú revisas cada respuesta y lo firmas.' },
      { icon: 'idcard', title: 'Revisamos que esté completo', body: 'Vemos que no falte ningún campo ni documento de la lista oficial del formulario.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'Te atendemos por orden de llegada, sin cita, también en la tarde y los sábados.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu formulario o tu carta de USCIS. Si tienes dudas antes de venir, llámanos.' },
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
          { text: 'Si tu formulario no está en esta página, llámanos antes de venir y te decimos si lo llenamos' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta y firmas tu formulario' },
        ],
      },
      {
        id: 'paginas', nav: 'Con página propia', title: 'Trámites con su propia página',
        intro: 'Si tu formulario es uno de estos, tiene su página con más detalle.',
        items: [
          { text: 'Petición familiar (I-130)', href: '/inmigracion/peticiones-familiares' },
          { text: 'Ciudadanía americana (N-400)', href: '/inmigracion/ciudadania-americana' },
          { text: 'Renovación de DACA', href: '/inmigracion/renovacion-daca' },
          { text: 'Residencia permanente', href: '/inmigracion/residencia-permanente' },
          { text: 'Renovación de residencia (I-90)', href: '/inmigracion/renovacion-residencia' },
          { text: 'Permiso de trabajo (I-765)', href: '/inmigracion/permiso-trabajo' },
          { text: 'Renovación de permiso de trabajo', href: '/inmigracion/renovacion-permiso-trabajo' },
          { text: 'Pasaporte americano', href: '/inmigracion/pasaporte-americano' },
          { text: 'Tarjeta de Social Security', href: '/inmigracion/tarjeta-social-security' },
          { text: 'Affidavit of Support (I-864)', href: '/inmigracion/affidavit-of-support' },
        ],
      },
      {
        id: 'otros', nav: 'Otros formularios', title: 'Otros formularios que llenamos',
        intro: 'Te decimos qué es cada uno para que lo reconozcas. Cuál te toca lo define tu trámite, no nosotros.',
        items: [
          { text: 'I-130A: los datos del cónyuge que acompañan a una petición I-130' },
          { text: 'I-864A: el contrato entre quien patrocina y un miembro de su hogar que suma sus ingresos' },
          { text: 'I-751: para quitar las condiciones a la residencia de 2 años' },
          { text: 'I-131: documento de viaje o permiso de reingreso. Antes de viajar, habla con un abogado: no decidimos si te conviene' },
          { text: 'N-565: para reemplazar el documento que prueba tu naturalización o tu ciudadanía' },
          { text: 'AR-11: aviso de cambio de domicilio a USCIS' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'Las instrucciones de cada formulario dicen la lista exacta. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación vigente con foto' },
          { text: 'El formulario o la carta de USCIS que recibiste, si la tienes' },
          { text: 'Tu recibo o tu aprobación de USCIS (formulario I-797), si tienes uno' },
          { text: 'Los documentos que pide el formulario, que están en sus instrucciones' },
          { text: 'Los datos que mencione el formulario: domicilios, empleos, viajes y datos de familiares' },
        ],
      },
      {
        id: 'quien', nav: 'Para quién es', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Quien ya sabe qué formulario necesita y quiere ayuda para llenarlo' },
          { text: 'Si recibiste una solicitud de más pruebas (RFE) o una carta con fecha límite, habla de inmediato con un abogado o un representante acreditado: no las respondemos' },
          { text: 'Si no sabes qué formulario te toca, no empieces por aquí: habla antes con un abogado de inmigración o un representante acreditado' },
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
          { text: 'No te decimos qué formulario te toca: lo define tu trámite, tu abogado o la carta que recibiste de USCIS.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tu formulario o tu carta', body: 'Te atendemos por orden de llegada. Trae el formulario o la carta de USCIS, tu identificación y tus documentos.' },
      { title: 'Llenamos el formulario con tus datos', body: 'Tú nos das la información y nosotros la escribimos en el formulario, campo por campo.' },
      { title: 'Revisas y firmas tú', body: 'Lees cada respuesta. Si algo está mal, lo corregimos. Tú firmas tu formulario.' },
      { title: 'Lo enviamos por ti', body: 'Si el formulario se envía a USCIS por correo, lo enviamos nosotros y te damos una copia y el comprobante. Si se presenta en otro lugar, te decimos dónde.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Solicitud de residencia permanente', body: 'Te ayudamos a llenar los formularios de tu solicitud de green card.', href: '/inmigracion/residencia-permanente', image: { src: imgTramites, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' } },
      { title: 'Solicitud de ciudadanía americana (N-400)', body: 'Te ayudamos a llenar el formulario de ciudadanía con tus datos.', href: '/inmigracion/ciudadania-americana', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Contacto', body: 'Llámanos o ven a la oficina si no encuentras tu formulario en esta lista.', href: '/contacto', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Qué formularios llenan?', a: 'Los que tienen su propia página, que están en esta lista. Si el tuyo no aparece, llámanos antes de venir y te decimos si lo llenamos.' },
      { q: '¿Pueden decirme qué formulario necesito? ¿Necesito un abogado?', a: 'No. No decidimos qué formulario te corresponde ni si calificas. Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir).' },
      { q: '¿Puedo traer el formulario de otro sitio?', a: 'Sí. Tráelo y lo revisamos contigo: que tenga todos los campos, que los datos coincidan con tus documentos y que no falte nada de la lista oficial.' },
      { q: '¿Y si USCIS me mandó una carta pidiendo más pruebas?', a: 'No respondemos esas cartas. Tienen una fecha límite y una respuesta equivocada puede afectar tu trámite. Habla cuanto antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia.' },
      { q: '¿Y si quiero viajar fuera de Estados Unidos?', a: 'Un viaje puede afectar tu trámite migratorio. Antes de llenar cualquier formulario para viajar, habla con un abogado de inmigración o un representante acreditado por el Departamento de Justicia.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Other Immigration Forms Help | Las Vegas",
  description:
    "We help you fill out immigration forms not covered elsewhere, with the details you give us, in Las Vegas. We are not attorneys and give no legal advice.",
  breadcrumbLabel: "Other Immigration Forms Help in Las Vegas",
  service: { name: 'Other immigration forms help', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Immigration documents and support",
    heading: "Other Immigration Forms",
    headingAccent: "Help in Las Vegas",
    image: { src: heroImg, alt: 'Hand highlighting an instructions page next to a tabbed folder' },
    paragraphs: [
      'If you have a USCIS form that does not fit the other pages, we help you fill it out with your details. You decide every answer, review everything and sign. Service in English and Spanish. Walk-ins welcome.',
      'This page does not tell you which form you need: that is defined by your process, your attorney or the letter you received from USCIS. If you are not sure, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir).',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "form",
    intro: 'A form with an empty field or a misspelled detail can send your process back. We help you fill it out completely and with your details.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We go through each question on the form with you and check that the documents on the official list are there.' },
      { icon: 'support', title: 'You decide and sign', body: 'We fill out the form with the information you give us. You review every answer and sign it.' },
      { icon: 'idcard', title: 'We check it is complete', body: "We check that no field or document on the form's official list is missing." },
      { icon: 'clock', title: 'First come, first served', body: 'Walk-ins welcome, including evenings and Saturdays.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come to the office with your form or your USCIS letter. If you have questions before coming, call us.' },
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
          { text: 'If your form is not on this page, call us before you come and we will tell you whether we fill it out' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer and sign your own form' },
        ],
      },
      {
        id: 'paginas', nav: 'Own page', title: 'Processes with their own page',
        intro: 'If your form is one of these, it has its own page with more detail.',
        items: [
          { text: 'Family petition (I-130)', href: '/en/immigration/family-petitions' },
          { text: 'U.S. citizenship (N-400)', href: '/en/immigration/us-citizenship' },
          { text: 'DACA renewal', href: '/en/immigration/daca-renewal' },
          { text: 'Permanent residency', href: '/en/immigration/permanent-residency' },
          { text: 'Green card renewal (I-90)', href: '/en/immigration/residency-renewal' },
          { text: 'Work permit (I-765)', href: '/en/immigration/work-permit' },
          { text: 'Work permit renewal', href: '/en/immigration/work-permit-renewal' },
          { text: 'U.S. passport', href: '/en/immigration/us-passport' },
          { text: 'Social Security card', href: '/en/immigration/social-security-card' },
          { text: 'Affidavit of Support (I-864)', href: '/en/immigration/affidavit-of-support' },
        ],
      },
      {
        id: 'otros', nav: 'Other forms', title: 'Other forms we fill out',
        intro: 'We tell you what each one is so you can recognize it. Which one applies to you is set by your process, not by us.',
        items: [
          { text: 'I-130A: the spouse information that goes with an I-130 petition' },
          { text: 'I-864A: the contract between a sponsor and a household member who adds their income' },
          { text: 'I-751: to remove the conditions on a 2-year green card' },
          { text: 'I-131: travel document or reentry permit. Before you travel, talk with an attorney: we do not decide whether it is right for you' },
          { text: 'N-565: to replace the document that proves your naturalization or citizenship' },
          { text: 'AR-11: change of address notice to USCIS' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'The instructions for each form give the exact list. If something is missing, call us before you come.',
        items: [
          { text: 'Your valid photo ID' },
          { text: 'The form or the USCIS letter you received, if you have it' },
          { text: 'Your USCIS receipt or approval notice (Form I-797), if you have one' },
          { text: 'The documents the form asks for, which are listed in its instructions' },
          { text: 'The details the form mentions: addresses, jobs, trips and family details' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'People who already know which form they need and want help filling it out' },
          { text: 'If you received a request for evidence (RFE) or a letter with a deadline, speak right away with an attorney or an accredited representative: we do not respond to them' },
          { text: 'If you do not know which form applies to you, do not start here: speak first with an immigration attorney or an accredited representative' },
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
          { text: 'We do not tell you which form applies to you: that is defined by your process, your attorney or the letter you received from USCIS.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Bring your form or your letter', body: 'Walk-ins welcome, first come, first served. Bring the form or the USCIS letter, your ID and your documents.' },
      { title: 'We fill out the form with your details', body: 'You give us the information and we write it on the form, field by field.' },
      { title: 'You review and sign', body: 'You read every answer. If something is wrong, we fix it. You sign your own form.' },
      { title: 'We mail it for you', body: 'If the form is mailed to USCIS, we mail it and give you a copy and the receipt. If it is filed somewhere else, we tell you where.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Permanent residency application', body: 'We help you fill out the forms for your green card application.', href: '/en/immigration/permanent-residency', image: { src: imgTramites, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and wine-colored notebooks' } },
      { title: 'U.S. citizenship application (N-400)', body: 'We help you fill out the citizenship form with your details.', href: '/en/immigration/us-citizenship', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'Contact', body: 'Call us or come to the office if you do not find your form on this list.', href: '/en/contact', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a gray suit seated at his desk in the office" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    items: [
      { q: 'Which forms do you fill out?', a: 'The ones with their own page, which are on this list. If yours is not listed, call us before you come and we will tell you whether we fill it out.' },
      { q: 'Can you tell me which form I need? Do I need an attorney?', a: 'No. We do not decide which form applies to you or whether you qualify. If you do not know which process applies to you, or you have a criminal record, a deportation order, a prior denial or questions about your status, speak first with an immigration attorney or a representative accredited by the Department of Justice (official list at justice.gov/eoir).' },
      { q: 'Can I bring a form I got somewhere else?', a: 'Yes. Bring it and we go over it with you: that every field is filled in, that the details match your documents and that nothing on the official list is missing.' },
      { q: 'What if USCIS sent me a letter asking for more evidence?', a: 'We do not respond to those letters. They have a deadline, and a wrong answer can affect your process. Speak as soon as possible with an immigration attorney or a representative accredited by the Department of Justice.' },
      { q: 'What if I want to travel outside the United States?', a: 'A trip can affect your immigration process. Before filling out any form to travel, talk with an immigration attorney or a Department of Justice accredited representative.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
