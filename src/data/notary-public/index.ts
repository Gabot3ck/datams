import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/banners/datamultiservices-notary-public-las-vegas-3d.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-notary-documentos.webp';
import imgApostillas from '../../assets/images/megamenu/datamultiservices-notary-apostillas.webp';

const es: ServicePageContent = {
  title: "Notary Public en Español | Las Vegas",
  description:
    "Notary Public en español en Las Vegas: carta poder, permisos para menores, affidavits, contratos y apostillas. Ven por orden de llegada. No somos abogados.",
  breadcrumbLabel: "Notary Public en Español en Las Vegas",
  service: { name: 'Notary Public', serviceType: 'Notary public services' },
  hero: {
    eyebrow: 'Notary Public',
    heading: 'Notary Public en Español',
    headingAccent: 'en Las Vegas',
    // Las personas de la foto son generadas con IA: el alt no las presenta como empleados.
    image: { src: heroImg, alt: "Mujer con saco negro señalando el documento que firma un hombre con camisa a cuadros, en una oficina con diplomas enmarcados" },
    imagePosition: "object-[70%_50%]",
    paragraphs: [
      'Un Notary Public de Nevada confirma tu identidad y certifica tu firma. Eso es lo que hacemos: traes tu documento, firmas frente a nosotros y todo se explica en español. No hace falta cita: te atendemos por orden de llegada.',
      'Atendemos poderes y autorizaciones, documentos legales y apostillas. Si no sabes cuál de estos trámites necesitas, empieza por "¿Cuál es tu caso?" más abajo, o llámanos y te orientamos sobre qué traer.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué firmar con nosotros",
    headingAccent: "ante notary public",
    intro: 'Firmar un documento importante en otro idioma da nervios. Aquí te explicamos cada paso en español y te decimos desde el inicio qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te explicamos qué vamos a hacer, qué debes traer y cómo es la firma, sin tecnicismos.' },
      { icon: 'idcard', title: 'Revisamos tu identificación', body: 'Confirmamos tu identidad con una ID vigente con foto antes de la firma.' },
      { icon: 'support', title: 'Firmas con calma', body: 'Revisamos contigo que el documento esté completo y sin firmar. Tú decides si firmas.' },
      { icon: 'price', title: 'Precio claro antes de firmar', body: 'Por cada firma, la tarifa que fija el Estado de Nevada. Te decimos el total antes de empezar.' },
      { icon: 'clock', title: 'Sin cita', body: 'Te atendemos por orden de llegada. Si es urgente, llámanos antes de venir.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu documento y tu identificación. Te decimos cómo llegar.' },
    ],
  },
  includes: {
    eyebrow: "Antes de venir",
    heading: "Todo lo que necesitas",
    headingAccent: "saber antes de firmar",
    groups: [
      {
        id: 'servicios-poderes', nav: 'Poderes y Autorizaciones', title: 'Poderes y Autorizaciones',
        intro: 'Elige el trámite que se parece más a lo que necesitas. Si no estás seguro, llámanos o ven a la oficina y lo revisamos juntos.',
        items: [
          { text: 'Power of Attorney', href: '/notary-public/power-of-attorney', description: 'Autoriza a otra persona a actuar en tu nombre en Estados Unidos, con tu firma ante notary public.' },
          { text: 'Carta poder', href: '/notary-public/carta-poder', description: 'Para trámites dentro y fuera de EE.UU. Tú decides qué autorizas y a quién.' },
          { text: 'Permiso de salida para menores', href: '/notary-public/permiso-salida-menores', description: 'Autorización para que un menor viaje sin uno de sus padres o con otra persona.' },
          { text: 'Autorización retiro de vehículo', href: '/notary-public/autorizacion-vehiculo-corralon', description: 'Carta para que otra persona retire tu vehículo del corralón.' },
          { text: 'Trámites de título de traila (mobile home)', href: '/notary-public/titulos-casas-moviles', description: 'Firmas para el traspaso o el duplicado del título de una mobile home.' },
        ],
      },
      {
        id: 'servicios-documentos', nav: 'Documentos Legales', title: 'Documentos Legales',
        items: [
          { text: 'Affidavit o declaración jurada', href: '/notary-public/affidavit', description: 'Firma tu declaración jurada ante notary public.' },
          { text: 'Contrato de renta', href: '/notary-public/contrato-renta', description: 'Firma de contratos de arrendamiento ante notary public.' },
          { text: 'Contrato de acuerdo de pago', href: '/notary-public/contrato-pago', description: 'Acuerdos de pago entre personas, firmados ante notary public.' },
          { text: 'Testamentos', href: '/notary-public/testamentos', description: 'Firma de tu testamento ya redactado ante notary public.' },
          { text: 'Quit Claim Deed', href: '/notary-public/quit-claim-deed', description: 'Escritura para pasar tu parte de una propiedad a otra persona, con tu firma ante notary public.' },
          { text: 'Corrección de nombre en acta', href: '/notary-public/correccion-nombre', description: 'Te ayudamos a reunir lo necesario para corregir un error en un acta de nacimiento de Nevada.' },
        ],
      },
      {
        id: 'servicios-apostillas', nav: 'Apostillas', title: 'Apostillas',
        items: [
          { text: 'Apostilla de acta de nacimiento', href: '/notary-public/apostillas-actas', description: 'Te ayudamos a tramitar la apostilla de actas de nacimiento de Nevada.' },
          { text: 'Apostilla de carta poder', href: '/notary-public/apostilla-carta-poder', description: 'Para usar tu carta poder en un país del Convenio de La Haya.' },
          { text: 'Apostilla de permiso de viaje para menores', href: '/notary-public/apostilla-permiso-viaje-menores', description: 'Para cuando el consulado, la aerolínea o la autoridad piden el permiso apostillado.' },
          { text: 'Apostilla de otros documentos', href: '/notary-public/apostillas-documentos', description: 'Actas de matrimonio, sentencias y otros documentos oficiales de Nevada.' },
        ],
      },
      {
        id: 'caso', nav: '¿Cuál es tu caso?', title: '¿Cuál es tu caso?',
        intro: 'Según lo que necesitas hacer, empieza por aquí:',
        items: [
          { text: 'Voy a viajar con mi hijo sin su papá o su mamá', href: '/notary-public/permiso-salida-menores', description: 'Permiso de salida para menores.' },
          { text: 'Alguien va a hacer un trámite por mí en México u otro país', href: '/notary-public/carta-poder', description: 'Carta poder, y la apostilla si te la piden.' },
          { text: 'Quiero que alguien actúe por mí con mi banco o mi propiedad en Estados Unidos', href: '/notary-public/power-of-attorney', description: 'Power of Attorney.' },
          { text: 'Necesito que un documento de Nevada valga en otro país', href: '/notary-public/apostillas-actas', description: 'Apostillas, según el tipo de documento.' },
          { text: 'Me pidieron un affidavit', href: '/notary-public/affidavit', description: 'Declaración jurada ante notary public.' },
          { text: 'Vamos a firmar un contrato de renta', href: '/notary-public/contrato-renta', description: 'Contrato de renta con firma ante notary public.' },
          { text: 'Se llevaron mi carro al corralón y no puedo ir yo', href: '/notary-public/autorizacion-vehiculo-corralon', description: 'Carta de autorización para que otra persona lo retire.' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué traer a tu primera visita',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Una identificación vigente de cada persona que va a firmar: Real ID, pasaporte o matrícula consular' },
          { text: 'El documento que vas a firmar, completo y sin firmar. Si todavía no lo tienes, llámanos: según el trámite, te ayudamos a llenar un formato o te decimos a quién acudir.' },
          { text: 'Todas las personas que firman, presentes en la oficina. No firmamos por otra persona' },
          { text: 'Los datos del trámite o de la otra persona, si el documento los pide (nombres completos, direcciones, números)' },
          { text: 'Si te lo pidió una institución, su formato o sus instrucciones por escrito' },
        ],
      },
      {
        id: 'quien', nav: 'Quién puede usar este servicio', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que necesitan firmar un documento ante notary public y prefieren hacerlo en español' },
          { text: 'Quienes necesitan que otra persona haga un trámite por ellos, en Estados Unidos o en otro país' },
          { text: 'Familias que van a viajar con un menor sin uno de sus padres' },
          { text: 'Quienes necesitan una apostilla para usar un documento de Nevada en otro país' },
          { text: 'Quienes entienden lo que van a firmar y firman por voluntad propia' },
        ],
      },
      {
        id: 'no-hacemos', nav: 'Lo que no hacemos', title: 'Lo que no hacemos', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'No decidimos qué debe decir tu documento ni si te conviene firmarlo.' },
          { text: 'No emitimos apostillas ni actas: las emiten oficinas del gobierno.' },
          { text: 'No prometemos que una institución, consulado o país acepte tu documento.' },
          { text: 'No hacemos ninguna firma sin la presencia de quien firma ni sin una identificación vigente.' },
          { text: 'No firmamos por otra persona ni documentos que ya vengan firmados.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tu ID y tu documento', body: 'Sin cita: te atendemos por orden de llegada. Trae una identificación vigente con foto y el documento sin firmar.' },
      { title: 'Revisamos que esté completo y sin firmar', body: 'Vemos contigo que el documento tenga todos sus datos y que quienes firman estén presentes.' },
      { title: 'Firmas ante notary public', body: 'Confirmamos tu identidad, firmas frente a nosotros y tu firma queda con el sello del Notary Public.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Lo que más nos piden",
    heading: "Los trámites que",
    headingAccent: "más nos piden",
    cards: [
      { title: 'Carta poder', body: 'Para que otra persona haga un trámite por ti, dentro o fuera de EE.UU.', href: '/notary-public/carta-poder', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
      { title: 'Permiso de salida para menores', body: 'Para cuando tu hijo viaja sin uno de sus padres o con otra persona.', href: '/notary-public/permiso-salida-menores', image: { src: imgDocumentos, alt: 'Pila de documentos con una pluma fuente, un sello y una almohadilla de tinta junto a un archivador vino' } },
      { title: 'Apostilla de acta de nacimiento', body: 'Te ayudamos a tramitar la apostilla de actas de nacimiento de Nevada.', href: '/notary-public/apostillas-actas', image: { src: imgApostillas, alt: 'Documento oficial con sello dorado y cintas vino sobre un escritorio, con un globo terráqueo al fondo' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Qué hace un Notary Public aquí?', a: 'En tu país de origen, quien autentica documentos suele ser un abogado. Aquí no: un Notary Public de Nevada confirma tu identidad y certifica tu firma. No redacta documentos legales ni da asesoría.' },
      { q: '¿Necesito cita para firmar?', a: 'No. Te atendemos por orden de llegada. Si es urgente o tienes dudas sobre qué traer, llámanos antes de venir.' },
      { q: '¿Cuánto cuesta?', a: 'Por cada firma ante notary public cobramos según la tarifa que fija el Estado de Nevada. Si además preparamos tu documento, ese trabajo tiene su propio costo, y te lo decimos antes de empezar.' },
      { q: '¿Qué identificación necesito?', a: 'Una identificación vigente: Real ID, pasaporte o matrícula consular. Si tu matrícula la emitió un consulado de otro estado, llámanos antes de venir. Cada persona que firma debe traer la suya.' },
      { q: '¿Van a domicilio?', a: 'Sí, para firmas ante notary public. Llámanos para coordinar el día y el lugar. El traslado se cobra aparte de la firma y lo acordamos contigo antes de ir. Quien firma debe estar presente, con su identificación vigente. No hacemos firmas en línea.' },
      { q: '¿Pueden redactar mi documento?', a: 'No. No somos abogados ni damos asesoría legal, y no decidimos qué debe decir tu documento. Tú traes el documento, o en algunos trámites te ayudamos a llenar un formato con los datos que tú decides. Para redactar algo que no sea un formato estándar, necesitas a un abogado de Nevada.' },
      { q: '¿Qué es una apostilla y quién la emite?', a: 'Es un sello que certifica que el documento es oficial para usarlo en países del Convenio de La Haya; cada país decide qué más pide. La emite la Secretaría de Estado de Nevada, no un Notary Public. Nosotros te ayudamos a tramitarla. Cada país o institución decide si la pide.' },
      { q: '¿Puedo firmar si no hablo inglés?', a: 'Te atendemos en español y te explicamos cada paso del trámite. Lo que sí debe pasar es que entiendas lo que firmas. Si tu documento está en inglés, revisa con quien te lo pidió qué dice antes de venir: nosotros no podemos traducirlo ni decirte si te conviene firmarlo.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Notary Public in Las Vegas | English & Spanish",
  description:
    "Notary Public in Las Vegas: letters of attorney, minor travel consent, affidavits, contracts and apostilles. Walk in, no appointment needed. Not attorneys.",
  breadcrumbLabel: "Notary Public Services in Las Vegas",
  service: { name: 'Notary Public', serviceType: 'Notary public services' },
  hero: {
    eyebrow: 'Notary Public',
    heading: 'Notary Public Services',
    headingAccent: 'in Las Vegas',
    // Las personas de la foto son generadas con IA: el alt no las presenta como empleados.
    image: { src: heroImg, alt: "Woman in a black blazer pointing at the document a man in a plaid shirt is signing, in an office with framed diplomas" },
    imagePosition: "object-[70%_50%]",
    paragraphs: [
      'A Nevada Notary Public confirms your identity and notarizes your signature. That is what we do: you bring your document, sign in front of us, and everything is explained in English or Spanish. No appointment needed: we see you on a first come, first served basis.',
      'We handle powers and authorizations, legal documents and apostilles. If you are not sure which of these you need, start with "What is your situation?" below, or call us and we will tell you what to bring.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why sign with us",
    headingAccent: "before a notary public",
    intro: 'Signing an important document in another language is nerve-racking. Here we explain each step and tell you from the start what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain what we are going to do, what to bring and what the signing is like, without jargon.' },
      { icon: 'idcard', title: 'We check your ID', body: 'We confirm your identity with a valid photo ID before you sign.' },
      { icon: 'support', title: 'Sign at your own pace', body: 'We go over the document with you to make sure it is complete and unsigned. You decide whether to sign.' },
      { icon: 'price', title: 'Clear price before you sign', body: 'For each signature, the fee set by the State of Nevada. We tell you the total before we start.' },
      { icon: 'clock', title: 'No appointment needed', body: 'We see you first come, first served. If it is urgent, call us before you come.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come to the office with your document and your ID. We tell you how to get here.' },
    ],
  },
  includes: {
    eyebrow: "Before you visit",
    heading: "Everything you need",
    headingAccent: "to know before signing",
    groups: [
      {
        id: 'servicios-poderes', nav: 'Powers and Authorizations', title: 'Powers and Authorizations',
        intro: 'Choose the service closest to what you need. If you are not sure, call us or come to the office and we will go over it together.',
        items: [
          { text: 'Power of Attorney', href: '/en/notary-public/power-of-attorney', description: 'Authorize another person to act on your behalf in the United States, with your signature before a notary public.' },
          { text: 'Letter of attorney (carta poder)', href: '/en/notary-public/letter-of-attorney', description: 'For errands inside and outside the U.S. You decide what you authorize and to whom.' },
          { text: 'Minor travel consent', href: '/en/notary-public/minor-travel-permit', description: 'Authorization for a minor to travel without one of their parents or with another person.' },
          { text: 'Vehicle release authorization', href: '/en/notary-public/vehicle-release-authorization', description: 'A letter so another person can pick up your vehicle from the tow yard.' },
          { text: 'Mobile home title paperwork', href: '/en/notary-public/mobile-home-titles', description: 'Signatures for the transfer or duplicate of a mobile home title.' },
        ],
      },
      {
        id: 'servicios-documentos', nav: 'Legal Documents', title: 'Legal Documents',
        items: [
          { text: 'Affidavit (sworn statement)', href: '/en/notary-public/affidavit', description: 'Sign your sworn statement before a notary public.' },
          { text: 'Rental agreement', href: '/en/notary-public/rental-agreement', description: 'Signing of lease agreements before a notary public.' },
          { text: 'Payment agreement', href: '/en/notary-public/payment-agreement', description: 'Payment agreements between individuals, signed before a notary public.' },
          { text: 'Wills', href: '/en/notary-public/wills', description: 'Signing of your already drafted will before a notary public.' },
          { text: 'Quitclaim deed', href: '/en/notary-public/quit-claim-deed', description: 'A deed to transfer your share of a property to another person, with your signature before a notary public.' },
          { text: 'Name correction on a birth certificate', href: '/en/notary-public/name-correction', description: 'We help you gather what you need to correct an error on a Nevada birth certificate.' },
        ],
      },
      {
        id: 'servicios-apostillas', nav: 'Apostilles', title: 'Apostilles',
        items: [
          { text: 'Birth certificate apostille', href: '/en/notary-public/apostille-birth-certificate', description: 'We help you process the apostille for Nevada birth certificates.' },
          { text: 'Letter of attorney apostille', href: '/en/notary-public/apostille-letter-of-attorney', description: 'To use your letter of attorney in a country that is party to the Hague Apostille Convention.' },
          { text: 'Minor travel consent apostille', href: '/en/notary-public/apostille-minor-travel-permit', description: 'For when the consulate, the airline or the authority asks for the consent to be apostilled.' },
          { text: 'Apostille for other documents', href: '/en/notary-public/apostille-documents', description: 'Marriage certificates, court judgments and other official Nevada documents.' },
        ],
      },
      {
        id: 'caso', nav: 'What is your situation?', title: 'What is your situation?',
        intro: 'Depending on what you need to do, start here:',
        items: [
          { text: "I'm going to travel with my child without their father or mother", href: '/en/notary-public/minor-travel-permit', description: 'Minor travel consent.' },
          { text: 'Someone is going to handle an errand for me in Mexico or another country', href: '/en/notary-public/letter-of-attorney', description: 'Letter of attorney, and the apostille if it is requested.' },
          { text: 'I want someone to act for me with my bank or my property in the United States', href: '/en/notary-public/power-of-attorney', description: 'Power of Attorney.' },
          { text: 'I need a Nevada document to be valid in another country', href: '/en/notary-public/apostille-birth-certificate', description: 'Apostilles, depending on the type of document.' },
          { text: 'I was asked for an affidavit', href: '/en/notary-public/affidavit', description: 'Sworn statement before a notary public.' },
          { text: "We're going to sign a rental agreement", href: '/en/notary-public/rental-agreement', description: 'Rental agreement signed before a notary public.' },
          { text: "My car was towed and I can't go myself", href: '/en/notary-public/vehicle-release-authorization', description: 'Authorization letter so another person can pick it up.' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What to bring to your first visit',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'A valid photo ID for each person who will sign' },
          { text: 'The document you will sign, complete and unsigned. If you do not have it yet, call us: depending on the service, we help you fill out a form or tell you where to go.' },
          { text: 'Everyone who signs, present at the office. We do not sign for another person' },
          { text: 'The details of the transaction or of the other person, if the document asks for them (full names, addresses, numbers)' },
          { text: 'If an institution asked for it, its form or its written instructions' },
        ],
      },
      {
        id: 'quien', nav: 'Who can use this service', title: 'Who can use this service',
        items: [
          { text: 'People who need to sign a document before a notary public and prefer to do it in English or Spanish' },
          { text: 'People who need someone else to handle a matter for them, in the United States or in another country' },
          { text: 'Families who will travel with a minor without one of the parents' },
          { text: 'People who need an apostille to use a Nevada document in another country' },
          { text: 'People who understand what they are signing and sign of their own free will' },
        ],
      },
      {
        id: 'no-hacemos', nav: "What we don't do", title: "What we don't do", tone: 'exclude',
        intro: 'We prefer that you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'We do not decide what your document should say or whether you should sign it.' },
          { text: 'We do not issue apostilles or vital records: government offices issue them.' },
          { text: 'We do not promise that an institution, consulate or country will accept your document.' },
          { text: 'We do not notarize any signature without the signer present and a current ID.' },
          { text: 'We do not sign for another person, nor documents that are already signed.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Arrive with your ID and your document', body: 'No appointment needed: we see you first come, first served. Bring a valid photo ID and the unsigned document.' },
      { title: 'We check that it is complete and unsigned', body: 'We go over the document with you to make sure it has all its details and that everyone signing is present.' },
      { title: 'You sign before a notary public', body: "We confirm your identity, you sign in front of us and your signature is notarized with the Notary Public's seal." },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Most requested",
    heading: "The services",
    headingAccent: "we get asked for most",
    cards: [
      { title: 'Letter of attorney (carta poder)', body: 'So another person can handle an errand for you, inside or outside the U.S.', href: '/en/notary-public/letter-of-attorney', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
      { title: 'Minor travel consent', body: 'For when your child travels without one of their parents or with another person.', href: '/en/notary-public/minor-travel-permit', image: { src: imgDocumentos, alt: 'Stack of documents with a fountain pen, a stamp and an ink pad next to a wine-colored binder' } },
      { title: 'Birth certificate apostille', body: 'We help you process the apostille for Nevada birth certificates.', href: '/en/notary-public/apostille-birth-certificate', image: { src: imgApostillas, alt: 'Official document with a gold seal and wine-colored ribbons on a desk, with a globe in the background' } },
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    items: [
      { q: 'What does a Notary Public do here?', a: 'In many countries, the person who authenticates documents is an attorney. Not here: a Nevada Notary Public confirms your identity and notarizes your signature. They do not draft legal documents or give advice.' },
      { q: 'Do I need an appointment to sign?', a: 'No. We see you first come, first served. If it is urgent or you have questions about what to bring, call us before you come.' },
      { q: 'How much does it cost?', a: 'For each signature before a notary public, we charge according to the fee set by the State of Nevada. If we also prepare your document, that work has its own cost, and we tell you before we start.' },
      { q: 'What ID do I need?', a: 'A valid ID: Real ID, passport or consular ID (matrícula consular). If your consular ID was issued by a consulate in another state, call us before you come. Each person who signs must bring their own.' },
      { q: 'Do you travel to the signer?', a: 'Yes, for signatures before a notary public. Call us to arrange the day and place. Travel is charged separately from the signature, and we agree on it with you before we go. The signer must be present with a valid ID. We do not offer online signings.' },
      { q: 'Can you draft my document?', a: 'No. We are not attorneys and do not give legal advice, and we do not decide what your document should say. You bring the document, or for some services we help you fill out a form with the details you decide. To draft something that is not a standard form, you need a Nevada attorney.' },
      { q: 'What is an apostille and who issues it?', a: 'It is a seal that confirms a document is official so it can be used in countries party to the Hague Apostille Convention; each country decides what else it requires. It is issued by the Nevada Secretary of State, not by a Notary Public. We help you process it. Each country or institution decides whether it asks for one.' },
      { q: "Can I sign if I don't speak English?", a: 'We assist you in English or Spanish and explain each step. What must be true is that you understand what you sign. If your document is in English, check with whoever asked for it what it says before you come: we cannot translate it or tell you whether you should sign it.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
