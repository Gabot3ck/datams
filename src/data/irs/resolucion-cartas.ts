import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/megamenu/datamultiservices-ayuda-irs.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesora-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgPersonales from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';
import imgAsesor from '../../assets/images/office/datamultiservices-asesor-oficina.webp';

const es: ServicePageContent = {
  title: "Resolución de Cartas del IRS en Español | Las Vegas",
  description:
    "¿Te llegó una carta del IRS? Te explicamos en español qué significa (CP2000, CP14, LT11, CP49), qué plazo tienes y cuáles son tus opciones. Ven con tu carta.",
  breadcrumbLabel: "¿Te Llegó una Carta del IRS? Te Ayudamos en Español",
  service: { name: 'Ayuda con cartas del IRS', serviceType: 'IRS notice assistance' },
  hero: {
    eyebrow: "Cartas del IRS",
    heading: "¿Te Llegó una Carta del IRS?",
    headingAccent: "Te Ayudamos en Español",
    image: { src: heroImg, alt: 'Manos sosteniendo una carta, con otros sobres, unos lentes y una taza vino sobre el mesón de una cocina' },
    paragraphs: [
      'Una carta del IRS casi nunca es el fin del mundo, pero tampoco conviene dejarla sobre la mesa. Cada carta tiene un código arriba a la derecha (como CP2000 o CP14) y una fecha límite impresa. Con esos dos datos ya se sabe de qué se trata y cuánto tiempo hay.',
      'Te leemos la carta contigo, en español, y te explicamos qué dice, qué opciones tienes y cuál es el siguiente paso. Si tu carta es de verificación de identidad (5071C, 4883C o 5747C), la explicamos en otra página.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tus",
    headingAccent: "cartas del IRS",
    intro: 'Una carta mal entendida cuesta tiempo y dinero. La revisamos contigo antes de que contestes o pagues.',
    image: { src: featureImg, alt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
    items: [
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'language', title: 'Te explicamos qué dice', body: 'Traducimos la carta a palabras claras: qué te piden, por qué y hasta cuándo.' },
      { icon: 'clock', title: 'Buscamos tu fecha límite contigo', body: 'Revisamos el plazo de tu carta para que sepas cuánto tiempo tienes antes de decidir.' },
      { icon: 'support', title: 'Te decimos tus opciones', body: 'Aceptar, responder con documentos o pagar a plazos: te explicamos qué implica cada camino.' },
      { icon: 'afsp', title: 'Te decimos qué te toca a ti', body: 'En cartas de cobranza te explicamos tus opciones y te ayudamos a preparar tus documentos, y te decimos con claridad qué gestión te corresponde ante el IRS.' },
      { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Te ayudamos tengas Social Security o ITIN Number, y la carta sea de una declaración que hicimos nosotros o no.' },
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
          { text: 'Lectura de tu carta contigo: qué código tiene, qué dice y qué te piden' },
          { text: 'Explicación del plazo y de lo que puede pasar si no respondes' },
          { text: 'Comparación de la carta con tu declaración y tus documentos, para ver si el IRS tiene razón o falta algo' },
          { text: 'Ayuda para ordenar los documentos que respaldan tu respuesta' },
          { text: 'Ayuda para preparar una respuesta por escrito cuando la carta la pide: la firmas y la envías tú' },
          { text: 'Orientación sobre tus opciones cuando la carta es de cobranza' },
          { text: 'Cartas de verificación de identidad (5071C, 4883C, 5747C)', href: '/irs/verificacion-identidad', description: 'Si tu carta pide confirmar que eres tú, te guiamos paso a paso en esa página.' },
          { text: 'Reembolso que no llega o que se aplicó a una deuda', href: '/taxes/seguimiento-reembolso', description: 'Si el IRS retuvo o aplicó tu reembolso, te ayudamos a entender por qué.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'La carta completa, con todas las páginas y, si lo tienes, el sobre' },
          { text: 'Tu declaración del año al que se refiere la carta' },
          { text: 'Tus W-2, 1099 y otros documentos de ingresos de ese año' },
          { text: 'Identificación oficial y Social Security Number o ITIN Number' },
          { text: 'Comprobantes de pagos que hayas hecho al IRS' },
          { text: 'Otras cartas del IRS sobre el mismo tema, si recibiste más de una' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que recibieron una carta o un aviso del IRS y no entienden qué dice' },
          { text: 'Quienes recibieron una carta por ingresos que el IRS dice que no declararon' },
          { text: 'Quienes recibieron un aviso de saldo adeudado o de cobro' },
          { text: 'Quienes vieron su reembolso aplicado a una deuda' },
          { text: 'Personas con ITIN o con Social Security' },
        ],
      },
      {
        id: 'cuatro-cartas', nav: 'Las cartas más comunes', title: 'Las cartas más comunes',
        intro: 'El código está arriba a la derecha de la carta. Estas son las que más vemos:',
        items: [
          { text: 'CP2000: el IRS compara lo que reportaron tus empleadores y otras fuentes con tu declaración y propone un ajuste si no coinciden. No es una auditoría ni un cobro todavía, y la carta trae un plazo para responder, por lo general de unas semanas' },
          { text: 'CP14: aviso de saldo adeudado. Dice cuánto cree el IRS que debes y que corren intereses y multas. Si el saldo es correcto, la carta indica hasta cuándo pagarlo para evitar más cargos' },
          { text: 'LT11: aviso de intención de embargo con derecho a una audiencia. Es una carta seria: da un plazo corto, por lo general de 30 días, para pedir esa audiencia, y no conviene dejarlo pasar' },
          { text: 'CP49: aviso de que tu reembolso se aplicó a una deuda de impuestos de otro año. No hay nada que pagar con esa carta, pero conviene revisar si el cobro es correcto' },
          { text: 'CP501, CP503 y CP504: avisos de saldo que siguen al CP14 si no se paga. Con el CP504 el IRS avisa que puede empezar a embargar ciertos pagos o bienes' },
        ],
      },
      {
        id: 'plazos', nav: 'Plazos y riesgos', title: 'Plazos y qué pasa si no respondes',
        items: [
          { text: 'La fecha límite está impresa en la carta: búscala hoy' },
          { text: 'Si no respondes un CP2000, el IRS puede aplicar el ajuste que propone y cobrártelo con intereses y multas' },
          { text: 'Si no pagas ni respondes un aviso de saldo, los intereses y las multas siguen corriendo y el IRS puede pasar al cobro forzoso' },
          { text: 'Si necesitas más tiempo, a veces se puede pedir, pero hay que hacerlo antes de que venza el plazo' },
          { text: 'Guarda la carta y el sobre, y envía siempre copias, nunca originales, con comprobante de envío' },
        ],
      },
      {
        id: 'no-cubre', nav: 'Lo que no cubre', title: 'Lo que no cubre', tone: 'exclude',
        intro: 'Preferimos que lo sepas desde el inicio.',
        items: [
          { text: 'No somos abogados ni damos asesoría legal.' },
          { text: 'Ante el IRS te acompañamos solo en auditorías de declaraciones que preparamos nosotros.' },
          { text: 'No te representamos en cobranza: deudas, planes de pago ni Offer in Compromise.' },
          { text: 'No te representamos en apelaciones ante el IRS.' },
          { text: 'No prometemos que el IRS acepte tu respuesta ni cuánto tardará en contestar: lo decide el IRS.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tu carta', body: 'Te atendemos por orden de llegada, también en la tarde y los sábados. Trae el sobre y todas las páginas.' },
      { title: 'Te explicamos qué dice', body: 'Leemos la carta contigo, en español: qué código es, qué te piden y hasta cuándo.' },
      { title: 'Revisamos tus documentos', body: 'Comparamos la carta con tu declaración y tus papeles, para ver si el IRS tiene razón o si falta algo.' },
      { title: 'Te decimos tus opciones', body: 'Aceptar, responder con documentos o pagar a plazos: tú decides con toda la información y con fechas claras.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Verificación de identidad del IRS', body: 'Si tu carta pide confirmar que eres tú, te guiamos paso a paso.', href: '/irs/verificacion-identidad', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Solución de deudas con el IRS', body: 'Si debes impuestos, revisamos tu deuda y te explicamos tus opciones.', href: '/irs/solucion-deudas', image: { src: imgPersonales, alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' } },
      { title: 'Auditorías con el IRS', body: 'Si el IRS va a revisar tu declaración, te explicamos qué pide y te ayudamos a ordenar tus documentos.', href: '/irs/auditorias', image: { src: imgAsesor, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: 'Recibí una carta CP2000. ¿Significa que me van a hacer una auditoría?', a: 'No. El CP2000 dice que lo que reportaron terceros (por ejemplo tus empleadores) no coincide con tu declaración, y propone un ajuste. Puedes estar de acuerdo o no, y en los dos casos hay que responder dentro del plazo de la carta. Si no estás de acuerdo, se responde con documentos que lo respalden.' },
      { q: '¿Qué pasa si ignoro un aviso CP14?', a: 'El saldo no desaparece: siguen corriendo intereses y multas, y el IRS manda más avisos y puede pasar al cobro forzoso. Si no crees deber esa cantidad, o no puedes pagarla toda, lo importante es actuar a tiempo. Trae el aviso y revisamos tus opciones.' },
      { q: 'Me llegó una carta LT11. ¿Qué hago?', a: 'Es un aviso de intención de embargo con derecho a una audiencia, y suele dar un plazo corto, por lo general de 30 días, para pedirla. No la dejes pasar. Te explicamos qué significa y qué opciones hay, pero no te representamos en cobranza ni en apelaciones: si necesitas representación, hay que acudir a un abogado de impuestos o a un Enrolled Agent.' },
      { q: '¿Qué es una carta CP49?', a: 'Es el aviso de que tu reembolso, completo o en parte, se aplicó a una deuda de impuestos de otro año. No tienes que pagar nada por esa carta, pero conviene revisar con tus documentos si el cobro es correcto. Si crees que hay un error, te ayudamos a verlo.' },
      { q: '¿Todas las cartas del IRS dan miedo?', a: 'No. Muchas son avisos informativos, correcciones pequeñas o cambios en tu cuenta. Por eso es importante leerlas con calma y entender de qué tipo son antes de pagar o contestar.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "IRS Letter Help | Las Vegas",
  description:
    "Got an IRS letter? We explain what it means (CP2000, CP14, LT11, CP49), your deadline and your options, in English or Spanish. Las Vegas. Bring your letter.",
  breadcrumbLabel: "Got an IRS Letter? We Help You Understand It",
  service: { name: 'IRS letter assistance', serviceType: 'IRS notice assistance' },
  hero: {
    eyebrow: "IRS letters",
    heading: "Got an IRS Letter?",
    headingAccent: "We Help You Understand It",
    image: { src: heroImg, alt: 'Hands holding a letter, with other envelopes, glasses and a wine-colored mug on a kitchen counter' },
    paragraphs: [
      "An IRS letter is almost never the end of the world, but it's not something to leave on the table either. Every letter has a code at the top right (like CP2000 or CP14) and a printed deadline. With those two details you can already tell what it is about and how much time you have.",
      'We read the letter with you, in English or Spanish, and explain what it says, what your options are and what the next step is. If your letter is about identity verification (5071C, 4883C or 5747C), we explain it on another page.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "IRS letters",
    intro: 'A misunderstood letter costs time and money. We go over it with you before you reply or pay.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor smiling at her desk in the office" },
    items: [
      { icon: 'price', title: 'Clear price before we start', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'language', title: 'We explain what it says', body: 'We turn the letter into plain words: what they are asking, why and by when.' },
      { icon: 'clock', title: 'We find your deadline with you', body: "We check your letter's deadline so you know how much time you have before you decide." },
      { icon: 'support', title: 'We tell you your options', body: 'Agree, reply with documents or pay in installments: we explain what each path means.' },
      { icon: 'afsp', title: 'We tell you what is up to you', body: 'For collection letters we explain your options and help you prepare your documents, and we tell you clearly what you need to handle with the IRS yourself.' },
      { icon: 'idcard', title: 'With SSN or ITIN', body: 'We help you whether you have a Social Security number or an ITIN, and whether the letter is about a tax return we prepared or not.' },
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
          { text: 'Reading your letter with you: what code it has, what it says and what they ask of you' },
          { text: 'An explanation of the deadline and what can happen if you do not respond' },
          { text: 'Comparing the letter with your tax return and your documents, to see whether the IRS is right or something is missing' },
          { text: 'Help organizing the documents that support your response' },
          { text: 'Help preparing a written response when the letter asks for one: you sign it and send it yourself' },
          { text: 'Guidance on your options when the letter is about collections' },
          { text: 'Identity verification letters (5071C, 4883C, 5747C)', href: '/en/irs/identity-verification', description: 'If your letter asks you to confirm it is you, we guide you step by step on that page.' },
          { text: "Refund that hasn't arrived or was applied to a debt", href: '/en/taxes/refund-tracking', description: 'If the IRS held or applied your refund, we help you understand why.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'The complete letter, with all pages and, if you have it, the envelope' },
          { text: 'Your tax return for the year the letter refers to' },
          { text: 'Your W-2s, 1099s and other income documents from that year' },
          { text: 'Official ID and Social Security number or ITIN' },
          { text: 'Proof of any payments you have made to the IRS' },
          { text: 'Other IRS letters about the same issue, if you received more than one' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who this service is for',
        items: [
          { text: 'People who received an IRS letter or notice and do not understand what it says' },
          { text: 'People who received a letter about income the IRS says was not reported' },
          { text: 'People who received a balance due or collection notice' },
          { text: 'People whose refund was applied to a debt' },
          { text: 'People with an ITIN or a Social Security number' },
        ],
      },
      {
        id: 'cuatro-cartas', nav: 'The most common letters', title: 'The most common letters',
        intro: 'The code is at the top right of the letter. These are the ones we see most:',
        items: [
          { text: 'CP2000: the IRS compares what your employers and other sources reported with your tax return and proposes an adjustment if they do not match. It is not an audit or a collection yet, and the letter has a deadline to respond, usually a few weeks' },
          { text: 'CP14: balance due notice. It says how much the IRS believes you owe and that interest and penalties are accruing. If the balance is correct, the letter says by when to pay it to avoid more charges' },
          { text: 'LT11: notice of intent to levy with the right to a hearing. This is a serious letter: it gives a short deadline, usually 30 days, to request that hearing, and it should not be missed' },
          { text: 'CP49: notice that your refund was applied to a tax debt from another year. There is nothing to pay with this letter, but it is worth checking whether the offset is correct' },
          { text: 'CP501, CP503 and CP504: balance notices that follow the CP14 if it is not paid. With the CP504 the IRS warns that it may start to levy certain payments or property' },
        ],
      },
      {
        id: 'plazos', nav: 'Deadlines and risks', title: 'Deadlines and what happens if you do not respond',
        items: [
          { text: 'The deadline is printed on the letter: look for it today' },
          { text: 'If you do not respond to a CP2000, the IRS may apply the adjustment it proposes and bill you for it with interest and penalties' },
          { text: 'If you do not pay or respond to a balance notice, interest and penalties keep growing and the IRS may move to forced collection' },
          { text: 'If you need more time, it can sometimes be requested, but it has to be done before the deadline passes' },
          { text: 'Keep the letter and the envelope, and always send copies, never originals, with proof of delivery' },
        ],
      },
      {
        id: 'no-cubre', nav: "What's not covered", title: "What's not covered", tone: 'exclude',
        intro: 'We prefer that you know from the start.',
        items: [
          { text: 'We are not attorneys and do not give legal advice.' },
          { text: 'With the IRS, we only assist you in audits of returns we prepared.' },
          { text: 'We do not represent you in collections: tax debts, payment plans or Offer in Compromise.' },
          { text: 'We do not represent you in IRS appeals.' },
          { text: 'We do not promise that the IRS will accept your response or how long it will take to reply: the IRS decides.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Visit with your letter', body: 'Walk-ins welcome, first come, first served, including evenings and Saturdays. Bring the envelope and all the pages.' },
      { title: 'We explain what it says', body: 'We read the letter with you, in English or Spanish: what code it is, what they are asking and by when.' },
      { title: 'We review your documents', body: 'We compare the letter with your tax return and your papers, to see whether the IRS is right or something is missing.' },
      { title: 'We tell you your options', body: 'Agree, reply with documents or pay in installments: you decide with all the information and clear dates.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'IRS identity verification', body: 'If your letter asks you to confirm it is you, we guide you step by step.', href: '/en/irs/identity-verification', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'IRS tax debt resolution', body: 'If you owe taxes, we review your debt and explain your options.', href: '/en/irs/tax-debt-resolution', image: { src: imgPersonales, alt: 'Tax forms, calculator and a wine-colored folder on a wooden desk' } },
      { title: 'IRS audits', body: 'If the IRS is going to review your tax return, we explain what it asks for and help you organize your documents.', href: '/en/irs/audits', image: { src: imgAsesor, alt: "Data's & Multiservices advisor in a dark jacket, smiling in the office" } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: 'I got a CP2000 letter. Does it mean I am being audited?', a: "No. The CP2000 says that what third parties reported (for example your employers) does not match your tax return, and it proposes an adjustment. You can agree or disagree, and in both cases you have to respond within the letter's deadline. If you disagree, you respond with documents that support your position." },
      { q: 'What happens if I ignore a CP14 notice?', a: 'The balance does not go away: interest and penalties keep growing, and the IRS sends more notices and may move to forced collection. If you do not think you owe that amount, or you cannot pay all of it, the important thing is to act on time. Bring the notice and we will go over your options.' },
      { q: 'I received an LT11 letter. What should I do?', a: 'It is a notice of intent to levy with the right to a hearing, and it usually gives a short deadline, generally 30 days, to request it. Do not let it pass. We explain what it means and what options there are, but we do not represent you in collections or appeals: if you need representation, you have to go to a tax attorney or an Enrolled Agent.' },
      { q: 'What is a CP49 letter?', a: 'It is the notice that your refund, in full or in part, was applied to a tax debt from another year. You do not have to pay anything because of this letter, but it is worth checking with your documents whether the offset is correct. If you think there is an error, we help you look into it.' },
      { q: 'Are all IRS letters something to worry about?', a: 'No. Many are informational notices, small corrections or changes to your account. That is why it is important to read them calmly and understand what type they are before you pay or reply.' },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
