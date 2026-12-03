import type { ServicePageContent, ServicePageI18n } from '../service-page';
import { BUSINESS } from '@config/site';

import heroImg from '../../assets/images/irs/datamultiservices-irs-acuerdos-pago-las-vegas.webp';
import featureImg from '../../assets/images/office/datamultiservices-asesor-oficina.webp';
import faqImg from '../../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp';
import imgFachada from '../../assets/images/office/datamultiservices-fachada-las-vegas.webp';
import imgNegocio from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';
import imgAyudaIrs from '../../assets/images/megamenu/datamultiservices-ayuda-irs.webp';

const es: ServicePageContent = {
  title: "Acuerdos de Pago con el IRS | Las Vegas",
  description:
    "¿No puedes pagar todo lo que debes al IRS? Te explicamos el acuerdo de pago (Installment Agreement) y te ayudamos a preparar tu solicitud. En español.",
  breadcrumbLabel: "Acuerdos de Pago con el IRS (Installment Agreement)",
  service: { name: 'Acuerdos de pago con el IRS', serviceType: 'IRS installment agreement assistance' },
  hero: {
    eyebrow: "Acuerdos de pago",
    heading: "Acuerdos de Pago con el IRS",
    headingAccent: "(Installment Agreement)",
    image: { src: heroImg, alt: 'Hombre anotando un presupuesto en un cuaderno, con cuentas y calculadora en el patio de su casa' },
    paragraphs: [
      'Si debes impuestos y no puedes pagar todo de una vez, el IRS te permite pagar en partes con un acuerdo de pago, llamado en inglés Installment Agreement. Con un acuerdo, mientras cumplas lo pactado, el IRS no pasa al cobro forzoso, y sabes cuánto pagar cada mes.',
      'Te explicamos cómo funciona, qué tipo de acuerdo se parece a tu caso y qué condiciones debes cumplir, en español. Te ayudamos a preparar tu solicitud: la presentas tú y el IRS decide.',
    ],
  },
  features: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué elegirnos para tu",
    headingAccent: "acuerdo de pago",
    intro: 'Un acuerdo de pago bien elegido evita problemas con el IRS. Un acuerdo que no puedes cumplir los empeora. Lo revisamos contigo antes de pedirlo.',
    image: { src: featureImg, alt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" },
    items: [
      { icon: 'price', title: 'Precio claro antes de empezar', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
      { icon: 'support', title: 'Te ayudamos a preparar tu solicitud', body: 'Revisamos tu deuda y tus ingresos contigo y preparamos los formularios y los datos para pedir el acuerdo.' },
      { icon: 'language', title: 'Te explicamos en español', body: 'Corto plazo, largo plazo, débito directo: te decimos qué significa cada cosa antes de decidir.' },
      { icon: 'clock', title: 'Cuota que sí puedas pagar', body: 'Te ayudamos a calcular una cuota realista, porque atrasarte puede cancelar el acuerdo.' },
      { icon: 'afsp', title: 'Con AFSP y con límites claros', body: 'Preparadores que completaron el Annual Filing Season Program del IRS. No te representamos en cobranza: tú presentas la solicitud.' },
      { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Te ayudamos tengas Social Security o ITIN Number.' },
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
          { text: 'Explicación de cómo funciona un acuerdo de pago y de qué tipos hay' },
          { text: 'Revisión de tu deuda y de tus ingresos y gastos, para estimar una cuota que sí puedas cumplir' },
          { text: 'Te ayudamos a preparar tu solicitud: el Formulario 9465 (solicitud de acuerdo de pago) y, si el IRS lo pide, el Formulario 433-F con tus datos financieros' },
          { text: 'Orientación para elegir pagar por débito directo desde tu cuenta bancaria' },
          { text: 'Explicación de qué pasa si te atrasas y cómo evitarlo' },
          { text: 'Declaraciones atrasadas: si te faltan declaraciones, las preparamos primero', href: '/taxes/declaracion-personal', description: 'Para pedir un acuerdo, por lo general debes tener tus declaraciones presentadas.' },
          { text: 'Solución de deudas con el IRS', href: '/irs/solucion-deudas', description: 'Si no sabes si un acuerdo es lo mejor para ti, te explicamos también Offer in Compromise y cobro suspendido.' },
        ],
      },
      {
        id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
        intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
        items: [
          { text: 'Las cartas y avisos del IRS sobre tu deuda' },
          { text: 'Tus declaraciones de los años que debes y de los años recientes' },
          { text: 'Identificación oficial y Social Security Number o ITIN Number' },
          { text: 'Comprobantes de ingresos y gastos mensuales: recibos de pago, renta, servicios, seguros' },
          { text: 'Estados de cuenta bancarios recientes' },
          { text: 'Número de cuenta y de ruta de tu banco, si quieres pagar por débito directo' },
        ],
      },
      {
        id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
        items: [
          { text: 'Personas que deben impuestos y no pueden pagarlos de una sola vez' },
          { text: 'Quienes recibieron un aviso de saldo y quieren evitar que pase al cobro forzoso' },
          { text: 'Quienes tienen todas sus declaraciones presentadas, o están dispuestos a presentarlas' },
          { text: 'Quienes pueden pagar una cuota mensual y mantenerse al día con sus impuestos futuros' },
          { text: 'Personas con ITIN o con Social Security' },
        ],
      },
      {
        id: 'tipos', nav: 'Corto y largo plazo', title: 'Acuerdo de corto plazo y de largo plazo',
        items: [
          { text: 'Corto plazo: te da hasta 180 días para pagar todo lo que debes, sin cuotas fijas. Sirve cuando puedes pagar el total en pocos meses' },
          { text: 'Largo plazo (Installment Agreement): pagas una cuota mensual hasta terminar de pagar la deuda. Los intereses y parte de las multas siguen corriendo mientras tanto' },
          { text: 'Débito directo: la cuota se descuenta sola de tu cuenta bancaria cada mes. Es la forma más segura de no atrasarte, y por lo general cuesta menos que pagar de otras formas' },
          { text: 'Según cuánto debas y cómo lo pidas (en línea, por teléfono o con formulario), el IRS pide más o menos información financiera y cobra un cargo de configuración distinto' },
        ],
      },
      {
        id: 'atrasas', nav: 'Si te atrasas', title: 'Qué pasa si te atrasas',
        items: [
          { text: 'Si dejas de pagar una cuota, el IRS puede mandarte un aviso de que va a cancelar el acuerdo (por ejemplo, el CP523)' },
          { text: 'Para mantener el acuerdo debes presentar tus declaraciones futuras a tiempo y pagar lo que debas de esos años' },
          { text: 'Tus reembolsos de años futuros se pueden aplicar a la deuda' },
          { text: 'Si sabes que no vas a poder pagar una cuota, avisa antes de que pase: hay opciones, y es más fácil ajustar un acuerdo que recuperar uno cancelado' },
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
          { text: 'No prometemos que el IRS apruebe tu acuerdo ni la cuota que te dé: lo decide el IRS.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Sin complicaciones",
    heading: "¿Cómo",
    headingAccent: "funciona?",
    steps: [
      { title: 'Ven con tus papeles', body: 'Te atendemos por orden de llegada, también en la tarde y los sábados. Trae tus avisos del IRS y tus declaraciones.' },
      { title: 'Revisamos tu deuda y tu presupuesto', body: 'Vemos cuánto debes y cuánto puedes pagar cada mes, para elegir un acuerdo que sí puedas cumplir.' },
      { title: 'Te ayudamos a preparar tu solicitud', body: 'Preparamos contigo los formularios y los datos para pedir el acuerdo, y te explicamos cada parte antes de que la firmes.' },
      { title: 'Presentas tu solicitud', body: 'Tú la presentas ante el IRS. Te explicamos cómo darle seguimiento y qué cuidar para no perder el acuerdo.' },
    ],
    ctaLabel: `Llámanos: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Servicios relacionados",
    heading: "También te puede",
    headingAccent: "interesar",
    cards: [
      { title: 'Solución de deudas con el IRS', body: 'Revisamos tu deuda y te explicamos todas tus opciones.', href: '/irs/solucion-deudas', image: { src: imgNegocio, alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' } },
      { title: 'Extensión de taxes', body: 'Más tiempo para declarar, no para pagar.', href: '/taxes/extension', image: { src: imgFachada, alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" } },
      { title: 'Resolución de cartas del IRS', body: 'Te explicamos qué dice tu aviso de saldo o de cobro.', href: '/irs/resolucion-cartas', image: { src: imgAyudaIrs, alt: 'Manos sosteniendo una carta, con otros sobres, unos lentes y una taza vino sobre el mesón de una cocina' } },
    ],
  },
  faq: {
    kicker: "Resolvemos tus dudas",
    image: { src: faqImg, alt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
    items: [
      { q: '¿Cuál es la diferencia entre un acuerdo de corto y de largo plazo?', a: 'El de corto plazo te da hasta 180 días para pagar todo lo que debes. El de largo plazo, o Installment Agreement, te deja pagar una cuota mensual hasta saldar la deuda. Qué conviene depende de cuánto debes y de cuánto puedes pagar por mes.' },
      { q: '¿Con el acuerdo dejo de pagar intereses?', a: 'No. Los intereses siguen corriendo hasta que pagues el total, y parte de las multas también. Un acuerdo te da orden y te protege del cobro forzoso mientras lo cumples, pero la deuda se paga completa.' },
      { q: '¿Qué pasa si me atraso en una cuota?', a: 'El IRS puede avisarte que va a cancelar el acuerdo y retomar el cobro. Si ves que no vas a poder pagar, avisa antes: ajustar un acuerdo es más fácil que recuperar uno cancelado.' },
      { q: '¿Qué es el débito directo y conviene?', a: 'Es una cuota que se descuenta sola de tu cuenta bancaria cada mes. Evita olvidos y atrasos, y por lo general es la opción con menor costo de configuración. Necesitas una cuenta con fondos suficientes cada mes.' },
      { q: '¿Me pueden representar ante el IRS para pedir el acuerdo?', a: 'No. En planes de pago no te representamos. Te ayudamos a preparar tu solicitud, y la presentas tú. Si prefieres que alguien te represente, hay que acudir a un abogado de impuestos o a un Enrolled Agent.' },
    ],
  },
};

const en: ServicePageContent = {
  title: "IRS Payment Plans | Las Vegas",
  description:
    "Can't pay everything you owe the IRS? We explain the installment agreement and help you prepare your request, in English or Spanish. Walk-ins welcome.",
  breadcrumbLabel: "IRS Payment Plans (Installment Agreement)",
  service: { name: 'IRS payment plans', serviceType: 'IRS installment agreement assistance' },
  hero: {
    eyebrow: "Payment plans",
    heading: "IRS Payment Plans",
    headingAccent: "(Installment Agreement)",
    image: { src: heroImg, alt: 'Man writing a budget in a notebook, with bills and a calculator on his home patio' },
    paragraphs: [
      "If you owe taxes and can't pay everything at once, the IRS lets you pay in parts with a payment plan, called an installment agreement. With a plan, as long as you keep to the terms, the IRS does not move to forced collection, and you know how much to pay each month.",
      'We explain how it works, which type of plan looks like your case and what conditions you must meet, in English or Spanish. We help you prepare your request: you submit it and the IRS decides.',
    ],
  },
  features: {
    eyebrow: "Why choose us",
    heading: "Why choose us for your",
    headingAccent: "payment plan",
    intro: 'A well-chosen payment plan avoids problems with the IRS. A plan you cannot keep makes them worse. We review it with you before you ask for it.',
    image: { src: featureImg, alt: "Data's & Multiservices advisor in a dark blazer, smiling in the office" },
    items: [
      { icon: 'price', title: 'Clear price before we start', body: "We tell you the cost before we start. We don't charge by the hour or keep adding fees as we go." },
      { icon: 'support', title: 'We help you prepare your request', body: 'We review your debt and income with you and prepare the forms and information to ask for the plan.' },
      { icon: 'language', title: 'We explain it in English or Spanish', body: 'Short term, long term, direct debit: we tell you what each one means before you decide.' },
      { icon: 'clock', title: 'A payment you can afford', body: 'We help you work out a realistic payment, because falling behind can cancel the plan.' },
      { icon: 'afsp', title: 'AFSP and clear limits', body: 'Preparers who completed the IRS Annual Filing Season Program (AFSP). We do not represent you in collections: you submit the request.' },
      { icon: 'idcard', title: 'With SSN or ITIN', body: 'We help you whether you have a Social Security number or an ITIN.' },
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
          { text: 'An explanation of how a payment plan works and what types there are' },
          { text: 'A review of your debt and your income and expenses, to estimate a payment you can keep' },
          { text: 'We help you prepare your request: Form 9465 (installment agreement request) and, if the IRS asks for it, Form 433-F with your financial information' },
          { text: 'Guidance on choosing to pay by direct debit from your bank account' },
          { text: 'An explanation of what happens if you fall behind and how to avoid it' },
          { text: 'Unfiled tax returns: if you are missing returns, we prepare them first', href: '/en/taxes/personal-tax-return', description: 'To ask for a payment plan, you generally need to have your tax returns filed.' },
          { text: 'IRS tax debt help', href: '/en/irs/tax-debt-resolution', description: "If you don't know whether a payment plan is best for you, we also explain Offer in Compromise and collection suspended." },
        ],
      },
      {
        id: 'documentos', nav: 'Documents to bring', title: 'Documents you need to bring',
        intro: 'If you are missing something from this list, call us before you come: there are often alternatives.',
        items: [
          { text: 'The IRS letters and notices about your debt' },
          { text: 'Your tax returns for the years you owe and for recent years' },
          { text: 'Official ID and Social Security number or ITIN' },
          { text: 'Proof of monthly income and expenses: pay stubs, rent, utilities, insurance' },
          { text: 'Recent bank statements' },
          { text: 'Your bank account and routing numbers, if you want to pay by direct debit' },
        ],
      },
      {
        id: 'requisitos', nav: "Who it's for", title: 'Who this service is for',
        items: [
          { text: "People who owe taxes and can't pay them all at once" },
          { text: 'People who received a balance due notice and want to keep it from moving to forced collection' },
          { text: 'People who have all their tax returns filed, or are willing to file them' },
          { text: 'People who can pay a monthly installment and stay current on their future taxes' },
          { text: 'People with an ITIN or a Social Security number' },
        ],
      },
      {
        id: 'tipos', nav: 'Short and long term', title: 'Short-term and long-term payment plans',
        items: [
          { text: 'Short term: gives you up to 180 days to pay everything you owe, without fixed installments. It works when you can pay the total in a few months' },
          { text: 'Long term (installment agreement): you pay a monthly installment until the debt is paid off. Interest and part of the penalties keep running in the meantime' },
          { text: 'Direct debit: the installment is taken from your bank account automatically each month. It is the safest way not to fall behind, and it generally costs less than other ways to pay' },
          { text: 'Depending on how much you owe and how you ask (online, by phone or with a form), the IRS asks for more or less financial information and charges a different setup fee' },
        ],
      },
      {
        id: 'atrasas', nav: 'If you fall behind', title: 'What happens if you fall behind',
        items: [
          { text: 'If you stop paying an installment, the IRS may send you a notice that it will cancel the plan (for example, the CP523)' },
          { text: 'To keep the plan you must file your future tax returns on time and pay what you owe for those years' },
          { text: 'Your refunds from future years can be applied to the debt' },
          { text: "If you know you won't be able to pay an installment, say so before it happens: there are options, and it is easier to adjust a plan than to recover a canceled one" },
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
          { text: 'We do not promise that the IRS will approve your plan or the payment it gives you: the IRS decides.' },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Simple process",
    heading: "How does it",
    headingAccent: "work?",
    steps: [
      { title: 'Come with your papers', body: 'Walk-ins welcome, first come, first served, including evenings and Saturdays. Bring your IRS notices and your tax returns.' },
      { title: 'We review your debt and your budget', body: 'We look at how much you owe and how much you can pay each month, to choose a plan you can keep.' },
      { title: 'We help you prepare your request', body: 'We prepare the forms and information with you to ask for the plan, and explain each part before you sign it.' },
      { title: 'You submit your request', body: 'You submit it to the IRS. We explain how to follow up and what to watch so you do not lose the plan.' },
    ],
    ctaLabel: `Call us: ${BUSINESS.phoneDisplay}`,
  },
  related: {
    eyebrow: "Related services",
    heading: "You may also",
    headingAccent: "be interested in",
    cards: [
      { title: 'IRS tax debt help', body: 'We review your debt and explain all your options.', href: '/en/irs/tax-debt-resolution', image: { src: imgNegocio, alt: 'Receipt, tablet with charts and papers on a workshop workbench' } },
      { title: 'Tax extension', body: 'More time to file, not to pay.', href: '/en/taxes/tax-extension', image: { src: imgFachada, alt: "Front of the Data's & Multiservices office in Las Vegas" } },
      { title: 'IRS letter help', body: 'We explain what your balance due or collection notice says.', href: '/en/irs/irs-letters', image: { src: imgAyudaIrs, alt: 'Hands holding a letter, with other envelopes, glasses and a wine-colored mug on a kitchen counter' } },
    ],
  },
  faq: {
    kicker: "We answer your questions",
    image: { src: faqImg, alt: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background" },
    items: [
      { q: "What's the difference between a short-term and a long-term payment plan?", a: 'A short-term plan gives you up to 180 days to pay everything you owe. A long-term plan, or installment agreement, lets you pay a monthly installment until the debt is paid off. Which one makes sense depends on how much you owe and how much you can pay per month.' },
      { q: 'Do I stop paying interest with an IRS payment plan?', a: 'No. Interest keeps running until you pay the total, and so do part of the penalties. A plan gives you order and protects you from forced collection while you keep to it, but the debt is paid in full.' },
      { q: 'What happens if I miss an installment on my IRS payment plan?', a: "The IRS may notify you that it will cancel the plan and resume collection. If you see you won't be able to pay, say so before it happens: adjusting a plan is easier than recovering a canceled one." },
      { q: 'What is direct debit and is it worth it?', a: "It is an installment taken automatically from your bank account each month. It avoids forgetting and falling behind, and it is generally the option with the lowest setup cost. You need an account with enough funds every month." },
      { q: 'Can you represent me before the IRS to ask for a payment plan?', a: "No. For payment plans we do not represent you. We help you prepare your request, and you submit it yourself. If you prefer someone to represent you, you will need to go to a tax attorney or an Enrolled Agent." },
    ],
  },
};

export const content: ServicePageI18n = { es, en };
