import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/notary-public/datamultiservices-notary-public-autorizacion-vehiculo-corralon-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgAsesor from '../../assets/images/cta/contacta-datamultiservices.webp';

const es: ServicePageContent = {
  title: "Retirar Vehículo del Corralón | Las Vegas",
  description:
    "Carta de autorización para que otra persona retire tu carro del corralón, con tu firma ante notary public en Las Vegas. Atención en español.",
  breadcrumbLabel: "Autorización para Retirar tu Vehículo del Corralón en Las Vegas",
  service: { name: 'Autorización para retirar vehículo del corralón', serviceType: 'Vehicle release authorization Notary Public signing' },
  hero: {
    eyebrow: "Retiro de vehículo",
    heading: "Autorización para Retirar tu Vehículo del Corralón",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Hombre con chaleco reflectante sosteniendo una llave y una autorización firmada frente a la reja de un corralón' },
    paragraphs: [
      'Si se llevaron tu carro al corralón y no puedes ir tú por él, el corralón puede pedir una carta firmada por el dueño que autorice a otra persona a retirarlo. Te ayudamos a llenar la carta con tus datos y firmas ante notary public, en español.',
      'Cada corralón decide qué pide. Llámalos antes para saber qué necesitan, y ven por orden de llegada con tu identificación y los datos del vehículo.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "carta del corralón",
    intro: 'Con un carro en el corralón cada día cuenta. Haz la carta rápido y revisa antes con el corralón qué piden.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'clock', title: 'Sin cita, por orden de llegada', body: 'Si es urgente, llámanos antes de venir y ven directo a la oficina.' },
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué dice la carta y cómo es la firma, sin tecnicismos.' },
      { icon: 'support', title: 'Llenamos la carta contigo', body: 'Con los datos de tu vehículo y de la persona que tú decides que lo retire.' },
      { icon: 'idcard', title: 'Revisamos tu identificación', body: 'El dueño viene con una ID vigente con foto para confirmar su identidad.' },
      { icon: 'price', title: 'Precio claro antes de firmar', body: 'Te decimos cuánto cuesta antes de empezar.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu ID y los datos del vehículo. Te decimos cómo llegar.' },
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
          { text: 'Explicación de qué es la carta de autorización y para qué sirve' },
          { text: 'Te ayudamos a llenar la carta con los datos del vehículo, del dueño y de la persona autorizada' },
          { text: 'Revisión de que la carta esté completa y sin firmar antes de la firma' },
          { text: 'Confirmación de la identidad del dueño y firma ante notary public' },
          { text: 'Carta poder', href: '/notary-public/carta-poder', description: 'Si necesitas autorizar a alguien para otro trámite, mira esta página.' },
          { text: 'Trámites de título de traila (mobile home)', href: '/notary-public/titulos-casas-moviles', description: 'Si tu trámite es el título de una traila o mobile home, está en esa página.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Qué necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Una identificación vigente con foto del dueño del vehículo' },
          { text: 'Datos del vehículo: marca, modelo, año, placas y número VIN, si los tienes' },
          { text: 'Nombre completo de la persona que vas a autorizar para retirarlo' },
          { text: 'Nombre y dirección del corralón, y el aviso o número de reporte del remolque, si los tienes' },
          { text: 'La tarjeta de registro del vehículo, si la tienes a mano' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Dueños de un vehículo que no pueden ir personalmente por él' },
          { text: 'Quienes quieren que un familiar o una persona de confianza lo retire' },
          { text: 'Quienes entienden lo que firman y lo firman por voluntad propia' },
          { text: 'El dueño debe venir en persona a firmar: no firmamos por otra persona' },
        ],
      },
      {
        id: 'corralon-pide', nav: 'Qué suele pedir el corralón', title: 'Qué suele pedir el corralón',
        intro: 'Cada corralón tiene sus reglas. Estos son ejemplos, no reglas:',
        items: [
          { text: 'Lo que más nos piden nuestros clientes es una carta poder del dueño para que un familiar retire el carro' },
          { text: 'Llama antes y pregunta qué documentos necesita la persona que va a retirar el carro' },
          { text: 'La persona autorizada suele llegar con su propia identificación y con la carta firmada' },
          { text: 'Los cargos del corralón suelen pagarse al retirar el vehículo: pregunta cuánto y cómo' },
          { text: 'Pregunta también si cobran por cada día que el carro está guardado' },
        ],
      },
      {
        id: 'urgente', nav: 'Si es urgente', title: 'Si es urgente',
        items: [
          { text: 'Llámanos antes de venir para confirmar qué traer' },
          { text: 'Ven con tu identificación y los datos del vehículo' },
          { text: 'Te atendemos por orden de llegada, sin cita' },
          { text: 'Después de firmar, la persona autorizada lleva la carta al corralón' },
        ],
      },
      {
        id: 'no-cubre', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No decidimos qué debe decir tu documento ni si te conviene firmarlo.' },
          { text: 'No emitimos apostillas ni actas: las emiten oficinas del gobierno.' },
          { text: 'No prometemos que una institución, consulado o país acepte tu documento.' },
          { text: 'No hacemos ninguna firma sin la presencia de quien firma ni sin una identificación vigente.' },
          { text: 'No pagamos ni reclamamos cargos, multas o tickets con el corralón, y no opinamos sobre el motivo del remolque.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu ID y los datos del vehículo', body: 'Sin cita: te atendemos por orden de llegada. Trae tu identificación y los datos de tu carro.' },
      { title: 'Llenamos la carta contigo', body: 'Con los datos que tú decides, te ayudamos a llenar la carta con el vehículo y la persona autorizada.' },
      { title: 'Firmas ante notary public', body: 'Confirmamos tu identidad, firmas frente a nosotros y tu firma queda con el sello del Notary Public.' },
      { title: 'La persona autorizada va al corralón', body: 'Se lleva la carta firmada y su propia identificación. Antes, confirma con el corralón qué más piden.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Carta poder', body: 'Para autorizar a alguien a hacer otro trámite por ti.', href: '/notary-public/carta-poder', image: { src: imgDocumentos, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' } },
      { title: 'Trámites de título de traila (mobile home)', body: 'Firmas para el traspaso o el duplicado del título de una mobile home.', href: '/notary-public/titulos-casas-moviles', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
      { title: 'Contáctanos', body: 'Si tienes dudas sobre qué traer, llámanos o ven a la oficina.', href: '/contacto', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Qué es la carta de autorización para el corralón?', a: 'Es una carta firmada por el dueño del vehículo que autoriza a otra persona a retirarlo. Tú la firmas ante notary public y la persona autorizada la lleva al corralón.' },
      { q: '¿El corralón va a aceptar la carta?', a: 'No lo podemos prometer. Cada corralón decide qué pide. Llámalos antes para saber qué documentos necesita la persona que va a retirar el carro.' },
      { q: '¿Tengo que ir yo a firmarla?', a: 'Sí. El dueño debe venir en persona con una identificación vigente con foto. No firmamos por otra persona. Si no puedes venir por ningún motivo, llámanos y vemos qué puedes hacer.' },
      { q: '¿Qué datos del vehículo necesito?', a: 'Marca, modelo, año, placas y número VIN, si los tienes. Si no los tienes, trae lo que sepas, como el aviso del remolque o la tarjeta de registro, y lo revisamos juntos.' },
      { q: '¿Sirve si el carro no está a mi nombre?', a: 'La carta la firma el dueño del vehículo. Si el carro no está a tu nombre, no podemos decirte cómo recuperarlo: eso sería asesoría. Llama al corralón y pregunta qué piden en tu caso.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Vehicle Release Authorization | Las Vegas",
  description:
    "Authorization letter so someone else can pick up your car from the tow yard, signed before a notary public in Las Vegas. English or Spanish.",
  breadcrumbLabel: "Authorization to Release Your Vehicle from the Tow Yard in Las Vegas",
  service: { name: 'Vehicle release authorization from a tow yard', serviceType: 'Vehicle release authorization Notary Public signing' },
  hero: {
    eyebrow: "Vehicle release",
    heading: "Authorization to Release Your Vehicle from the Tow Yard",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Man in a safety vest holding a key and a signed authorization at the fence of a tow yard' },
    paragraphs: [
      "If your car was towed and you can't go get it yourself, the tow yard may ask for a letter signed by the owner that authorizes someone else to pick it up. We help you fill out the letter with your information and signatures before a notary public, in English or Spanish.",
      'Each tow yard decides what it requires. Call them first to find out what they need, then walk in with your ID and your vehicle information, first come, first served.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "tow yard letter",
    intro: 'With a car in the tow yard, every day counts. Get the letter done quickly and check with the tow yard first about what they require.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'clock', title: 'No appointment, first come, first served', body: 'If it is urgent, call us before you come and then walk straight into the office.' },
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what the letter says and how the signing works, without jargon.' },
      { icon: 'support', title: 'We fill out the letter with you', body: 'With your vehicle information and the person you decide will pick it up.' },
      { icon: 'idcard', title: 'We check your ID', body: 'The owner comes with a valid photo ID to confirm their identity.' },
      { icon: 'price', title: 'Clear price before you sign', body: 'We tell you the cost before we start.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come to the office with your ID and your vehicle information. We tell you how to get here.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything included",
    headingAccent: "in this service",
    groups: [
      {
        id: 'incluye', nav: "What's included", title: "What's included in this service",
        items: [
          { text: 'An explanation of what the authorization letter is and what it is for' },
          { text: 'We help you fill out the letter with the vehicle, owner and authorized person information' },
          { text: 'A check that the letter is complete and unsigned before the signing' },
          { text: "Confirmation of the owner's identity and signing before a notary public" },
          { text: 'Letter of attorney', href: '/en/notary-public/letter-of-attorney', description: 'If you need to authorize someone for another matter, see this page.' },
          { text: 'Mobile home title services', href: '/en/notary-public/mobile-home-titles', description: 'If your matter is the title of a mobile home, it is covered on that page.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'What you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: "A valid photo ID of the vehicle's owner" },
          { text: 'Vehicle information: make, model, year, license plate and VIN, if you have them' },
          { text: 'The full name of the person you are authorizing to pick it up' },
          { text: 'The name and address of the tow yard, and the tow notice or report number, if you have them' },
          { text: 'The vehicle registration card, if you have it handy' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'Vehicle owners who cannot go pick it up in person' },
          { text: 'People who want a relative or someone they trust to pick it up' },
          { text: 'People who understand what they are signing and sign of their own free will' },
          { text: 'The owner must come in person to sign: we do not sign for someone else' },
        ],
      },
      {
        id: 'corralon-pide', nav: 'What tow yards usually ask for', title: 'What tow yards usually ask for',
        intro: 'Each tow yard has its own rules. These are examples, not rules:',
        items: [
          { text: 'What our clients ask us for most is a letter of attorney from the owner so a relative can pick up the car' },
          { text: 'Call first and ask which documents the person picking up the car needs' },
          { text: 'The authorized person usually arrives with their own ID and the signed letter' },
          { text: 'Tow yard fees are usually paid when the vehicle is picked up: ask how much and how' },
          { text: 'Also ask whether they charge for each day the car is stored' },
        ],
      },
      {
        id: 'urgente', nav: 'If it is urgent', title: 'If it is urgent',
        items: [
          { text: 'Call us before you come to confirm what to bring' },
          { text: 'Come with your ID and your vehicle information' },
          { text: 'We serve you first come, first served, no appointment needed' },
          { text: 'After signing, the authorized person takes the letter to the tow yard' },
        ],
      },
      {
        id: 'no-cubre', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We prefer that you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not decide what your document should say or whether you should sign it.' },
          { text: 'We do not issue apostilles or vital records: government offices issue them.' },
          { text: 'We do not promise that an institution, consulate or country will accept your document.' },
          { text: 'We do not notarize any signature without the signer present and a current ID.' },
          { text: 'We do not pay or dispute tow yard fees, fines or tickets, and we do not weigh in on the reason for the tow.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your ID and vehicle information', body: 'No appointment: we serve you first come, first served. Bring your ID and your car information.' },
      { title: 'We fill out the letter with you', body: 'Using the information you decide on, we help you fill out the letter with the vehicle and the authorized person.' },
      { title: 'You sign before a notary public', body: "We confirm your identity, you sign in front of us, and your signature is notarized with the Notary Public's seal." },
      { title: 'The authorized person goes to the tow yard', body: 'They take the signed letter and their own ID. Check with the tow yard first about anything else they require.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Letter of attorney', body: 'To authorize someone to handle another matter for you.', href: '/en/notary-public/letter-of-attorney', image: { src: imgDocumentos, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored binder' } },
      { title: 'Mobile home title services', body: 'Signatures for the transfer or duplicate of a mobile home title.', href: '/en/notary-public/mobile-home-titles', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
      { title: 'Contact us', body: 'If you have questions about what to bring, call us or come to the office.', href: '/en/contact', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a gray suit seated at his desk in the office" } },
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    items: [
      { q: 'What is the tow yard authorization letter?', a: "It is a letter signed by the vehicle's owner that authorizes another person to pick it up. You sign it before a notary public and the authorized person takes it to the tow yard." },
      { q: 'Will the tow yard accept the letter?', a: 'We cannot promise that. Each tow yard decides what it requires. Call them first to find out which documents the person picking up the car needs.' },
      { q: 'Do I have to come sign it myself?', a: "Yes. The owner must come in person with a valid photo ID. We do not sign for someone else. If you can't come for any reason, call us and we will see what you can do." },
      { q: 'What vehicle information do I need?', a: "Make, model, year, license plate and VIN, if you have them. If you don't, bring what you know, such as the tow notice or the registration card, and we will go over it together." },
      { q: "Does it work if the car isn't in my name?", a: "The letter is signed by the vehicle's owner. If the car isn't in your name, we can't tell you how to get it back: that would be legal advice. Call the tow yard and ask what they require in your case." },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
