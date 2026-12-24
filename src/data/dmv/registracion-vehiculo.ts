import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { NOTICE, NO_CUBRE_DMV, NO_CUBRE_DMV_EN } from './shared';

import imgAuto from '../../assets/images/dmv/datamultiservices-dmv-registracion-vehiculo-las-vegas.webp';
import imgCorralon from '../../assets/images/dmv/datamultiservices-dmv-duplicado-titulo-las-vegas.webp';
import imgFormulario from '../../assets/images/dmv/datamultiservices-dmv-formularios-dmv-las-vegas.webp';
import imgLaptop from '../../assets/images/dmv/datamultiservices-dmv-citas-dmv-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';

const es: ServicePageContent = {
  title: 'Servicios de Registración de Vehículo en Nevada | Las Vegas',
  description: 'Te ayudamos a preparar tu registración de vehículo en Nevada en español: seguro, emisiones en Clark County y documentos. No somos el DMV ni abogados.',
  breadcrumbLabel: 'Servicios de Registración de Vehículo en Las Vegas',
  service: { name: 'Servicios de registración de vehículo', serviceType: 'Vehicle registration document preparation' },
  hero: {
    eyebrow: 'Servicios DMV',
    heading: 'Servicios de Registración de Vehículo',
    headingAccent: 'en Las Vegas',
    image: { src: imgAuto, alt: 'Mujer con una carpeta de papeles y las llaves del carro sobre las cajas de mudanza en la cajuela' },
    notice: NOTICE.es,
    paragraphs: [
      'Si te mudaste a Nevada o compraste un vehículo, el DMV te pide registrarlo. Aquí te ayudamos a preparar y presentar tu registración, en español, con tus datos y tus documentos. Quien llega de otro estado tiene 30 días desde que se hace residente o saca su licencia, lo que ocurra primero.',
      'El DMV decide si aprueba tu registración. No somos el DMV ni damos asesoría legal. Te atendemos por orden de llegada, sin cita.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué preparar tu registración con',
    headingAccent: 'nosotros',
    intro: 'La registración falla casi siempre por un documento que falta: el seguro, la prueba de emisiones o el título. Los repasamos contigo antes de que vayas.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué pide el DMV para registrar tu vehículo, sin tecnicismos.' },
      { icon: 'support', title: 'Lista de documentos', body: 'Armamos contigo la lista según tu caso: vehículo de otro estado, comprado a un particular o remolque.' },
      { icon: 'idcard', title: 'Tú decides y tú firmas', body: 'Preparamos con la información que tú nos das. Tú revisas y firmas el formulario.' },
      { icon: 'pin', title: 'Conocemos Clark County', body: 'En Clark County se pide una prueba de emisiones aprobada antes de registrar. Te decimos si tu vehículo la necesita.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tus documentos originales. Te decimos cómo llegar.' },
      { icon: 'clock', title: 'Por orden de llegada', body: 'Te atendemos sin cita. Si es urgente, llámanos antes de venir.' },
    ],
  },
  includes: {
    eyebrow: 'Antes de venir',
    heading: 'Todo lo que incluye',
    headingAccent: 'este servicio',
    groups: [
      {
        id: 'incluye',
        nav: 'Qué incluye',
        title: 'Qué incluye este servicio',
        items: [
          { text: 'Te ayudamos a preparar tu registración con tus datos. Tú la revisas y la firmas' },
          { text: 'Llenamos la solicitud de registración (formulario VP 222) con la información que tú nos das', href: '/dmv/formularios-dmv', description: 'Mira cómo te ayudamos con los formularios.' },
          { text: 'Revisamos que tengas el seguro de Nevada, los documentos de propiedad y la prueba de emisiones si hace falta' },
          { text: 'Te explicamos qué pasa con un vehículo de otro estado: placas, registro anterior y la inspección de VIN que el DMV puede pedir' },
          { text: 'Tú revisas todo y decides cada respuesta' },
        ],
      },
      {
        id: 'requisitos',
        nav: 'Qué pide el DMV',
        title: 'Qué pide el DMV para registrar un vehículo',
        intro: 'Según el DMV de Nevada, en términos generales:',
        items: [
          { text: 'Seguro de una aseguradora con licencia en Nevada: una póliza de otro estado no sirve. Debe estar vigente a la fecha de registración y los nombres deben coincidir con el título' },
          { text: 'En Clark County, una prueba de emisiones aprobada antes de registrar o renovar. Hay exenciones, por ejemplo algunos vehículos nuevos. Te decimos si tu vehículo la necesita' },
          { text: 'El título del vehículo, salvo que lo tenga el acreedor, y la lectura del odómetro' },
          { text: 'Si viene de otro estado: su registro anterior y sus placas, y el DMV puede pedir una inspección del número de identificación (VIN)' },
          { text: 'Remolques de carga o de viaje: se registran y titulan como los vehículos, con exención de seguro, odómetro y emisiones' },
          { text: 'Las tarifas del DMV se pagan al DMV, aparte de nuestro servicio' },
        ],
      },
      {
        id: 'documentos',
        nav: 'Qué traer',
        title: 'Qué traer a tu visita',
        intro: 'No necesitas todo para empezar. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu identificación' },
          { text: 'El título del vehículo y, si viene de otro estado, su registro anterior y las placas' },
          { text: 'Tu seguro de Nevada con los datos del vehículo' },
          { text: 'El resultado de la prueba de emisiones, si tu vehículo la necesita' },
          { text: 'Una forma de pago para las tarifas del DMV' },
        ],
      },
      {
        id: 'no-cubre',
        nav: 'Lo que no cubre',
        title: 'Lo que no cubre',
        tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          ...NO_CUBRE_DMV.map((text) => ({ text })),
          { text: 'No hacemos pruebas de emisiones ni vendemos seguros.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven con tus documentos', body: 'Te atendemos por orden de llegada. Trae tu identificación y lo que tengas del vehículo.' },
      { title: 'Revisamos qué te falta', body: 'Confirmamos contigo el seguro, el título, las placas y si tu vehículo necesita prueba de emisiones.' },
      { title: 'Preparamos tu registración', body: 'Llenamos la solicitud con la información que tú nos das. Tú revisas cada respuesta.' },
      { title: 'Revisas, firmas y vas al DMV', body: 'Lees todo con calma y firmas. Tú presentas la registración en el DMV, que decide si la aprueba.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Duplicado de título de vehículo o remolque', body: 'Si perdiste el título, te ayudamos a preparar el duplicado.', href: '/dmv/duplicado-titulo', image: { src: imgCorralon, alt: 'Hombre buscando un papel en una carpeta apoyada en su remolque' } },
      { title: 'Servicios para tu cita del DMV', body: 'Te ayudamos a sacar tu cita, que es gratis, y a preparar tus documentos.', href: '/dmv/citas-dmv', image: { src: imgLaptop, alt: 'Trabajadora sacando una cita en su celular durante su descanso' } },
      { title: 'Servicios de formularios DMV', body: 'Preparamos tus formularios con tus datos, en español.', href: '/dmv/formularios-dmv', image: { src: imgFormulario, alt: 'Hombre mayor llenando un formulario en la mesa del patio, junto a sus documentos y lentes de lectura' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    items: [
      { q: '¿Cuánto tiempo tengo para registrar mi vehículo en Nevada?', a: 'Según el DMV, 30 días desde que estableces tu residencia en Nevada o sacas tu licencia de Nevada, lo que ocurra primero.' },
      { q: '¿Sirve el seguro de otro estado?', a: 'No. El DMV pide un seguro de una aseguradora con licencia en Nevada, con vigencia a la fecha de registración y con los mismos nombres que el título.' },
      { q: '¿Necesito prueba de emisiones?', a: 'En Clark County, la mayoría de los vehículos de gasolina la necesita antes de registrar. Hay exenciones, por ejemplo algunos vehículos nuevos. Los remolques están exentos. Revisamos tu caso contigo.' },
      { q: '¿Qué pasa si mi vehículo viene de otro estado?', a: 'Trae tu registro anterior, tus placas y el título. El DMV puede pedir una inspección del VIN. Te decimos qué llevar según tu caso.' },
      { q: '¿Pueden registrar mi vehículo sin que yo vaya?', a: 'No. Preparamos la registración contigo en la oficina, con tus datos. Tú la revisas, la firmas y la presentas en el DMV, que decide si la aprueba.' },
      { q: '¿Me acompañan al DMV?', a: 'No. Te dejamos los formularios y los documentos listos, y tú presentas el trámite.' },
      { q: '¿Ayudan con la renovación anual?', a: 'Sí, llenamos los formularios con tus datos y revisamos qué te falta. Muchas renovaciones se hacen en línea o en un kiosco del DMV, sin formulario. En Clark County, la mayoría de los vehículos de gasolina necesita antes la prueba de emisiones.' },
      { q: '¿Cuánto cuesta la registración?', a: 'Las tarifas del DMV se pagan al DMV y dependen del vehículo. Nuestro servicio se cobra aparte: te decimos el costo antes de empezar.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Vehicle Registration Services in Nevada | Las Vegas',
  description: 'We help you prepare your Nevada vehicle registration in English or Spanish: insurance, Clark County emissions and documents. Not the DMV or attorneys.',
  breadcrumbLabel: 'Vehicle Registration Services in Las Vegas',
  service: { name: 'Vehicle registration services', serviceType: 'Vehicle registration document preparation' },
  hero: {
    eyebrow: 'DMV Services',
    heading: 'Vehicle Registration Services',
    headingAccent: 'in Las Vegas',
    image: { src: imgAuto, alt: 'Woman holding a folder of papers and her car keys over the moving boxes in her trunk' },
    notice: NOTICE.en,
    paragraphs: [
      'If you moved to Nevada or bought a vehicle, the DMV asks you to register it. We help you prepare and file your registration, in English or Spanish, with your information and your documents. Someone arriving from another state has 30 days from becoming a resident or getting a license, whichever comes first.',
      'The DMV decides whether to approve your registration. We are not the DMV and do not give legal advice. Walk-ins welcome, first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why prepare your registration with',
    headingAccent: 'us',
    intro: 'Registration most often fails because of a missing document: insurance, the emissions test or the title. We go over them with you before you go.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what the DMV asks for to register your vehicle, in plain language.' },
      { icon: 'support', title: 'Document list', body: 'We build the list with you for your case: a vehicle from another state, bought from a private seller, or a trailer.' },
      { icon: 'idcard', title: 'You decide and you sign', body: 'We prepare with the information you give us. You review and sign the form.' },
      { icon: 'pin', title: 'We know Clark County', body: 'In Clark County a passing emissions test is asked for before registration. We tell you whether your vehicle needs one.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your original documents. We tell you how to get here.' },
      { icon: 'clock', title: 'First come, first served', body: 'Walk-ins welcome. If it is urgent, call us before you come.' },
    ],
  },
  includes: {
    eyebrow: 'Before you visit',
    heading: 'Everything included',
    headingAccent: 'in this service',
    groups: [
      {
        id: 'incluye',
        nav: "What's included",
        title: 'What this service includes',
        items: [
          { text: 'We help you prepare your registration with your information. You review it and sign it' },
          { text: 'We fill out the registration application (form VP 222) with the information you give us', href: '/en/dmv/dmv-forms', description: 'See how we help with forms.' },
          { text: 'We check that you have Nevada insurance, ownership documents and the emissions test if needed' },
          { text: 'We explain what happens with a vehicle from another state: plates, previous registration and the VIN inspection the DMV may ask for' },
          { text: 'You review everything and decide every answer' },
        ],
      },
      {
        id: 'requisitos',
        nav: 'What the DMV asks for',
        title: 'What the DMV asks for to register a vehicle',
        intro: 'According to the Nevada DMV, in general terms:',
        items: [
          { text: 'Insurance from a carrier licensed in Nevada: an out-of-state policy does not work. It must be in effect on the registration date and the names must match the title' },
          { text: 'In Clark County, a passing emissions test before registering or renewing. There are exemptions, for example some new vehicles. We tell you whether your vehicle needs one' },
          { text: 'The vehicle title, unless a lienholder holds it, and the odometer reading' },
          { text: 'If it comes from another state: its previous registration and plates, and the DMV may ask for a vehicle identification number (VIN) inspection' },
          { text: 'Cargo and travel trailers: registered and titled like vehicles, with an exemption from insurance, odometer and emissions requirements' },
          { text: 'DMV fees are paid to the DMV, separately from our service' },
        ],
      },
      {
        id: 'documentos',
        nav: 'What to bring',
        title: 'What to bring to your visit',
        intro: 'You do not need everything to get started. If something is missing, call us before you come.',
        items: [
          { text: 'Your ID' },
          { text: 'The vehicle title and, if it comes from another state, its previous registration and plates' },
          { text: 'Your Nevada insurance showing the vehicle details' },
          { text: 'The emissions test result, if your vehicle needs one' },
          { text: 'A way to pay the DMV fees' },
        ],
      },
      {
        id: 'no-cubre',
        nav: "What's not covered",
        title: "What's not covered",
        tone: 'exclude',
        intro: 'We would rather you know from the start.',
        items: [
          ...NO_CUBRE_DMV_EN.map((text) => ({ text })),
          { text: 'We do not perform emissions tests or sell insurance.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Come in with your documents', body: 'Walk-ins welcome, first come, first served. Bring your ID and whatever you have for the vehicle.' },
      { title: 'We check what is missing', body: 'We confirm with you the insurance, the title, the plates and whether your vehicle needs an emissions test.' },
      { title: 'We prepare your registration', body: 'We fill out the application with the information you give us. You review every answer.' },
      { title: 'You review, sign and go to the DMV', body: 'You read everything calmly and sign. You file the registration at the DMV, which decides whether to approve it.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Duplicate title for a vehicle or trailer', body: 'If you lost the title, we help you prepare the duplicate.', href: '/en/dmv/title-duplicate', image: { src: imgCorralon, alt: 'Man looking for a paper in a folder resting on his trailer' } },
      { title: 'Services for your DMV appointment', body: 'We help you get your appointment, which is free, and prepare your documents.', href: '/en/dmv/dmv-appointments', image: { src: imgLaptop, alt: 'Worker booking an appointment on her phone during her break' } },
      { title: 'DMV form preparation services', body: 'We prepare your forms with your information, in plain language.', href: '/en/dmv/dmv-forms', image: { src: imgFormulario, alt: 'Older man filling out a form at a patio table, next to his documents and reading glasses' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    items: [
      { q: 'How long do I have to register my vehicle in Nevada?', a: 'According to the DMV, 30 days from establishing your Nevada residency or getting your Nevada license, whichever comes first.' },
      { q: 'Does out-of-state insurance work?', a: 'No. The DMV asks for insurance from a carrier licensed in Nevada, in effect on the registration date and with the same names as the title.' },
      { q: 'Do I need an emissions test?', a: 'In Clark County, most gasoline vehicles need one before registering. There are exemptions, for example some new vehicles. Trailers are exempt. We go over your case with you.' },
      { q: 'What if my vehicle comes from another state?', a: 'Bring your previous registration, your plates and the title. The DMV may ask for a VIN inspection. We tell you what to bring for your case.' },
      { q: 'Can you handle my registration without me coming in?', a: 'No. We prepare the registration with you in the office, with your information. You review it, sign it and file it at the DMV, which decides whether to approve it.' },
      { q: 'Do you go with me to the DMV?', a: 'No. We leave your forms and documents ready, and you file the transaction.' },
      { q: 'Do you help with the annual renewal?', a: 'Yes, we fill out the forms with your information and check what is missing. Many renewals are done online or at a DMV kiosk, without a form. In Clark County, most gasoline vehicles need an emissions test first.' },
      { q: 'How much does registration cost?', a: 'DMV fees are paid to the DMV and depend on the vehicle. Our service is charged separately: we tell you the cost before we start.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
