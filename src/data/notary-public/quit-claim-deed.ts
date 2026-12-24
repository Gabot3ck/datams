import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/notary-public/datamultiservices-notary-public-quit-claim-deed-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgContacta from '../../assets/images/cta/contacta-datamultiservices.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: "Quit Claim Deed en Español | Las Vegas",
  description:
    "Llenamos el formulario de tu quit claim deed con tus datos y lo firmas ante notary public en Las Vegas, en español. No somos abogados ni damos asesoría legal.",
  breadcrumbLabel: "Quit Claim Deed en Español en Las Vegas",
  service: { name: 'Quit claim deed con firma ante notary public', serviceType: 'Notary Public quit claim deed signing' },
  hero: {
    eyebrow: "Quit claim deed",
    heading: "Quit Claim Deed en Español",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Mujer mayor entregando la llave de la casa y una carpeta a su hijo en la puerta' },
    paragraphs: [
      'Un quit claim deed es una escritura con la que pasas tu parte de una propiedad a otra persona, sin garantías. Se usa, por ejemplo, entre familiares. Llenamos el formulario con los datos que tú nos das y lo firmas ante notary public: un Notary Public de Nevada confirma tu identidad y certifica tu firma en la escritura.',
      'Solo pasamos tus datos al formulario: no decidimos qué debe decir ni registramos la escritura. Si ya la tienes preparada, tráela sin firmar. Antes de firmar, ten en cuenta que cambiar el nombre en un título puede tener consecuencias que solo un abogado puede explicarte. Tú decides si firmas.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "quit claim deed",
    intro: 'Con tus datos completos, llenamos el formulario y firmas ante notary public. Si dudas sobre qué te conviene, consúltalo antes con un abogado.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Te atendemos en español', body: 'Te explicamos cómo es la firma ante notary public antes de empezar.' },
      { icon: 'idcard', title: 'Identidad confirmada', body: 'El Notary Public revisa tu ID vigente con foto y comprueba que firmas por voluntad propia.' },
      { icon: 'support', title: 'Te decimos qué hacemos y qué no', body: 'Llenamos el formulario con tus datos y hacemos la firma ante notary public. No damos asesoría legal.' },
      { icon: 'clock', title: 'Sin cita, por orden de llegada', body: 'Llega con tus datos, o con tu escritura sin firmar, y tu ID.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina con tu escritura y tu identificación. Si tienes dudas antes de venir, llámanos.' },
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
          { text: 'Llenamos el formulario del quit claim deed con los datos que tú nos das' },
          { text: 'Firma de tu quit claim deed ante notary public' },
          { text: 'Verificación de tu identidad con una ID vigente con foto' },
          { text: 'Revisión de que la escritura esté completa y sin firmar antes de empezar' },
          { text: 'Certificación de tu firma por el Notary Public' },
          { text: 'Te explicamos cómo es la firma antes de empezar y qué traer' },
          { text: 'Trámites de título de traila o mobile home', href: '/notary-public/titulos-casas-moviles', description: 'Si lo que quieres traspasar es una traila o mobile home, es otro trámite.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'La escritura actual de la propiedad: de ahí copiamos la descripción y los nombres' },
          { text: 'Si ya tienes el quit claim deed preparado, tráelo completo y sin firmar' },
          { text: 'Tu ID vigente con foto (Real ID, pasaporte o matrícula consular)' },
          { text: 'Todas las personas que deben firmar, presentes en persona y con su ID' },
          { text: 'El nombre completo y la dirección de quien recibe la propiedad' },
          { text: 'No firmes la escritura antes de venir: la firma se hace delante del Notary Public' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Familiares que quieren pasar su parte de una propiedad y tienen los datos a la mano' },
          { text: 'Personas que quieren agregar, quitar o cambiar un nombre en una propiedad, y ya decidieron cómo debe quedar' },
          { text: 'Quienes pueden firmar en persona, con ID vigente con foto y entendiendo lo que firman' },
          { text: 'Quienes no son parte de la escritura: un Notary Public no puede firmar si está nombrado en ella o es pariente de quien firma' },
        ],
      },
      {
        id: 'que-es', nav: 'Qué es', title: 'Qué es un quit claim deed',
        items: [
          { text: 'Es una escritura con la que una persona pasa su parte de una propiedad a otra, sin garantías' },
          { text: 'Se usa mucho entre familiares: pasar una casa a un hijo, agregar a un esposo, quitar a alguien' },
          { text: 'Aquí llenamos el formulario con los datos que tú nos das: solo los transcribimos' },
          { text: 'Si tu caso es complicado, como una herencia o un divorcio, consulta antes con un abogado o una compañía de títulos' },
          { text: 'Si compras una casa o un terreno, eso es otro trámite y no es esta página' },
        ],
      },
      {
        id: 'despues', nav: 'Después de firmar', title: 'Antes y después de firmar',
        items: [
          { text: 'Después de firmar, la escritura se registra en el Clark County Recorder. El registro y la declaración de valor que pide esa oficina los haces tú' },
          { text: 'Cambiar un título puede tener consecuencias con la hipoteca, los impuestos y la herencia, y solo un abogado puede explicártelas' },
          { text: 'Consulta con un abogado de Nevada antes de firmar si tienes dudas sobre qué conviene' },
          { text: 'Este aviso es informativo: no es asesoría legal y no te decimos si te conviene hacerlo' },
          { text: 'Quién firma y qué dice la escritura lo decides tú, con tu abogado' },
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
          { text: 'No decidimos los datos de la escritura ni la registramos.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tus datos y tu ID', body: 'Te atendemos sin cita, por orden de llegada. Trae la escritura actual de la propiedad, los datos de quien la recibe y tu ID vigente con foto.' },
      { title: 'Llenamos el formulario', body: 'Pasamos al formulario los datos que tú nos das. Tú lo revisas y confirmas que todo esté bien antes de firmar.' },
      { title: 'Confirmamos tu identidad', body: 'El Notary Public revisa tu ID y comprueba que firmas por voluntad propia.' },
      { title: 'Firmas ante notary public', body: 'Firmas delante del Notary Public y él certifica tu firma. El registro de la escritura lo haces después, aparte.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Firma de testamento', body: 'Si ya tienes un testamento redactado, se firma ante notary public.', href: '/notary-public/testamentos', image: { src: imgContacta, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" } },
      { title: 'Trámites de título de traila', body: 'Si lo que quieres traspasar es una traila o mobile home, es otro trámite.', href: '/notary-public/titulos-casas-moviles', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
      { title: 'Power of Attorney', body: 'Si quieres que otra persona pueda actuar por ti en Estados Unidos, firma un poder ante notary public.', href: '/notary-public/power-of-attorney', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Pueden preparar mi quit claim deed?', a: 'Llenamos el formulario con los datos que tú nos das: nombres y descripción de la propiedad. No decidimos qué debe decir ni te aconsejamos sobre la propiedad. Para eso, consulta con un abogado de Nevada.' },
      { q: '¿Ustedes la registran?', a: 'No. Después de firmar, la escritura se registra en el Clark County Recorder. Esa oficina también pide una declaración de valor. Los dos pasos los haces tú.' },
      { q: '¿Me conviene pasar mi casa a nombre de un familiar con este documento?', a: 'No podemos decirte eso. Cambiar un título puede tener consecuencias con la hipoteca, los impuestos y la herencia, y solo un abogado de Nevada puede explicártelas. Nosotros hacemos la firma si tú decides firmar.' },
      { q: '¿Tienen que venir todos los que firman?', a: 'Sí. Todos los que firman deben estar presentes, cada uno con su ID vigente con foto. No firmamos por otra persona ni una escritura que ya venga firmada.' },
      { q: '¿Necesito cita?', a: 'No. Te atendemos por orden de llegada. Trae los datos de la propiedad y tu ID vigente con foto.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Quitclaim Deed Signing | Las Vegas Notary Public",
  description:
    "We fill out your quitclaim deed form with your information and you sign before a Notary Public in Las Vegas. English or Spanish. We are not attorneys.",
  breadcrumbLabel: "Quitclaim Deed Signing in Las Vegas",
  service: { name: 'Quitclaim deed signing before a Notary Public', serviceType: 'Notary Public quitclaim deed signing' },
  hero: {
    eyebrow: "Quitclaim deed",
    heading: "Quitclaim Deed Signing",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Older woman handing the house key and a folder to her son at the front door' },
    paragraphs: [
      'A quitclaim deed is a deed you use to transfer your share of a property to another person, without warranties. It is used, for example, between relatives. We fill out the form with the information you give us and you sign it before a Notary Public: a Nevada Notary Public confirms your identity and notarizes your signature on the deed.',
      'We only transfer your information to the form: we do not decide what it should say or record the deed. If you already have it prepared, bring it unsigned. Before you sign, keep in mind that changing a name on a title can have consequences that only an attorney can explain to you. You decide whether you sign.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "quitclaim deed",
    intro: 'With your complete information, we fill out the form and you sign before a Notary Public. If you are unsure what suits you, ask an attorney first.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'In English or Spanish', body: 'We explain how signing before a Notary Public works before we begin.' },
      { icon: 'idcard', title: 'Identity confirmed', body: 'The Notary Public checks your valid photo ID and confirms you are signing willingly.' },
      { icon: 'support', title: 'We tell you what we do and what we do not', body: 'We fill out the form with your information and handle the signing before a Notary Public. We do not give legal advice.' },
      { icon: 'clock', title: 'No appointment, first come, first served', body: 'Arrive with your information, or your unsigned deed, and your ID.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come to the office with your deed and your ID. If you have questions before you come, call us.' },
      { icon: 'pin', title: 'Easy to find', body: 'Use "Get directions" to see the route from wherever you are.' },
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
          { text: 'We fill out the quitclaim deed form with the information you give us' },
          { text: 'Signing of your quitclaim deed before a Notary Public' },
          { text: 'Verification of your identity with a valid photo ID' },
          { text: 'A check that the deed is complete and unsigned before we begin' },
          { text: 'Notarization of your signature by the Notary Public' },
          { text: 'We explain how signing works before we begin and what to bring' },
          { text: 'Mobile home title procedures', href: '/en/notary-public/mobile-home-titles', description: 'If what you want to transfer is a mobile home, that is a different process.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something on this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'The current deed to the property: we copy the description and the names from it' },
          { text: 'If you already have the quitclaim deed prepared, bring it complete and unsigned' },
          { text: 'Your valid photo ID (Real ID, passport or consular ID)' },
          { text: 'Everyone who must sign, present in person and with their ID' },
          { text: 'The full name and address of the person receiving the property' },
          { text: 'Do not sign the deed before you come: signing happens in front of the Notary Public' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'Relatives who want to transfer their share of a property and have the information at hand' },
          { text: 'People who want to add, remove or change a name on a property, and have already decided how it should read' },
          { text: 'People who can sign in person, with a valid photo ID and who understand what they are signing' },
          { text: 'People who are not a party to the deed: a Notary Public cannot sign if they are named in it or are related to the person signing' },
        ],
      },
      {
        id: 'que-es', nav: 'What it is', title: 'What a quitclaim deed is',
        items: [
          { text: 'It is a deed with which one person transfers their share of a property to another, without warranties' },
          { text: 'It is often used between relatives: passing a house to a child, adding a spouse, removing someone' },
          { text: 'Here we fill out the form with the information you give us: we only transcribe it' },
          { text: 'If your case is complicated, such as an inheritance or a divorce, consult an attorney or a title company first' },
          { text: 'If you are buying a house or a lot, that is a different process and not this page' },
        ],
      },
      {
        id: 'despues', nav: 'After signing', title: 'Before and after signing',
        items: [
          { text: 'After signing, the deed is recorded with the Clark County Recorder. You handle the recording and the declaration of value that office asks for' },
          { text: 'Changing a title can have consequences for the mortgage, taxes and inheritance, and only an attorney can explain them to you' },
          { text: 'Consult a Nevada attorney before signing if you have questions about what makes sense' },
          { text: 'This notice is informational: it is not legal advice and we do not tell you whether you should do it' },
          { text: 'Who signs and what the deed says is for you to decide, with your attorney' },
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
          { text: 'We do not decide the information on the deed or record it.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your information and your ID', body: 'Walk-ins welcome, no appointment needed, first come, first served. Bring the current deed to the property, the details of the person receiving it and your valid photo ID.' },
      { title: 'We fill out the form', body: 'We transfer the information you give us to the form. You review it and confirm that everything is right before you sign.' },
      { title: 'We confirm your identity', body: 'The Notary Public checks your ID and confirms you are signing willingly.' },
      { title: 'You sign before a Notary Public', body: 'You sign in front of the Notary Public, who notarizes your signature. Recording the deed is something you do afterward, separately.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Will signing', body: 'If you already have a will drafted, it is signed before a Notary Public.', href: '/en/notary-public/wills', image: { src: imgContacta, alt: "Data's & Multiservices advisor in a gray suit seated at his desk in the office" } },
      { title: 'Mobile home title procedures', body: 'If what you want to transfer is a mobile home, that is a different process.', href: '/en/notary-public/mobile-home-titles', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
      { title: 'Power of Attorney', body: 'If you want another person to be able to act for you in the United States, sign a power of attorney before a Notary Public.', href: '/en/notary-public/power-of-attorney', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    items: [
      { q: 'Can you prepare my quitclaim deed?', a: 'We fill out the form with the information you give us: names and property description. We do not decide what it should say or advise you about the property. For that, consult a Nevada attorney.' },
      { q: 'Do you record it?', a: 'No. After signing, the deed is recorded with the Clark County Recorder. That office also asks for a declaration of value. You handle both steps.' },
      { q: 'Is it a good idea to put my house in a relative\'s name with this document?', a: 'We cannot tell you that. Changing a title can have consequences for the mortgage, taxes and inheritance, and only a Nevada attorney can explain them to you. We handle the signing if you decide to sign.' },
      { q: 'Do all the people who sign have to come?', a: 'Yes. Everyone who signs must be present, each with a valid photo ID. We do not sign for another person or accept a deed that is already signed.' },
      { q: 'Do I need an appointment?', a: 'No. We help you first come, first served. Bring the property information and your valid photo ID.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
