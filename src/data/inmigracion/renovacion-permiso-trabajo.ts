import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-inmigracion-tramites.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgAsesor from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import imgDocumentos from '../../assets/images/megamenu/datamultiservices-inmigracion-documentos.webp';

const es: ServicePageContent = {
  title: "Renovar Permiso de Trabajo en Español | Las Vegas",
  description:
    "Te ayudamos a llenar el I-765 para renovar tu permiso de trabajo (EAD), en español, en Las Vegas. Pídelo con tiempo. No somos abogados ni damos asesoría legal.",
  breadcrumbLabel: "Renovación de Permiso de Trabajo (I-765) en Las Vegas",
  service: { name: 'Renovación de permiso de trabajo (I-765)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Formulario I-765",
    heading: "Renovación de Permiso de Trabajo (I-765)",
    headingAccent: "en Las Vegas",
    image: { src: heroImg, alt: 'Manos llenando un formulario sobre una mesa de madera con una carpeta de pestañas, pilas de documentos, un sobre manila y libretas vino' },
    paragraphs: [
      'Si tu permiso de trabajo (EAD) está por vencer, el I-765 es el formulario que USCIS usa para pedir uno nuevo. Te ayudamos a llenarlo con tus datos y los de tu permiso actual, en español. Tú decides cada respuesta, revisas todo y firmas.',
      'El plazo oficial de USCIS es pedirlo desde 6 meses antes de que venza. En la mayoría de los casos, USCIS dejó de extender automáticamente el permiso mientras esperas: no cuentes con eso y pídelo cuanto antes. Revisa la regla vigente en uscis.gov.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para",
    headingAccent: "renovar tu permiso",
    intro: 'Pedir tu permiso con tiempo importa. Te ayudamos a llenar el formulario con calma, sin tecnicismos, y te decimos con claridad qué hacemos y qué no.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'language', title: 'Todo en español', body: 'Te leemos cada pregunta del formulario en español y revisamos que estén los documentos de la lista oficial.' },
      { icon: 'support', title: 'Copiamos los datos de tu permiso', body: 'Tomamos del permiso que ya tienes lo que ahí aparece. Tú revisas todo antes de firmar.' },
      { icon: 'idcard', title: 'Revisamos que no falte nada', body: 'Repasamos los campos y los documentos de la lista oficial antes de que firmes.' },
      { icon: 'clock', title: 'Con tiempo', body: 'El plazo oficial es desde 6 meses antes de que venza. Si ya estás dentro de ese plazo, ven cuanto antes.' },
      { icon: 'office', title: 'Oficina física en Las Vegas', body: 'Ven con tu permiso y tus documentos. Te atendemos por orden de llegada.' },
      { icon: 'pin', title: 'Información oficial a la mano', body: 'Te mostramos dónde están las instrucciones y las tarifas vigentes del formulario en uscis.gov.' },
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
          { text: 'Te ayudamos a llenar el formulario I-765 con tus datos' },
          { text: 'Copiamos de tu permiso actual los datos que ya aparecen en él, incluida la categoría. No decidimos si sigue siendo la que te corresponde' },
          { text: 'Revisamos que no falte ningún campo ni documento de la lista oficial' },
          { text: 'Tú decides cada respuesta, revisas todo y firmas tu formulario' },
          { text: 'Te decimos que el plazo oficial de USCIS es desde 6 meses antes de que venza tu permiso, y dónde ver la regla vigente en uscis.gov' },
        ],
      },
      {
        id: 'documentos', nav: 'Qué traer', title: 'Qué necesitas traer',
        intro: 'Según tu caso, las instrucciones del I-765 indican la lista oficial. Si te falta algo, llámanos antes de venir.',
        items: [
          { text: 'Tu permiso de trabajo actual, por los dos lados' },
          { text: 'Identificación vigente con foto' },
          { text: 'Tu pasaporte y los documentos migratorios que ya tienes, como recibos o aprobaciones de USCIS (I-797)' },
          { text: 'Tu número de USCIS o de registro de extranjero (A-Number), que aparece en tu permiso' },
          { text: 'Las fotos de pasaporte que pida USCIS para tu caso. No las tomamos en la oficina' },
          { text: 'Cualquier carta que USCIS te haya enviado' },
        ],
      },
      {
        id: 'quien', nav: 'Quién puede usarlo', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que ya tienen un permiso de trabajo y saben que van a pedir otro' },
          { text: 'Quienes prefieren llenar el formulario en español, con alguien que les lea cada pregunta' },
          { text: 'Solicitud de permiso de trabajo', href: '/inmigracion/permiso-trabajo', description: '¿Es tu primer permiso? Ve a esta página.' },
          { text: 'Renovación de DACA', href: '/inmigracion/renovacion-daca', description: 'Si tu permiso es de DACA, la renovación incluye el permiso y tiene su propia página.' },
          { text: 'Este servicio no es para quien ya tiene el permiso vencido ni para quien no sabe qué trámite le toca: habla antes con un abogado de inmigración o con un representante acreditado por el Departamento de Justicia' },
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
          { text: 'No decidimos si te corresponde una extensión automática ni qué pasa con tu empleo.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Llega con tu permiso actual', body: 'Te atendemos por orden de llegada. Trae tu permiso, tu identificación y tus documentos migratorios.' },
      { title: 'Llenamos el formulario con tus datos', body: 'Escribimos en el I-765 lo que tú nos dictas y lo que aparece en tu permiso actual. Tú decides cada respuesta.' },
      { title: 'Revisas y firmas', body: 'Lees el formulario completo con calma. Si algo no es correcto, se cambia. Tú firmas; nosotros firmamos solo la sección de quien prepara el formulario.' },
      { title: 'Presentas tú, con tiempo', body: 'Tú presentas tu solicitud a USCIS, como indican sus instrucciones. Los tiempos y las tarifas los publica USCIS en uscis.gov.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Solicitud de permiso de trabajo', body: 'Para quien pide su primer permiso de trabajo, con el formulario I-765.', href: '/inmigracion/permiso-trabajo', image: { src: imgFachada, alt: "Fachada de la oficina de Data's Multiservices en Las Vegas, con el letrero Taxes & Notary en el vidrio" } },
      { title: 'Renovación de DACA', body: 'La renovación de DACA incluye el permiso de trabajo y se hace en su propia página.', href: '/inmigracion/renovacion-daca', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" } },
      { title: 'Tarjeta de Social Security', body: 'Si tu permiso ya fue aprobado y necesitas tu tarjeta, te ayudamos a llenar el formulario SS-5.', href: '/inmigracion/tarjeta-social-security', image: { src: imgDocumentos, alt: 'Manos sobre unos documentos en una mesa junto a dos pasaportes cerrados, un diccionario y una maleta vino abierta' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuándo debo pedir la renovación?', a: 'El plazo oficial de USCIS es desde 6 meses antes de que venza tu permiso. Pídela cuanto antes: USCIS decide los tiempos y no podemos prometerlos.' },
      { q: '¿Sigo trabajando mientras USCIS responde?', a: 'No podemos responderte eso. USCIS dejó de extender automáticamente muchos permisos de trabajo cuando se pide la renovación, y la regla vigente está en uscis.gov. Habla con tu empleador y con un abogado de inmigración o un representante acreditado por el Departamento de Justicia.' },
      { q: '¿Qué datos copian de mi permiso actual?', a: 'Tu nombre, tu número de USCIS (A-Number) y la categoría que aparece en la tarjeta, entre otros. Los copiamos tal como están en tu permiso y tú los revisas antes de firmar. No decidimos si esa categoría sigue siendo la que te corresponde.' },
      { q: '¿Qué pasa si mi permiso ya se venció?', a: 'USCIS tiene reglas distintas para esos casos y no podemos decirte qué hacer. Habla cuanto antes con un abogado de inmigración o con un representante acreditado por el Departamento de Justicia.' },
      { q: '¿Necesito un abogado?', a: 'Si no sabes qué trámite te corresponde, si tienes antecedentes, una orden de deportación, una negativa anterior o dudas sobre tu estatus, habla antes con un abogado de inmigración o un representante acreditado por el Departamento de Justicia (lista oficial en justice.gov/eoir). Nosotros solo llenamos el formulario con la información que tú nos das.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "Work Permit Renewal (EAD) Form Help | Las Vegas",
  description:
    "We help you fill out Form I-765 to renew your work permit (EAD), in Las Vegas. Apply early. We are not attorneys and give no legal advice.",
  breadcrumbLabel: "Work Permit Renewal (I-765) Form Help in Las Vegas",
  service: { name: 'Work permit renewal (I-765)', serviceType: 'Immigration form preparation' },
  hero: {
    eyebrow: "Form I-765",
    heading: "Work Permit Renewal (I-765)",
    headingAccent: "Form Help in Las Vegas",
    image: { src: heroImg, alt: 'Hands filling out a form on a wooden table with a tabbed folder, stacks of documents, a manila envelope and burgundy notebooks' },
    paragraphs: [
      'If your work permit (EAD) is about to expire, Form I-765 is what USCIS uses to request a new one. We help you fill it out with your details and those on your current permit. You decide every answer, review everything and sign. Service in English and Spanish.',
      'USCIS says you can apply up to 6 months before your permit expires. In most cases, USCIS no longer automatically extends your permit while you wait: do not count on it, and apply as early as you can. Check the current rule on uscis.gov.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us to",
    headingAccent: "renew your permit",
    intro: 'Applying early matters. We help you fill out the form without rushing, in plain language, and tell you clearly what we do and what we do not.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'language', title: 'Service in English and Spanish', body: 'We go through each question on the form with you and check that the documents on the official list are there.' },
      { icon: 'support', title: 'We copy the details from your permit', body: 'We take what already appears on the permit you have. You review everything before you sign.' },
      { icon: 'idcard', title: 'We check nothing is missing', body: 'We go over the fields and the documents on the official list before you sign.' },
      { icon: 'clock', title: 'Apply early', body: 'The official window opens 6 months before your permit expires. If you are already inside it, come in as soon as you can.' },
      { icon: 'office', title: 'A real office in Las Vegas', body: 'Come in with your permit and your documents. Walk-ins welcome, first come, first served.' },
      { icon: 'pin', title: 'Official information at hand', body: 'We show you where the current form instructions and fees are on uscis.gov.' },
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
          { text: 'We help you fill out Form I-765 with your details' },
          { text: 'We copy from your current permit the details already printed on it, including the category. We do not decide whether it is still the one that applies to you' },
          { text: 'We check that no field or document on the official list is missing' },
          { text: 'You decide every answer, review everything and sign your form' },
          { text: 'We tell you that USCIS lets you apply up to 6 months before your permit expires, and where to see the current rule on uscis.gov' },
        ],
      },
      {
        id: 'documentos', nav: 'What to bring', title: 'What you need to bring',
        intro: 'Depending on your case, the I-765 instructions give the official list. If something is missing, call us before you come.',
        items: [
          { text: 'Your current work permit, front and back' },
          { text: 'Valid photo ID' },
          { text: 'Your passport and the immigration documents you already have, such as USCIS receipts or approval notices (I-797)' },
          { text: 'Your USCIS or Alien Registration Number (A-Number), printed on your permit' },
          { text: 'Any passport photos USCIS calls for in your case. We do not take them at the office' },
          { text: 'Any letter USCIS has sent you' },
        ],
      },
      {
        id: 'quien', nav: "Who it's for", title: "Who it's for",
        items: [
          { text: 'People who already have a work permit and know they are applying for another one' },
          { text: 'People who prefer to fill out the form with someone who goes through each question with them' },
          { text: 'Work permit application', href: '/en/immigration/work-permit', description: 'Is this your first permit? Go to this page.' },
          { text: 'DACA renewal', href: '/en/immigration/daca-renewal', description: 'If your permit is a DACA permit, the renewal includes it and has its own page.' },
          { text: 'This service is not for people whose permit has already expired or who do not know which process applies to them: talk first with an immigration attorney or a Department of Justice accredited representative' },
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
          { text: 'We do not decide whether an automatic extension applies to you or what happens with your job.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come in with your current permit', body: 'Walk-ins welcome, first come, first served. Bring your permit, your ID and your immigration documents.' },
      { title: 'We fill out the form with your details', body: 'We write on the I-765 what you tell us and what appears on your current permit. You decide every answer.' },
      { title: 'You review and sign', body: 'You read the whole form without rushing. If something is wrong, we change it. You sign; we sign only the preparer section.' },
      { title: 'You file it, early', body: 'You submit your application to USCIS as its instructions say. USCIS publishes the processing times and fees on uscis.gov.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'Work permit application', body: 'For people requesting their first work permit, with Form I-765.', href: '/en/immigration/work-permit', image: { src: imgFachada, alt: "Front of the Data's Multiservices office in Las Vegas, with a sign on the glass" } },
      { title: 'DACA renewal', body: 'A DACA renewal includes the work permit and has its own page.', href: '/en/immigration/daca-renewal', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" } },
      { title: 'Social Security card', body: 'If your permit is already approved and you need your card, we help you fill out Form SS-5.', href: '/en/immigration/social-security-card', image: { src: imgDocumentos, alt: 'Hands on some documents on a table next to two closed passports, a dictionary and an open burgundy suitcase' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, talking against a burgundy background" },
    items: [
      { q: 'When should I apply to renew?', a: 'USCIS says you can apply up to 6 months before your permit expires. Apply as early as you can: USCIS decides the timing and we cannot promise it.' },
      { q: 'Can I keep working while USCIS reviews my application?', a: 'We cannot answer that. USCIS stopped automatically extending many work permits when a renewal is filed, and the current rule is on uscis.gov. Talk with your employer and with an immigration attorney or a Department of Justice accredited representative.' },
      { q: 'What details do you copy from my current permit?', a: 'Your name, your USCIS number (A-Number) and the category printed on the card, among others. We copy them as they appear on your permit and you review them before you sign. We do not decide whether that category is still the one that applies to you.' },
      { q: 'What if my permit has already expired?', a: 'USCIS has different rules for those cases and we cannot tell you what to do. Talk as soon as you can with an immigration attorney or a Department of Justice accredited representative.' },
      { q: 'Do I need an attorney?', a: 'If you are not sure which process applies to you, or you have a criminal record, a removal order, a prior denial or questions about your status, talk first with an immigration attorney or a Department of Justice accredited representative (official list at justice.gov/eoir). We only fill out the form with the information you give us.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
