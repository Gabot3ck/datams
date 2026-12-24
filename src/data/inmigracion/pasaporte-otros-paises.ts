import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/inmigracion/datamultiservices-inmigracion-pasaporte-otros-paises-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgApostillas from '../../assets/images/megamenu/datamultiservices-notary-apostillas.webp';
import imgAsesor from '../../assets/images/office/datamultiservices-asesor-oficina.webp';

const es: ServicePageContent = {
  title: "Pasaporte de tu País de Origen | Las Vegas",
  description:
    "Te ayudamos con los formularios y requisitos del pasaporte de tu país de origen, que emite tu consulado, en español, en Las Vegas. No somos el consulado.",
  breadcrumbLabel: "Pasaporte de tu País de Origen en Las Vegas",
  service: { name: 'Pasaporte de tu país de origen', serviceType: 'Foreign passport form preparation' },
  hero: {
    eyebrow: "Pasaporte de otro país",
    heading: "Pasaporte de tu País de Origen",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Costurera con su pasaporte antiguo junto a la máquina de coser' },
    paragraphs: [
      'El pasaporte de tu país de origen lo emite tu consulado, no nosotros ni el gobierno de Estados Unidos. Te ayudamos a revisar los requisitos que publica tu consulado y a llenar los formularios que pide, con tus datos y en español. Atendemos pasaportes de México y de otros países.',
      'Cada consulado decide qué documentos pide, cuándo atiende y si acepta tu solicitud. Antes de venir, revisa el sitio de tu consulado. Si tienes dudas, llámanos.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para el pasaporte de",
    headingAccent: "tu país",
    intro: 'Cada consulado pide cosas distintas y es fácil equivocarse. Te ayudamos a llegar con todo listo y te decimos con claridad qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te leemos cada pregunta del formulario en español y revisamos que estén los documentos de la lista oficial.' },
      { icon: 'support', title: 'Tú decides cada respuesta', body: 'Escribimos lo que tú nos dictas y lo que dicen tus documentos. Tú revisas todo.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los documentos de la lista que publica tu consulado antes de que vayas.' },
      { icon: 'pin', title: 'Según tu país', body: 'Los requisitos cambian de país en país. Te ayudamos a revisar los de tu consulado.' },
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
          { text: 'Te ayudamos a revisar los requisitos que publica tu consulado' },
          { text: 'Te ayudamos a llenar con tus datos los formularios que pide tu consulado' },
          { text: 'Revisamos que tengas a la mano los documentos de la lista de tu consulado' },
          { text: 'Tú decides cada respuesta, revisas todo y firmas lo que te corresponda' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'La lista depende de tu país y la publica tu consulado. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Identificación vigente con foto' },
          { text: 'Tu pasaporte actual, si tienes uno' },
          { text: 'Tu acta de nacimiento y los otros documentos que pida tu consulado' },
          { text: 'Si es para tu hijo nacido en Estados Unidos: su acta de nacimiento americana' },
          { text: 'Las fotos que pida tu consulado, si las pide. No las tomamos en la oficina' },
        ],
      },
      {
        id: 'quien', nav: 'Quién puede usarlo', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que necesitan el pasaporte de su país de origen y quieren ayuda con los formularios y los requisitos' },
          { text: 'Padres que quieren el pasaporte mexicano para un hijo nacido en Estados Unidos' },
          { text: 'Pasaporte americano', href: '/inmigracion/pasaporte-americano', description: '¿Necesitas el pasaporte de Estados Unidos? Lo emite el Departamento de Estado y tiene su propia página.' },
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
          { text: 'No somos el consulado, no emitimos pasaportes y no pedimos la cita por ti: la cita se pide en el consulado.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tus documentos', body: 'Te atendemos por orden de llegada. Trae tu identificación y tus documentos, y dinos de qué país es tu pasaporte.' },
      { title: 'Revisamos los requisitos y llenamos tu formulario', body: 'Repasamos contigo lo que publica tu consulado y llenamos el formulario con lo que tú nos dictas.' },
      { title: 'Revisas y firmas', body: 'Lees el formulario completo con calma. Si algo no es correcto, se cambia. Nosotros no firmamos por ti.' },
      { title: 'Pides tu cita y vas al consulado', body: 'La cita la pides tú en el consulado y vas tú. Cada consulado decide sus requisitos y sus tiempos.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Pasaporte americano', body: 'El pasaporte de Estados Unidos lo emite el Departamento de Estado y tiene su propia página.', href: '/inmigracion/pasaporte-americano', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
      { title: 'Apostilla de acta de nacimiento', body: 'Si tu consulado o una oficina de otro país te pide el acta de Nevada apostillada, mira esta página.', href: '/notary-public/apostillas-actas', image: { src: imgApostillas, alt: 'Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo' } },
      { title: 'Traducciones para inmigración', body: 'Traducción completa al inglés de tus documentos para USCIS.', href: '/inmigracion/traducciones-certificadas', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Dónde se saca el pasaporte de mi país y quién pide la cita?', a: 'En el consulado de tu país. Nosotros no lo emitimos. La cita la pides tú en el consulado, y cada consulado publica sus propios requisitos y tiempos.' },
      { q: '¿Qué documentos suelen pedir?', a: 'Depende de tu país. Suelen pedir una identificación, tu acta de nacimiento y, en algunos casos, tu pasaporte anterior. La lista oficial la publica tu consulado.' },
      { q: '¿Es lo mismo que un pasaporte americano?', a: 'No. Es otro documento y lo emite otra autoridad. El pasaporte americano tiene su propia página.' },
      { q: '¿Y el pasaporte de mi hijo nacido en Estados Unidos?', a: 'Sí, te ayudamos a llenar los formularios con los datos que tú nos das. Si es el pasaporte mexicano, primero se registra el nacimiento de tu hijo en el consulado de México, y después se pide el pasaporte. Son dos trámites y las citas las pides tú. El consulado decide qué documentos pide. Para otros países, pregunta en tu consulado.' },
      { q: '¿Necesito un abogado?', a: 'Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir). Nosotros solo llenamos formularios con la información que tú nos das.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Foreign Passport Form Help | Las Vegas",
  description:
    "We help with the forms and requirements for a passport from your home country, which your consulate issues, in Las Vegas. We are not a consulate.",
  breadcrumbLabel: "Foreign Passport Form Help in Las Vegas",
  service: { name: 'Passport from your home country', serviceType: 'Foreign passport form preparation' },
  hero: {
    eyebrow: "Passport from another country",
    heading: "Foreign Passport",
    headingAccent: "Form Help in Las Vegas",
    image: { src: heroImg, alt: 'Seamstress holding her old passport by her sewing machine' },
    paragraphs: [
      'The passport from your home country is issued by your consulate, not by us or by the U.S. government. We help you review the requirements your consulate publishes and fill out the forms it asks for, with your details. We help with passports from Mexico and other countries. Service in English and Spanish.',
      'Each consulate decides which documents it asks for, when it serves the public and whether it accepts your application. Before you come, check your consulate\'s website. If you have questions, call us.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your home-country",
    headingAccent: "passport",
    intro: 'Each consulate asks for different things and it is easy to make a mistake. We help you arrive with everything ready and tell you clearly what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We go through each question on the form with you and check that the documents on the official list are there.' },
      { icon: 'support', title: 'You decide every answer', body: 'We write what you tell us and what your documents say. You review everything.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the documents on the list your consulate publishes before you go.' },
      { icon: 'pin', title: 'Depends on your country', body: 'Requirements change from country to country. We help you review those of your consulate.' },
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
          { text: 'We help you review the requirements your consulate publishes' },
          { text: 'We help you fill out, with your details, the forms your consulate asks for' },
          { text: 'We check that you have on hand the documents on your consulate\'s list' },
          { text: 'You decide every answer, review everything and sign whatever applies to you' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'The list depends on your country and your consulate publishes it. If something is missing, call us before you come.',
        items: [
          { text: 'Valid photo ID' },
          { text: 'Your current passport, if you have one' },
          { text: 'Your birth certificate and any other documents your consulate asks for' },
          { text: 'If it is for your child born in the United States: their U.S. birth certificate' },
          { text: 'Any photos your consulate asks for, if it does. We do not take them at the office' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: "Who it's for",
        items: [
          { text: 'People who need a passport from their home country and want help with the forms and requirements' },
          { text: 'Parents who want a Mexican passport for a child born in the United States' },
          { text: 'U.S. passport', href: '/en/immigration/us-passport', description: 'Need a U.S. passport? The State Department issues it, and it has its own page.' },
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
          { text: 'We are not the consulate, we do not issue passports and we do not book your consulate appointment for you: you request it from the consulate.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come in with your documents', body: 'Walk-ins welcome, first come, first served. Bring your ID and your documents, and tell us which country your passport is from.' },
      { title: 'We review the requirements and fill out your form', body: 'We go over what your consulate publishes with you and fill out the form with what you tell us.' },
      { title: 'You review and sign', body: 'You read the whole form without rushing. If something is wrong, we change it. We do not sign for you.' },
      { title: 'You request your appointment and go to the consulate', body: 'You request the appointment from the consulate and attend yourself. Each consulate decides its own requirements and timelines.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'U.S. passport', body: 'The U.S. passport is issued by the State Department and has its own page.', href: '/en/immigration/us-passport', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with a sign on the glass" } },
      { title: 'Apostille for a birth certificate', body: 'If your consulate or an office in another country asks for your Nevada birth certificate with an apostille, see this page.', href: '/en/notary-public/apostille-birth-certificate', image: { src: imgApostillas, alt: 'Official document with a gold seal and burgundy ribbons on a desk, with a globe in the background' } },
      { title: 'Translations for Immigration', body: 'Complete English translations of your documents for USCIS.', href: '/en/immigration/certified-translations', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    items: [
      { q: 'Where do I get my home-country passport, and who requests the appointment?', a: 'At your country\'s consulate. We do not issue it. You request the appointment from the consulate, and each consulate publishes its own requirements and timelines.' },
      { q: 'What documents do they usually ask for?', a: 'It depends on your country. They usually ask for an ID, your birth certificate and, in some cases, your previous passport. Your consulate publishes the official list.' },
      { q: 'Is it the same as a U.S. passport?', a: 'No. It is a different document issued by a different authority. The U.S. passport has its own page.' },
      { q: 'What about a passport for my child born in the United States?', a: 'Yes, we help you fill out the forms with the information you give us. For a Mexican passport, you first register your child\'s birth at the Mexican consulate, and then apply for the passport. These are two separate processes, and you request the appointments. The consulate decides which documents it asks for. For other countries, ask your consulate.' },
      { q: 'Do I need an attorney?', a: 'If you are not sure which process applies to you, or you have a criminal record, a removal order, a prior denial or questions about your status, talk first with an immigration attorney or a Department of Justice accredited representative (official list at justice.gov/eoir). We only fill out forms with the information you give us.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
