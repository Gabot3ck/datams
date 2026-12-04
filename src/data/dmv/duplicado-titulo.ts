import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';
import { NOTICE, NO_CUBRE_DMV, NO_CUBRE_DMV_EN } from './shared';

import imgAuto from '../../assets/images/megamenu/datamultiservices-dmv.webp';
import imgCorralon from '../../assets/images/notary-public/datamultiservices-notary-public-autorizacion-vehiculo-corralon-las-vegas.webp';
import imgFormulario from '../../assets/images/inmigracion/datamultiservices-inmigracion-formularios-inmigracion-las-vegas.webp';
import imgLaptop from '../../assets/images/megamenu/datamultiservices-otros.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';

const es: ServicePageContent = {
  title: 'Duplicado de Título de Vehículo o Remolque | Las Vegas',
  description: '¿Perdiste el título de tu vehículo o remolque? Te ayudamos a preparar el formulario de duplicado del DMV de Nevada, en español. No somos el DMV.',
  breadcrumbLabel: 'Duplicado de Título de Vehículo o Remolque en Las Vegas',
  service: { name: 'Duplicado de título de vehículo o remolque', serviceType: 'Duplicate vehicle title application preparation' },
  hero: {
    eyebrow: 'Servicios DMV',
    heading: 'Duplicado de Título de Vehículo o Remolque',
    headingAccent: 'en Las Vegas',
    image: { src: imgCorralon, alt: 'Manos sostienen una hoja firmada y unas llaves frente a una reja de malla, con carros y una grúa de plataforma estacionados al fondo' },
    notice: NOTICE.es,
    paragraphs: [
      'Si perdiste, te robaron o se dañó el título de tu carro, tu camioneta o tu remolque, el DMV de Nevada puede emitir un duplicado. Aquí te ayudamos a preparar la solicitud (formulario VP 012), en español, con tus datos.',
      'Este trámite es para vehículos y remolques titulados en Nevada. No somos el DMV: el DMV decide si emite el duplicado. No somos abogados ni damos asesoría legal. Te atendemos por orden de llegada.',
    ],
  },
  features: {
    eyebrow: 'Por qué elegirnos',
    heading: 'Por qué pedir tu duplicado con',
    headingAccent: 'nosotros',
    intro: 'La solicitud la firma el dueño legal y debe firmarse ante alguien autorizado. Te explicamos quién firma y qué llevar, antes de que vayas.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos el formulario VP 012 campo por campo, sin tecnicismos.' },
      { icon: 'idcard', title: 'Te decimos quién firma', body: 'Lo firma el dueño legal que consta en el DMV. Si hay un acreedor, el acreedor cuenta como dueño.' },
      { icon: 'support', title: 'Revisamos tus datos', body: 'Comparamos los datos del formulario con los de tu registración y tu identificación.' },
      { icon: 'pin', title: 'Vehículos y remolques', body: 'Autos, camionetas, motos y remolques de carga o de viaje titulados en Nevada.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu identificación y los datos del vehículo. Te decimos cómo llegar.' },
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
          { text: 'Te ayudamos a preparar la solicitud de duplicado de título (formulario VP 012) con tus datos', href: '/dmv/formularios-dmv', description: 'Mira cómo te ayudamos con los formularios.' },
          { text: 'Revisamos que el vehículo o remolque esté titulado en Nevada y quién es el dueño legal ante el DMV' },
          { text: 'Te decimos ante quién se firma el formulario y qué documentos llevar' },
          { text: 'Si necesitas firmar ante notary public, puedes hacerlo en nuestra oficina' },
          { text: 'Tú decides cada respuesta y revisas todo antes de firmar' },
        ],
      },
      {
        id: 'requisitos',
        nav: 'Qué pide el DMV',
        title: 'Qué pide el DMV para un duplicado',
        intro: 'Según el DMV de Nevada:',
        items: [
          { text: 'Lo firma el dueño legal que consta en el DMV: el acreedor si hay un préstamo, el arrendador si es arrendado, o el dueño registrado' },
          { text: 'Sirve para un vehículo cuyo último título se emitió en Nevada. Si se tituló por última vez en otro estado, el duplicado se pide a ese estado' },
          { text: 'La solicitud debe firmarse ante un notary public o ante un representante autorizado del DMV' },
          { text: 'Si el préstamo ya se pagó y el título es impreso, el dueño registrado puede firmar si incluye la liberación del acreedor firmada ante notary public' },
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
          { text: 'Los datos del vehículo o remolque: número de identificación (VIN), marca, año y placa' },
          { text: 'Tu registración, si la tienes' },
          { text: 'Si hubo un préstamo y ya lo pagaste, la liberación del acreedor' },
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
          { text: 'No firmamos por ti ni decidimos quién es el dueño legal: eso consta en el DMV.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Sin complicaciones',
    heading: '¿Cómo',
    headingAccent: 'funciona?',
    steps: [
      { title: 'Ven con tus datos', body: 'Te atendemos por orden de llegada. Trae tu identificación y los datos del vehículo o remolque.' },
      { title: 'Confirmamos quién firma', body: 'Revisamos contigo quién es el dueño legal ante el DMV y que el título se emitió en Nevada.' },
      { title: 'Preparamos la solicitud', body: 'Llenamos el formulario VP 012 con la información que tú nos das. Tú revisas cada respuesta.' },
      { title: 'Firmas y presentas', body: 'Firmas ante un notary public o un representante autorizado del DMV. El DMV decide si emite el duplicado.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Servicios relacionados',
    heading: 'También te puede',
    headingAccent: 'interesar',
    cards: [
      { title: 'Servicios de registración de vehículo', body: 'Te ayudamos a preparar tu registración con tus datos.', href: '/dmv/registracion-vehiculo', image: { src: imgAuto, alt: 'Mano que apoya un sobre blanco con unas llaves de auto sobre el techo de un carro color arena, con montañas del desierto al fondo' } },
      { title: 'Servicios de formularios DMV', body: 'Preparamos tus formularios con tus datos, en español.', href: '/dmv/formularios-dmv', image: { src: imgFormulario, alt: 'Mujer resaltando con un marcador amarillo un renglón de un documento, junto a unas carpetas y una taza de té sobre una mesa de madera' } },
      { title: 'Servicios para tu cita del DMV', body: 'Te ayudamos a sacar tu cita, que es gratis, y a preparar tus documentos.', href: '/dmv/citas-dmv', image: { src: imgLaptop, alt: 'Hombre escribiendo en una laptop con un formulario en línea, junto a un currículum, una pluma, un café helado y un teléfono con un calendario' } },
    ],
  },
  faq: {
    kicker: 'Resolvemos tus dudas',
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Quién puede pedir el duplicado del título?', a: 'El dueño legal que consta en el DMV. Si hay un préstamo, es el acreedor. Si es arrendado, es quien arrienda. Si no, es el dueño registrado. Te ayudamos a confirmarlo antes de llenar el formulario.' },
      { q: '¿Sirve para remolques?', a: 'Los remolques de carga y de viaje se registran y titulan como los vehículos. Antes de preparar tu solicitud confirmamos contigo que el remolque está titulado en Nevada.' },
      { q: '¿Y si mi vehículo se tituló en otro estado?', a: 'Entonces el duplicado se pide al estado donde se emitió el último título, no al DMV de Nevada. Te explicamos cómo identificarlo.' },
      { q: '¿Dónde se firma la solicitud?', a: 'Ante un notary public o ante un representante autorizado del DMV. Puedes firmar ante notary public en nuestra oficina.' },
      { q: '¿Cuánto tarda el DMV en emitirlo?', a: 'Lo decide el DMV y no prometemos un plazo. Te decimos qué indica el DMV cuando preparamos tu solicitud.' },
    ],
  },
};

const en: ServicePageContent = {
  title: 'Vehicle or Trailer Title Duplicate | Las Vegas',
  description: 'Lost the title to your vehicle or trailer? We help you prepare the Nevada DMV duplicate title form, in English or Spanish. We are not the DMV.',
  breadcrumbLabel: 'Duplicate Title for a Vehicle or Trailer in Las Vegas',
  service: { name: 'Duplicate title for a vehicle or trailer', serviceType: 'Duplicate vehicle title application preparation' },
  hero: {
    eyebrow: 'DMV Services',
    heading: 'Duplicate Title for a Vehicle or Trailer',
    headingAccent: 'in Las Vegas',
    image: { src: imgCorralon, alt: 'Hands holding a signed sheet of paper and car keys in front of a chain-link fence, with parked cars and a flatbed tow truck in the background' },
    notice: NOTICE.en,
    paragraphs: [
      'If the title to your car, truck or trailer was lost, stolen or damaged, the Nevada DMV can issue a duplicate. We help you prepare the application (form VP 012), in English or Spanish, with your information.',
      'This service is for vehicles and trailers titled in Nevada. We are not the DMV: the DMV decides whether to issue the duplicate. We are not attorneys and do not give legal advice. Walk-ins welcome, first come, first served.',
    ],
  },
  features: {
    eyebrow: 'Why choose us',
    heading: 'Why request your duplicate with',
    headingAccent: 'us',
    intro: 'The application is signed by the legal owner and must be signed before someone authorized. We explain who signs and what to bring before you go.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain form VP 012 field by field, in plain language.' },
      { icon: 'idcard', title: 'We tell you who signs', body: 'The legal owner on file with the DMV signs. If there is a lienholder, the lienholder counts as the owner.' },
      { icon: 'support', title: 'We check your details', body: 'We compare the form details with your registration and your ID.' },
      { icon: 'pin', title: 'Vehicles and trailers', body: 'Cars, trucks, motorcycles and cargo or travel trailers titled in Nevada.' },
      { icon: 'office', title: 'Office in Las Vegas', body: 'Come in with your ID and the vehicle details. We tell you how to get here.' },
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
          { text: 'We help you prepare the duplicate title application (form VP 012) with your information', href: '/en/dmv/dmv-forms', description: 'See how we help with forms.' },
          { text: 'We check that the vehicle or trailer is titled in Nevada and who the legal owner is with the DMV' },
          { text: 'We tell you before whom the form is signed and which documents to bring' },
          { text: 'If you need to sign before a notary public, you can do it in our office' },
          { text: 'You decide every answer and review everything before signing' },
        ],
      },
      {
        id: 'requisitos',
        nav: 'What the DMV asks for',
        title: 'What the DMV asks for to issue a duplicate',
        intro: 'According to the Nevada DMV:',
        items: [
          { text: 'The legal owner on file with the DMV signs: the lienholder if there is a loan, the lessor if it is leased, or the registered owner' },
          { text: 'It works for a vehicle whose last title was issued in Nevada. If it was last titled in another state, the duplicate is requested from that state' },
          { text: 'The application must be signed before a notary public or an authorized DMV representative' },
          { text: "If the loan is already paid and the title is a printed one, the registered owner can sign if the lender's release, signed before a notary public, is included" },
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
          { text: 'The vehicle or trailer details: vehicle identification number (VIN), make, year and plate' },
          { text: 'Your registration, if you have it' },
          { text: "If there was a loan and you paid it off, the lender's release" },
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
          { text: 'We do not sign for you or decide who the legal owner is: that is on file with the DMV.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: 'Simple process',
    heading: 'How does it',
    headingAccent: 'work?',
    steps: [
      { title: 'Come in with your details', body: 'Walk-ins welcome, first come, first served. Bring your ID and the vehicle or trailer details.' },
      { title: 'We confirm who signs', body: 'We check with you who the legal owner is with the DMV and that the title was issued in Nevada.' },
      { title: 'We prepare the application', body: 'We fill out form VP 012 with the information you give us. You review every answer.' },
      { title: 'You sign and file', body: 'You sign before a notary public or an authorized DMV representative. The DMV decides whether to issue the duplicate.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: 'Related services',
    heading: 'You may also',
    headingAccent: 'be interested in',
    cards: [
      { title: 'Vehicle registration services', body: 'We help you prepare your registration with your information.', href: '/en/dmv/vehicle-registration', image: { src: imgAuto, alt: 'Hand resting a white envelope with car keys on the roof of a sand-colored car, with desert mountains in the background' } },
      { title: 'DMV form preparation services', body: 'We prepare your forms with your information, in plain language.', href: '/en/dmv/dmv-forms', image: { src: imgFormulario, alt: 'Woman highlighting a line of a document with a yellow marker, next to some folders and a cup of tea on a wooden table' } },
      { title: 'Services for your DMV appointment', body: 'We help you get your appointment, which is free, and prepare your documents.', href: '/en/dmv/dmv-appointments', image: { src: imgLaptop, alt: 'Man typing on a laptop with an online form, next to a resume, a pen, an iced coffee and a phone showing a calendar' } },
    ],
  },
  faq: {
    kicker: 'We answer your questions',
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'Who can request the duplicate title?', a: 'The legal owner on file with the DMV. If there is a loan, that is the lienholder. If it is leased, it is the lessor. Otherwise, it is the registered owner. We help you confirm it before filling out the form.' },
      { q: 'Does it work for trailers?', a: 'Cargo and travel trailers are registered and titled like vehicles. Before preparing your application we confirm with you that the trailer is titled in Nevada.' },
      { q: 'What if my vehicle was titled in another state?', a: 'Then the duplicate is requested from the state that issued the last title, not from the Nevada DMV. We explain how to identify it.' },
      { q: 'Where is the application signed?', a: 'Before a notary public or an authorized DMV representative. You can sign before a notary public in our office.' },
      { q: 'How long does the DMV take to issue it?', a: 'The DMV decides that and we do not promise a time frame. We tell you what the DMV indicates when we prepare your application.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
