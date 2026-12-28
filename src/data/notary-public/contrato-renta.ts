import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/notary-public/datamultiservices-notary-public-contrato-renta-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import imgPoderes from '../../assets/images/megamenu/datamultiservices-notary-poderes.webp';
import imgAsesor from '../../assets/images/cta/contacta-datamultiservices.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';

const es: ServicePageContent = {
  title: "Contrato de Renta en Español | Las Vegas",
  description:
    "Firma tu contrato de renta ante notary public en Las Vegas, en español, para propietarios e inquilinos. No somos abogados ni damos asesoría legal.",
  breadcrumbLabel: "Contrato de Renta con Firma ante Notary Public en Las Vegas",
  service: { name: 'Contrato de renta con firma ante notary public', serviceType: 'Notary Public rental agreement signing' },
  hero: {
    eyebrow: "Contrato de renta",
    heading: "Contrato de Renta con Firma ante Notary Public",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Dueña e inquilino firmando un contrato de renta en la cocina de un departamento vacío' },
    paragraphs: [
      'Si vas a rentar o a dar en renta una casa, un apartamento o un cuarto, lo normal es dejar el acuerdo por escrito y que los dos firmen. Aquí puedes firmar tu contrato de renta ante notary public: un Notary Public de Nevada confirma la identidad de cada firmante y certifica sus firmas.',
      'Si ya tienen el contrato, tráiganlo sin firmar. Si no, te ayudamos a llenar un formato con lo que ustedes acordaron. No decidimos las cláusulas ni les decimos cuáles les convienen. Vienen los dos con su ID y firman en español, por orden de llegada.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "contrato de renta",
    intro: 'Con las dos partes presentes y el contrato listo, la firma ante notary public se hace en una sola visita.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Te atendemos en español', body: 'Te explicamos cómo es la firma antes de empezar, para propietarios e inquilinos.' },
      { icon: 'idcard', title: 'Identidad confirmada', body: 'El Notary Public revisa la ID vigente con foto de cada firmante y comprueba que firman por voluntad propia.' },
      { icon: 'support', title: 'Ustedes deciden el contrato', body: 'No decidimos qué dice ni si les conviene firmarlo. Eso lo acuerdan las partes, o su abogado.' },
      { icon: 'clock', title: 'Sin cita, por orden de llegada', body: 'Lleguen juntos con el contrato sin firmar y los atendemos en la misma visita.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven a la oficina y firmen frente al Notary Public. Si hay dudas antes de venir, llámanos.' },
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
          { text: 'Firma de tu contrato de renta ante notary public' },
          { text: 'Si no tienen contrato, te ayudamos a llenar un formato con lo que ustedes acordaron' },
          { text: 'Verificación de la identidad de cada firmante con una ID vigente con foto' },
          { text: 'Revisión de que el contrato esté completo y sin firmar antes de empezar' },
          { text: 'Certificación de las firmas por el Notary Public' },
          { text: 'Te explicamos cómo es la firma antes de empezar y qué traer' },
          { text: 'Contrato de acuerdo de pago', href: '/notary-public/contrato-pago', description: 'Si además quieren dejar firmado un acuerdo para pagar una cantidad entre personas, esa página lo explica.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'El contrato de renta, sin firmar y con todas las páginas, si ya lo tienen' },
          { text: 'ID vigente con foto de cada persona que firma' },
          { text: 'Todos los firmantes presentes en persona: propietario, inquilino y quien más firme' },
          { text: 'Los datos del contrato a la mano: dirección, nombres completos, monto, fechas y lo demás que acordaron' },
          { text: 'Una copia del contrato para cada parte, si la quieren' },
          { text: 'No firmen antes de venir: la firma se hace delante del Notary Public' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Propietarios que quieren dejar firmado el contrato de renta de una casa, apartamento o cuarto' },
          { text: 'Inquilinos que necesitan firmar su contrato ante notary public' },
          { text: 'Personas que pueden firmar en persona, con ID vigente con foto y entendiendo lo que firman' },
          { text: 'Quienes buscan a alguien independiente: un Notary Public no puede firmar si es parte del contrato o pariente de quien firma' },
        ],
      },
      {
        id: 'quien-redacta', nav: 'Quién decide', title: 'Quién decide el contrato y quién firma',
        items: [
          { text: 'Las condiciones las acuerdan las partes. Nosotros te ayudamos a pasarlas a un formato' },
          { text: 'El Notary Public no decide las cláusulas, el monto ni los plazos' },
          { text: 'El Notary Public no verifica que lo que dice el contrato sea verdadero ni válido' },
          { text: 'Si necesitan saber qué conviene incluir o cuáles son sus derechos como propietario o inquilino, consulten con un abogado de Nevada' },
          { text: 'Cada parte decide por sí misma si firma o no' },
        ],
      },
      {
        id: 'firma', nav: 'Cómo es la firma', title: 'Cómo es la firma ante notary public',
        items: [
          { text: 'Llegan con sus ID y el contrato sin firmar' },
          { text: 'El Notary Public confirma quién es cada uno y que firman por voluntad propia' },
          { text: 'Cada parte firma delante de él' },
          { text: 'El Notary Public certifica las firmas con su sello' },
          { text: 'Si uno de los firmantes no puede venir, no podemos firmar por él ni con un documento ya firmado' },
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
          { text: 'No decidimos las cláusulas del contrato ni te asesoramos sobre desalojos, depósitos o disputas entre propietario e inquilino.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Vengan con el contrato y sus ID', body: 'Los atendemos sin cita, por orden de llegada. Traigan el contrato sin firmar, o las condiciones que acordaron, y la ID vigente con foto de cada firmante.' },
      { title: 'Revisamos que esté completo', body: 'Si no traen contrato, te ayudamos a llenar un formato con lo que acordaron. Vemos que tenga todas las páginas, los nombres y las fechas, y que nadie lo haya firmado todavía.' },
      { title: 'Confirmamos la identidad', body: 'El Notary Public revisa las ID y comprueba que cada persona firma por voluntad propia.' },
      { title: 'Firman ante notary public', body: 'Cada parte firma delante del Notary Public y él certifica las firmas.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Contrato de acuerdo de pago', body: 'Si dos personas acordaron cómo pagar una cantidad, pueden firmarlo ante notary public.', href: '/notary-public/contrato-pago', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con traje gris sentado en su escritorio de la oficina" } },
      { title: 'Affidavit o declaración jurada', body: 'Si te pidieron una declaración jurada, se firma ante notary public con juramento.', href: '/notary-public/affidavit', image: { src: imgPoderes, alt: 'Manos firmando un documento sobre una carpeta vino mientras otra persona sostiene la hoja, con un sello sobre el escritorio' } },
      { title: 'Visítanos o escríbenos', body: 'Si tienes dudas antes de venir, llámanos o pasa por la oficina.', href: '/contacto', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    items: [
      { q: '¿Pueden redactar mi contrato de renta?', a: 'Te ayudamos a llenar un formato con lo que ustedes acordaron. No decidimos las cláusulas ni les decimos cuáles les convienen. Si necesitan ayuda para saber qué incluir, consulten con un abogado de Nevada.' },
      { q: '¿Tienen que venir los dos, propietario e inquilino?', a: 'Sí. Todos los que firman deben estar presentes, cada uno con su ID vigente con foto. No firmamos por otra persona ni un contrato que ya venga firmado.' },
      { q: '¿Con esto el contrato queda protegido ante una corte?', a: 'No podemos decir eso. El Notary Public certifica las firmas, pero no verifica el contenido ni decide si el contrato es válido o qué efecto tendrá. Eso es una pregunta para un abogado de Nevada.' },
      { q: '¿Puede firmar un familiar mío como Notary Public?', a: 'No. Un Notary Public no puede firmar si es parte del documento, está nombrado en él o es pariente de quien firma. Por eso la firma se hace con alguien independiente.' },
      { q: '¿Necesito cita?', a: 'No. Te atendemos por orden de llegada. Lleguen todos los firmantes juntos, con su ID y el contrato sin firmar.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Rental Agreement Signing | Las Vegas",
  description:
    "Sign your rental agreement before a notary public in Las Vegas, in English or Spanish, for landlords and tenants. We are not attorneys.",
  breadcrumbLabel: "Rental Agreement Signing Before a Notary Public in Las Vegas",
  service: { name: 'Rental agreement signing before a notary public', serviceType: 'Notary Public rental agreement signing' },
  hero: {
    eyebrow: "Rental agreement",
    heading: "Rental Agreement Signing Before a Notary Public",
    headingAccent: "in Las Vegas",
    image: { src: heroImg, alt: 'Landlord and tenant signing a rental agreement in the kitchen of an empty apartment' },
    paragraphs: [
      'If you are going to rent or lease out a house, an apartment or a room, the usual thing is to put the agreement in writing and have both parties sign. Here you can sign your rental agreement before a notary public: a Nevada Notary Public confirms each signer\'s identity and notarizes their signatures.',
      'If you already have the agreement, bring it unsigned. If not, we help you fill out a form with what you both agreed on. We do not decide the clauses or tell you which ones suit you. Both of you come with your IDs and sign in English or Spanish, first come, first served.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "rental agreement",
    intro: 'With both parties present and the agreement ready, signing before a notary public takes a single visit.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We explain how the signing works before we start, for landlords and tenants.' },
      { icon: 'idcard', title: 'Identity confirmed', body: "The Notary Public checks each signer's valid photo ID and confirms they sign of their own free will." },
      { icon: 'support', title: 'You decide the agreement', body: 'We do not decide what it says or whether you should sign it. The parties agree on that, or their attorney does.' },
      { icon: 'clock', title: 'No appointment, first come, first served', body: 'Arrive together with the unsigned agreement and we serve you in the same visit.' },
      { icon: 'office', title: 'Physical office in Las Vegas', body: 'Come to the office and sign in front of the Notary Public. If you have questions before you come, call us.' },
      { icon: 'pin', title: 'Easy to find', body: 'Use "Get directions" to see the route from wherever you are.' },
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
          { text: 'Signing your rental agreement before a notary public' },
          { text: 'If you do not have an agreement, we help you fill out a form with what you both agreed on' },
          { text: "Verification of each signer's identity with a valid photo ID" },
          { text: 'A check that the agreement is complete and unsigned before we start' },
          { text: 'Notarization of the signatures by the Notary Public' },
          { text: 'We explain how the signing works before we start and what to bring' },
          { text: 'Payment agreement', href: '/en/notary-public/payment-agreement', description: 'If you also want to sign an agreement to pay an amount between people, that page explains it.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'The rental agreement, unsigned and with all pages, if you already have it' },
          { text: 'A valid photo ID for each person who signs' },
          { text: 'All signers present in person: landlord, tenant and anyone else who signs' },
          { text: 'The agreement details at hand: address, full names, amount, dates and anything else you agreed on' },
          { text: 'A copy of the agreement for each party, if you want one' },
          { text: 'Do not sign before you come: the signature is made in front of the Notary Public' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who can use this service',
        items: [
          { text: 'Landlords who want to have the rental agreement for a house, apartment or room signed' },
          { text: 'Tenants who need to sign their agreement before a notary public' },
          { text: 'People who can sign in person, with a valid photo ID and understanding what they sign' },
          { text: 'People looking for an independent party: a Notary Public cannot sign if they are a party to the agreement or related to the signer' },
        ],
      },
      {
        id: 'quien-redacta', nav: 'Who decides', title: 'Who decides the agreement and who signs',
        items: [
          { text: 'The parties agree on the terms. We help you put them on a form' },
          { text: 'The Notary Public does not decide the clauses, the amount or the terms' },
          { text: 'The Notary Public does not verify that what the agreement says is true or valid' },
          { text: 'If you need to know what to include or what your rights are as a landlord or tenant, consult a Nevada attorney' },
          { text: 'Each party decides for themselves whether or not to sign' },
        ],
      },
      {
        id: 'firma', nav: 'How the signing works', title: 'How signing before a notary public works',
        items: [
          { text: 'You arrive with your IDs and the unsigned agreement' },
          { text: 'The Notary Public confirms who each person is and that they sign of their own free will' },
          { text: 'Each party signs in front of them' },
          { text: 'The Notary Public notarizes the signatures with their seal' },
          { text: 'If one of the signers cannot come, we cannot sign for them or accept an already signed document' },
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
          { text: 'We do not decide the clauses of the agreement or advise you on evictions, deposits or landlord-tenant disputes.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with the agreement and your IDs', body: 'We serve you with no appointment, first come, first served. Bring the unsigned agreement, or the terms you agreed on, and the valid photo ID of each signer.' },
      { title: 'We check that it is complete', body: 'If you do not bring an agreement, we help you fill out a form with what you agreed on. We check that it has all its pages, the names and the dates, and that no one has signed it yet.' },
      { title: 'We confirm identity', body: 'The Notary Public checks the IDs and confirms that each person signs of their own free will.' },
      { title: 'You sign before a notary public', body: 'Each party signs in front of the Notary Public, who notarizes the signatures.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Payment agreement', body: 'If two people agreed on how to pay an amount, they can sign it before a notary public.', href: '/en/notary-public/payment-agreement', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a gray suit seated at his desk in the office" } },
      { title: 'Affidavit (sworn statement)', body: 'If you were asked for a sworn statement, it is signed before a notary public under oath.', href: '/en/notary-public/affidavit', image: { src: imgPoderes, alt: 'Hands signing a document on a wine-colored folder while another person holds the page, with a stamp on the desk' } },
      { title: 'Visit or contact us', body: 'If you have questions before you come, call us or stop by the office.', href: '/en/contact', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with the Taxes & Notary sign on the glass" } },
    ],
  },
  faq: {
    kicker: "Frequently asked questions",
    items: [
      { q: 'Can you draft my rental agreement?', a: 'We help you fill out a form with what you both agreed on. We do not decide the clauses or tell you which ones suit you. If you need help knowing what to include, consult a Nevada attorney.' },
      { q: 'Do both the landlord and the tenant have to come?', a: 'Yes. Everyone who signs must be present, each with a valid photo ID. We do not sign for someone else or accept an agreement that arrives already signed.' },
      { q: 'Does this protect the agreement in court?', a: 'We cannot say that. The Notary Public notarizes the signatures, but does not verify the content or decide whether the agreement is valid or what effect it will have. That is a question for a Nevada attorney.' },
      { q: 'Can a relative of mine act as the Notary Public?', a: 'No. A Notary Public cannot sign if they are a party to the document, are named in it or are related to the signer. That is why the signing is done with an independent party.' },
      { q: 'Do I need an appointment?', a: 'No. We serve you first come, first served. Arrive with all the signers together, with their IDs and the unsigned agreement.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
