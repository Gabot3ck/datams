# Copy de las 6 hijas de Taxes (2026-12-02)

Borrador para revisión. Cada bloque replica las constantes de `declaracion-personal.astro`. Las claves de imagen son rutas bajo `src/assets/images/` (sin el prefijo `datamultiservices-` ni la extensión). El texto de las secciones (`sections`) reúne los eyebrow/heading/headingAccent que en el modelo van inline. Las dudas están en `docs/superpowers/plans/2026-12-02-taxes-hijas-dudas.md`.

---

## /taxes/declaracion-negocio

```ts
const title = "Impuestos de Negocio y LLC | Las Vegas";
const description =
  "Declaramos los impuestos de tu negocio o LLC en español: Sole Proprietor, LLC y S-Corp. Precio fijo según tu situación. Te atendemos por orden de llegada.";
const service = { name: 'Declaración de impuestos de negocio y LLC', serviceType: 'Business tax preparation' };

const eyebrow = 'Taxes de negocio';
const heading = 'Declaración de Impuestos de Negocio y LLC';
const headingAccent = 'en Las Vegas';
const hero = { key: 'megamenu/taxes-negocio', alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' };

const heroParagraphs = [
  'Tener tu propio negocio cambia la forma de declarar. Los ingresos del negocio, los gastos que sí puedes deducir y el impuesto de autoempleo se calculan aparte de tus taxes personales, y un error aquí puede costarte dinero o complicarte con el IRS. Por eso lo revisamos contigo, en español, antes de enviar nada.',
  'Trabajamos con dueños de negocio de todo tipo: Sole Proprietor, LLC con un solo dueño o con socios, y corporaciones que eligieron tributar como S-Corp. Si todavía no sabes cuál estructura te conviene, te explicamos las diferencias.',
];

const featuresIntro = 'Tu negocio merece más atención que un formulario llenado rápido. Lo revisamos contigo y te explicamos cada decisión.';
const features = [
  { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
  { icon: 'support', title: 'Te explicamos tu estructura', body: 'Sole Proprietor, LLC o S-Corp: te contamos cómo declara cada una y qué cambia para ti.' },
  { icon: 'afsp', title: 'Revisamos tus gastos deducibles', body: 'Buscamos los gastos de tu negocio que sí puedes deducir, para que no pagues más impuesto del necesario.' },
  { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y respondemos tus dudas sin tecnicismos, desde que llegas hasta que terminamos.' },
  { icon: 'clock', title: 'Te avisamos las fechas límite', body: 'Cada tipo de negocio tiene su propia fecha. Te decimos cuál es la tuya para que no declares tarde.' },
  { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Preparamos tu declaración tengas Social Security o ITIN Number. Si necesitas un EIN, te ayudamos a solicitarlo.' },
];

const sections = {
  features: { eyebrow: 'Por qué elegirnos', heading: 'Por qué elegirnos para los taxes de', headingAccent: 'tu negocio', image: 'office/asesora-oficina', imageAlt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
  includes: { eyebrow: 'Antes de venir', heading: 'Todo lo que incluye', headingAccent: 'este servicio' },
  steps: { eyebrow: 'Sin complicaciones', heading: '¿Cómo', headingAccent: 'funciona?' },
  cards: { eyebrow: 'Servicios relacionados', heading: 'También te puede', headingAccent: 'interesar' },
  faq: { kicker: 'Resolvemos tus dudas', image: 'faq/preguntas-frecuentes-las-vegas', imageAlt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
};

const groups = [
  {
    id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
    items: [
      { text: 'Declaración de Sole Proprietor con Schedule C (ganancias y pérdidas del negocio)' },
      { text: 'Declaración de LLC de un solo dueño y de LLC con socios, según cómo esté configurada' },
      { text: 'Declaración de S-Corp (Formulario 1120-S) y de sociedades (Formulario 1065)' },
      { text: 'Revisión de gastos deducibles del negocio: herramientas, vehículo, oficina en casa, publicidad y más, según aplique' },
      { text: 'Cálculo del impuesto de autoempleo (self-employment tax)' },
      { text: 'Formularios 1099-NEC para los contratistas que pagaste', href: '/taxes/formularios-1099', description: 'Si pagaste a contratistas, preparamos los formularios que el IRS exige.' },
      { text: 'Tu declaración personal, en la misma visita', href: '/taxes/declaracion-personal', description: 'Los ingresos de tu negocio también pasan por tu declaración personal. Las preparamos juntas.' },
    ],
  },
  {
    id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
    intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
    items: [
      { text: 'Identificación oficial y Social Security Number o ITIN Number' },
      { text: 'EIN del negocio, si tienes uno' },
      { text: 'Resumen de ingresos del año: ventas, depósitos y formularios 1099-NEC, 1099-K o 1099-MISC que hayas recibido' },
      { text: 'Lista o comprobantes de los gastos del negocio: renta, materiales, herramientas, seguros, publicidad, gasolina o millaje' },
      { text: 'Documentos de la LLC o de la corporación, y el acuerdo entre socios si hay más de un dueño' },
      { text: 'Declaración del año anterior, si la tienes' },
    ],
  },
  {
    id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
    items: [
      { text: 'Dueños de un negocio como Sole Proprietor, con o sin registro formal' },
      { text: 'Dueños de una LLC, con un solo dueño o con socios' },
      { text: 'Corporaciones que tributan como S-Corp' },
      { text: 'Personas con ITIN o con Social Security' },
      { text: 'Quienes no saben aún qué estructura les conviene: te la explicamos' },
    ],
  },
  {
    id: 'fechas', nav: 'Fechas límite', title: 'Fechas límite: marzo y abril',
    intro: 'No todos los negocios declaran en la misma fecha. En términos generales:',
    items: [
      { text: 'Sole Proprietor y LLC de un solo dueño: declaran con tu declaración personal, con fecha límite en abril' },
      { text: 'S-Corp y sociedades (LLC con socios): su fecha límite es el 15 de marzo, un mes antes que la personal' },
      { text: 'Si necesitas más tiempo, existe una extensión, pero da más plazo para declarar, no para pagar' },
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
      { text: 'No creamos ni registramos tu LLC: ese trámite es legal y se hace aparte.' },
    ],
  },
];

const steps = [
  { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada, también en la tarde y los sábados.' },
  { title: 'Trae los números de tu negocio', body: 'Ingresos, gastos y tus documentos. Si no sabes bien qué necesitas, llámanos antes y te lo confirmamos.' },
  { title: 'Preparamos y revisamos contigo', body: 'Preparamos tu declaración y la revisamos contigo, explicándote en español qué significa cada parte, antes de enviarla al IRS.' },
  { title: 'Te damos tu comprobante', body: 'Recibes la confirmación de que quedó presentada y te avisamos qué fechas debes tener en cuenta para el próximo año.' },
];

const cards = [
  { title: 'Formularios 1099-NEC', body: 'Si pagaste a contratistas, preparamos y presentamos los formularios que el IRS exige.', href: '/taxes/formularios-1099', imageKey: 'megamenu/taxes-personales', alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' },
  { title: 'Solicitar tu EIN', body: 'Te ayudamos a preparar tu solicitud de EIN para tu negocio o LLC.', href: '/itin-ein/solicitar-ein', imageKey: 'megamenu/itin-ein', alt: 'Persona llenando un formulario junto a una libreta azul, unas llaves y una mochila vino' },
  { title: 'Asesoría de impuestos para tu negocio', body: 'Orientación para organizar tu negocio y entender tus obligaciones de impuestos.', href: '/negocio/asesoria-impuestos-negocio', imageKey: 'megamenu/negocio', alt: 'Cliente pagando con tarjeta en el mostrador de una tienda pequeña' },
];

const faqs = [
  { q: '¿Qué diferencia hay entre declarar como Sole Proprietor, LLC o S-Corp?', a: 'Un Sole Proprietor y una LLC de un solo dueño reportan las ganancias del negocio en su declaración personal con el Schedule C. Una S-Corp y una LLC con socios presentan su propia declaración de negocio, además de la personal de cada dueño. Te explicamos cuál aplica a tu caso.' },
  { q: '¿Cuándo vence la declaración de mi negocio?', a: 'Para S-Corp y sociedades la fecha límite es el 15 de marzo. Para Sole Proprietor y LLC de un solo dueño es la misma de tu declaración personal, en abril. Si necesitas más tiempo, se puede pedir una extensión, que alarga el plazo para declarar pero no para pagar.' },
  { q: '¿Qué gastos de mi negocio puedo deducir?', a: 'Por lo general, los gastos comunes y necesarios para operar: materiales, herramientas, publicidad, seguros, renta, gasolina o millaje del vehículo usado en el trabajo, entre otros. Lo que aplica depende de tu caso y de que tengas los comprobantes, y lo revisamos contigo.' },
  { q: '¿Qué es el impuesto de autoempleo y tengo que pagarlo?', a: 'Es el impuesto de Seguro Social y Medicare que pagan quienes trabajan por cuenta propia. Si tu negocio tuvo ganancias, por lo general se calcula junto con tu declaración. Te explicamos cuánto es y por qué.' },
];
```

---

## /taxes/todos-los-estados

```ts
const title = "Taxes en Todos los Estados | Las Vegas";
const description =
  "Preparamos tus taxes de todos los estados donde trabajaste o viviste: part-year, nonresident y crédito por impuestos pagados. En español y en Las Vegas.";
const service = { name: 'Declaración de impuestos en todos los estados', serviceType: 'Multi-state tax preparation' };

const eyebrow = 'Taxes en varios estados';
const heading = 'Declaraciones de Impuestos';
const headingAccent = 'en Todos los Estados';
const hero = { key: 'megamenu/taxes-personales', alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' };

const heroParagraphs = [
  'Si trabajaste en un estado distinto al que vives, te mudaste durante el año o trabajaste de forma remota para una empresa de otro estado, es posible que tengas que declarar en más de un estado. Es una de las situaciones que más confunde, y también donde más fácil es pagar de más o declarar de menos.',
  'Preparamos tu declaración federal y las declaraciones estatales que correspondan, en la misma visita. Y una buena noticia para quien vive en Las Vegas: Nevada no tiene impuesto estatal sobre el ingreso, así que si solo trabajaste en Nevada no hay declaración estatal.',
];

const featuresIntro = 'Declarar en varios estados tiene reglas que cambian de uno a otro. Las revisamos contigo, en español, para que no pagues doble.';
const features = [
  { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar, según los estados que tengas que declarar.' },
  { icon: 'pin', title: 'Todos los estados en una visita', body: 'No tienes que ir a un lugar para la federal y a otro para cada estado. Las preparamos juntas.' },
  { icon: 'support', title: 'Evitamos que pagues doble', body: 'Revisamos si te corresponde un crédito por los impuestos que pagaste a otro estado.' },
  { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y respondemos tus dudas sin tecnicismos, desde que llegas hasta que terminamos.' },
  { icon: 'clock', title: 'Seguimos contigo después', body: 'Si un estado te escribe o tu reembolso se retrasa, seguimos siendo tu punto de contacto.' },
  { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Preparamos tu declaración tengas Social Security o ITIN Number, con W-2 o con 1099.' },
];

const sections = {
  features: { eyebrow: 'Por qué elegirnos', heading: 'Por qué elegirnos para tus', headingAccent: 'taxes en varios estados', image: 'office/asesor-oficina', imageAlt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" },
  includes: { eyebrow: 'Antes de venir', heading: 'Todo lo que incluye', headingAccent: 'este servicio' },
  steps: { eyebrow: 'Sin complicaciones', heading: '¿Cómo', headingAccent: 'funciona?' },
  cards: { eyebrow: 'Servicios relacionados', heading: 'También te puede', headingAccent: 'interesar' },
  faq: { kicker: 'Resolvemos tus dudas', image: 'faq/preguntas-frecuentes-las-vegas', imageAlt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
};

const groups = [
  {
    id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
    items: [
      { text: 'Declaración federal y de cada estado donde tengas que declarar' },
      { text: 'Declaración de residente de medio año (part-year resident) si te mudaste durante el año' },
      { text: 'Declaración de no residente (nonresident) si trabajaste en un estado donde no vives' },
      { text: 'Revisión de acuerdos de reciprocidad entre estados, para que no pagues donde no corresponde' },
      { text: 'Crédito por impuestos pagados a otro estado, cuando aplica' },
      { text: 'Declaración si trabajaste de forma remota para una empresa de otro estado' },
      { text: 'Tu declaración personal completa', href: '/taxes/declaracion-personal', description: 'La declaración federal y estatal para individuos y familias, con W-2, 1099 o ITIN.' },
    ],
  },
  {
    id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
    intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
    items: [
      { text: 'Identificación oficial (tuya y de tu cónyuge si declaran juntos)' },
      { text: 'Social Security Number o ITIN Number (tuyo y de cada dependiente)' },
      { text: 'Formularios W-2 de cada trabajo, o 1099 si trabajaste por contrato; en cada uno aparece en qué estado se pagó' },
      { text: 'Las fechas en que te mudaste, si cambiaste de estado durante el año' },
      { text: 'Declaraciones estatales del año anterior, si las tienes' },
      { text: 'Información de cuenta bancaria si quieres tu reembolso por depósito directo' },
    ],
  },
  {
    id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
    items: [
      { text: 'Personas que trabajaron en un estado y viven en otro' },
      { text: 'Personas que se mudaron de estado durante el año' },
      { text: 'Quienes trabajan de forma remota para una empresa de otro estado' },
      { text: 'Quienes tuvieron más de un trabajo en distintos estados' },
      { text: 'Personas con ITIN o con Social Security' },
    ],
  },
  {
    id: 'conceptos', nav: 'Part-year y nonresident', title: 'Part-year, nonresident y reciprocidad',
    intro: 'Cuatro conceptos que explican casi todos los casos de varios estados:',
    items: [
      { text: 'Residente de medio año (part-year): viviste en un estado solo una parte del año y declaras ahí lo que ganaste mientras viviste' },
      { text: 'No residente (nonresident): no vives en el estado, pero ganaste dinero ahí, y declaras solo ese ingreso' },
      { text: 'Reciprocidad: algunos estados vecinos tienen acuerdos para que no pagues impuesto en el estado donde trabajas, y solo declares donde vives' },
      { text: 'Crédito por impuestos pagados a otro estado: evita que pagues dos veces por el mismo ingreso' },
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
      { text: 'Los taxes de negocio y de LLC son un servicio aparte.' },
    ],
  },
];

const steps = [
  { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada, también en la tarde y los sábados.' },
  { title: 'Cuéntanos dónde viviste y trabajaste', body: 'Trae tus documentos y dinos en qué estados estuviste durante el año. Si no sabes qué traer, llámanos antes.' },
  { title: 'Preparamos y revisamos contigo', body: 'Preparamos la declaración federal y las estatales, y las revisamos contigo en español antes de enviarlas.' },
  { title: 'Te damos tu comprobante', body: 'Recibes la confirmación de cada declaración presentada y te explicamos cuándo esperar tu reembolso.' },
];

const cards = [
  { title: 'Taxes personales', body: 'Para individuos y familias: W-2, contratistas 1099 o con ITIN.', href: '/taxes/declaracion-personal', imageKey: 'office/fachada-las-vegas', alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" },
  { title: 'Enmiendas de impuestos', body: 'Si una declaración anterior tuvo un error, la corregimos.', href: '/taxes/enmiendas', imageKey: 'megamenu/taxes-negocio', alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' },
  { title: 'Seguimiento de tu reembolso', body: 'Si tu reembolso no ha llegado, te ayudamos a rastrearlo con el IRS.', href: '/taxes/seguimiento-reembolso', imageKey: 'megamenu/ayuda-irs', alt: 'Persona leyendo una carta con otros sobres sobre el mesón de una cocina' },
];

const faqs = [
  { q: '¿Nevada tiene impuesto estatal sobre el ingreso?', a: 'No. Si todo tu ingreso viene de trabajar en Nevada, no hay declaración estatal. Si trabajaste en otro estado, ese estado sí puede pedirte una declaración.' },
  { q: '¿Tengo que declarar en el estado donde trabajo si vivo en otro?', a: 'Por lo general sí, como no residente, aunque hay estados con acuerdos de reciprocidad que lo evitan. Revisamos tu caso para saber dónde te toca declarar y dónde no.' },
  { q: '¿Qué pasa si me mudé a otro estado durante el año?', a: 'Presentas una declaración de residente de medio año (part-year resident) en los estados donde viviste, cada una con el ingreso de la parte del año que estuviste ahí. Te ayudamos a repartirlo bien.' },
  { q: '¿Voy a pagar impuestos dos veces por el mismo ingreso?', a: 'No debería. Si pagaste impuesto a un estado por un ingreso, el estado donde vives suele darte un crédito por ese pago. Lo revisamos para que el crédito quede aplicado.' },
];
```

---

## /taxes/extension

```ts
const title = "Extensión de Taxes (Formulario 4868) | Las Vegas";
const description =
  "Te ayudamos a pedir la extensión de taxes (Formulario 4868) para tener más tiempo de declarar. Recuerda: da más tiempo para declarar, no para pagar.";
const service = { name: 'Extensión de taxes personales', serviceType: 'Tax extension filing' };

const eyebrow = 'Extensión de taxes';
const heading = 'Extensión de Taxes';
const headingAccent = 'en Las Vegas';
const hero = { key: 'megamenu/taxes-personales', alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' };

const heroParagraphs = [
  'Si no vas a llegar a tiempo con tu declaración, la extensión te da seis meses más para presentarla y evita la multa por declarar tarde si la presentas dentro del nuevo plazo. Se pide con el Formulario 4868 del IRS, y la presentamos por ti.',
  'Pero hay algo importante que casi todos confunden: la extensión te da más tiempo para declarar, no para pagar. Si debes impuestos, tienes que pagar antes de la fecha límite de abril. Por eso, además de pedir la extensión, calculamos contigo un pago aproximado.',
];

const featuresIntro = 'Una extensión bien hecha te da tiempo con claridad. Te explicamos qué cubre y qué no, antes de presentarla.';
const features = [
  { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
  { icon: 'clock', title: 'Más tiempo para declarar', body: 'Presentamos tu Formulario 4868 para que tengas hasta octubre para entregar tu declaración.' },
  { icon: 'support', title: 'Te decimos cuánto pagar ahora', body: 'Estimamos lo que debes para que el pago llegue a tiempo y evites multas e intereses innecesarios.' },
  { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y respondemos tus dudas sin tecnicismos, desde que llegas hasta que terminamos.' },
  { icon: 'afsp', title: 'Revisión humana', body: 'Una persona revisa tus datos antes de enviar la extensión. No es solo un software automático.' },
  { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Presentamos la extensión tengas Social Security o ITIN Number.' },
];

const sections = {
  features: { eyebrow: 'Por qué elegirnos', heading: 'Por qué elegirnos para tu', headingAccent: 'extensión de taxes', image: 'office/asesora-oficina', imageAlt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
  includes: { eyebrow: 'Antes de venir', heading: 'Todo lo que incluye', headingAccent: 'este servicio' },
  steps: { eyebrow: 'Sin complicaciones', heading: '¿Cómo', headingAccent: 'funciona?' },
  cards: { eyebrow: 'Servicios relacionados', heading: 'También te puede', headingAccent: 'interesar' },
  faq: { kicker: 'Resolvemos tus dudas', image: 'faq/preguntas-frecuentes-las-vegas', imageAlt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
};

const groups = [
  {
    id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
    items: [
      { text: 'Preparación y presentación del Formulario 4868 (solicitud de extensión para personas)' },
      { text: 'Estimación del impuesto que debes, para que hagas el pago antes de la fecha límite de abril' },
      { text: 'Explicación de cuándo vence la extensión y qué pasa si no declaras a tiempo' },
      { text: 'Tu declaración completa cuando tengas todos tus documentos', href: '/taxes/declaracion-personal', description: 'Cuando estés listo, preparamos tu declaración personal federal y estatal.' },
    ],
  },
  {
    id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
    intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
    items: [
      { text: 'Identificación oficial (tuya y de tu cónyuge si declaran juntos)' },
      { text: 'Social Security Number o ITIN Number (tuyo y de tu cónyuge)' },
      { text: 'Los W-2 y 1099 que ya tengas, para calcular un pago aproximado' },
      { text: 'Declaración del año anterior, si la tienes' },
      { text: 'Información de cuenta bancaria, si quieres pagar por débito directo' },
    ],
  },
  {
    id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
    items: [
      { text: 'Personas que no alcanzan a declarar antes de la fecha límite de abril' },
      { text: 'Personas a quienes les falta un documento, como un W-2, un 1099 o un estado de cuenta' },
      { text: 'Quienes tienen una situación complicada y necesitan más tiempo para revisarla' },
      { text: 'Personas con ITIN o con Social Security' },
    ],
  },
  {
    id: 'pagar', nav: 'Declarar no es pagar', title: 'La extensión no alarga el plazo para pagar',
    intro: 'La extensión te da más tiempo para declarar, no para pagar.',
    items: [
      { text: 'Si debes impuestos, el pago vence en la fecha límite de abril, aunque tengas extensión' },
      { text: 'Si pagas después, el IRS cobra intereses y una multa por pagar tarde, aunque hayas pedido la extensión' },
      { text: 'La extensión sí evita la multa por declarar tarde, que es la más alta, si presentas tu declaración dentro del nuevo plazo' },
      { text: '¿No puedes pagar todo? Revisa los acuerdos de pago con el IRS', href: '/irs/acuerdos-pago', description: 'Si no puedes pagar de una vez, te ayudamos a preparar tu solicitud de acuerdo de pago.' },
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
      { text: 'Esta página es para personas. La extensión de impuestos de negocio es otro formulario y otro servicio.' },
    ],
  },
];

const steps = [
  { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada, también en la tarde y los sábados.' },
  { title: 'Trae lo que tengas', body: 'No necesitas todos tus documentos. Con tus datos y los formularios que ya te llegaron, podemos estimar tu pago.' },
  { title: 'Presentamos tu extensión', body: 'Preparamos y enviamos el Formulario 4868, y te explicamos cuánto conviene pagar antes de la fecha límite.' },
  { title: 'Declaramos cuando estés listo', body: 'Cuando tengas todos tus documentos, preparamos tu declaración dentro del nuevo plazo.' },
];

const cards = [
  { title: 'Taxes personales', body: 'Para individuos y familias: W-2, contratistas 1099 o con ITIN.', href: '/taxes/declaracion-personal', imageKey: 'office/fachada-las-vegas', alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" },
  { title: 'Acuerdos de pago con el IRS', body: 'Si debes y no puedes pagar de una vez, te ayudamos a preparar tu solicitud.', href: '/irs/acuerdos-pago', imageKey: 'megamenu/ayuda-irs', alt: 'Persona leyendo una carta con otros sobres sobre el mesón de una cocina' },
  { title: 'Enmiendas de impuestos', body: 'Si una declaración anterior tuvo un error, la corregimos.', href: '/taxes/enmiendas', imageKey: 'megamenu/taxes-negocio', alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' },
];

const faqs = [
  { q: '¿La extensión me da más tiempo para pagar mis impuestos?', a: 'No. La extensión te da más tiempo para declarar, no para pagar. Si debes impuestos, el pago vence en la fecha límite de abril. Pagar después genera intereses y una multa por pago tardío.' },
  { q: '¿Cuánto tiempo me da la extensión?', a: 'Seis meses más para presentar tu declaración, es decir, hasta mediados de octubre. Es tiempo para declarar, no para pagar.' },
  { q: '¿Qué pasa si no puedo pagar lo que debo?', a: 'Igual conviene pedir la extensión para evitar la multa por declarar tarde (si presentas tu declaración dentro del nuevo plazo), y pagar lo que puedas. Para el resto, te ayudamos a preparar tu solicitud de acuerdo de pago con el IRS.' },
  { q: '¿También pueden pedir extensión para mi negocio?', a: 'Esta página es solo para declaraciones de personas, con el Formulario 4868. Las declaraciones de negocio tienen otro formulario y otras fechas; llámanos y te orientamos.' },
];
```

---

## /taxes/enmiendas

```ts
const title = "Enmiendas de Impuestos (1040-X) | Las Vegas";
const description =
  "Corregimos tu declaración con el Formulario 1040-X: ingresos omitidos, dependientes, deducciones o estado civil. Te decimos si conviene enmendar o no.";
const service = { name: 'Enmiendas de impuestos (Formulario 1040-X)', serviceType: 'Amended tax return preparation' };

const eyebrow = 'Enmiendas de impuestos';
const heading = 'Enmiendas de Impuestos (Formulario 1040-X)';
const headingAccent = 'en Las Vegas';
const hero = { key: 'megamenu/taxes-personales', alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' };

const heroParagraphs = [
  'Todos cometemos errores, y en taxes un error no tiene que quedarse para siempre. Si tu declaración tuvo un dato equivocado o te faltó incluir algo, se corrige con una declaración enmendada, el Formulario 1040-X. Puede ser de este año, de uno anterior, hecha con nosotros o con otra persona.',
  'Antes de enmendar, revisamos contigo si de verdad conviene. A veces el IRS corrige solo un error de cuentas, y a veces enmendar sale más caro que dejar las cosas como están. Te lo decimos con claridad.',
];

const featuresIntro = 'Una enmienda mal hecha puede crear más problemas. La revisamos contigo, en español, antes de enviarla.';
const features = [
  { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
  { icon: 'support', title: 'Te decimos si conviene enmendar', body: 'Revisamos tu declaración anterior y te explicamos con honestidad si vale la pena corregirla.' },
  { icon: 'afsp', title: 'Revisión humana de cada enmienda', body: 'Una persona la revisa antes de enviarla. No es solo un software automático.' },
  { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y respondemos tus dudas sin tecnicismos, desde que llegas hasta que terminamos.' },
  { icon: 'clock', title: 'Te explicamos los tiempos', body: 'El IRS puede tardar unas 16 semanas en procesar una enmienda. Te decimos qué esperar y cómo darle seguimiento.' },
  { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Preparamos tu enmienda tengas Social Security o ITIN Number.' },
];

const sections = {
  features: { eyebrow: 'Por qué elegirnos', heading: 'Por qué elegirnos para tu', headingAccent: 'enmienda de impuestos', image: 'office/asesor-oficina', imageAlt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" },
  includes: { eyebrow: 'Antes de venir', heading: 'Todo lo que incluye', headingAccent: 'este servicio' },
  steps: { eyebrow: 'Sin complicaciones', heading: '¿Cómo', headingAccent: 'funciona?' },
  cards: { eyebrow: 'Servicios relacionados', heading: 'También te puede', headingAccent: 'interesar' },
  faq: { kicker: 'Resolvemos tus dudas', image: 'faq/preguntas-frecuentes-las-vegas', imageAlt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
};

const groups = [
  {
    id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
    items: [
      { text: 'Revisión de tu declaración anterior para encontrar el error o lo que faltó' },
      { text: 'Preparación del Formulario 1040-X, para corregir tu declaración federal' },
      { text: 'Enmiendas estatales cuando el cambio afecta también tu declaración del estado' },
      { text: 'Correcciones de ingresos que no se incluyeron, dependientes, estado civil, deducciones o créditos' },
      { text: 'Enmiendas de declaraciones hechas por otra persona o por ti mismo' },
      { text: 'Explicación de los tiempos del IRS y cómo darle seguimiento', href: '/taxes/seguimiento-reembolso', description: 'Si tu reembolso o tu enmienda se retrasa, te ayudamos a rastrearlo.' },
    ],
  },
  {
    id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
    intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
    items: [
      { text: 'Identificación oficial y Social Security Number o ITIN Number' },
      { text: 'Copia de la declaración que quieres corregir, la original tal como se presentó' },
      { text: 'Los documentos nuevos o corregidos: un W-2 o 1099 que no se incluyó, comprobantes de gastos, actas de dependientes' },
      { text: 'Cualquier carta o aviso que hayas recibido del IRS sobre esa declaración' },
      { text: 'Información de cuenta bancaria si quieres recibir un reembolso por depósito directo' },
    ],
  },
  {
    id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
    items: [
      { text: 'Personas que descubrieron un error en una declaración ya presentada' },
      { text: 'Quienes olvidaron incluir un ingreso, un dependiente o una deducción' },
      { text: 'Quienes recibieron un documento corregido después de declarar' },
      { text: 'Quienes declararon con otra persona y quieren una segunda revisión' },
      { text: 'Personas con ITIN o con Social Security' },
    ],
  },
  {
    id: 'cuando', nav: 'Cuándo enmendar', title: 'Cuándo enmendar y cuándo no',
    intro: 'No toda diferencia requiere una enmienda. Revisamos tu caso contigo.',
    items: [
      { text: 'Sí conviene enmendar si omitiste un ingreso, un dependiente o un crédito, o si cambió tu estado civil o tu elegibilidad' },
      { text: 'Normalmente no hace falta si solo hubo un error de cuentas: el IRS lo corrige solo y te avisa por carta' },
      { text: 'Tampoco hace falta enmendar si olvidaste adjuntar un formulario: el IRS por lo general te lo pide por carta' },
      { text: 'Plazo para reclamar un reembolso: 3 años desde que presentaste tu declaración, o 2 años desde que pagaste el impuesto, el que sea más largo' },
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
      { text: 'No prometemos que el IRS apruebe la enmienda ni cuánto tardará: el resultado y el tiempo los decide el IRS.' },
    ],
  },
];

const steps = [
  { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada, también en la tarde y los sábados.' },
  { title: 'Trae la declaración que quieres corregir', body: 'Trae la copia de la declaración y los documentos nuevos. Si no la tienes, llámanos antes y vemos cómo conseguirla.' },
  { title: 'Preparamos y revisamos contigo', body: 'Preparamos el Formulario 1040-X y lo revisamos contigo, explicándote en español qué cambia y por qué.' },
  { title: 'La enviamos y te decimos qué esperar', body: 'Presentamos tu enmienda y te explicamos los tiempos del IRS, que pueden ser de unas 16 semanas, y cómo consultar su estado.' },
];

const cards = [
  { title: 'Taxes personales', body: 'Para individuos y familias: W-2, contratistas 1099 o con ITIN.', href: '/taxes/declaracion-personal', imageKey: 'office/fachada-las-vegas', alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" },
  { title: 'Seguimiento de tu reembolso', body: 'Si tu reembolso no ha llegado, te ayudamos a rastrearlo con el IRS.', href: '/taxes/seguimiento-reembolso', imageKey: 'megamenu/taxes-negocio', alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' },
  { title: 'Resolver una carta del IRS', body: 'Te explicamos qué dice tu carta y qué hacer.', href: '/irs/resolucion-cartas', imageKey: 'megamenu/ayuda-irs', alt: 'Persona leyendo una carta con otros sobres sobre el mesón de una cocina' },
];

const faqs = [
  { q: '¿Cuánto tiempo tengo para enmendar mi declaración y pedir un reembolso?', a: 'Para reclamar un reembolso tienes 3 años desde que presentaste tu declaración original, o 2 años desde que pagaste el impuesto, lo que sea más largo. Pasado ese plazo, el IRS ya no devuelve el dinero.' },
  { q: '¿Cuánto tarda el IRS en procesar una enmienda?', a: 'Por lo general, hasta unas 16 semanas, y a veces más. Es mucho más lento que una declaración normal, así que conviene tener paciencia y no enviar una segunda enmienda por lo mismo.' },
  { q: '¿Tengo que enmendar si cometí un error de cuentas?', a: 'Normalmente no. El IRS corrige los errores de cuentas por su cuenta y te avisa por carta. Enmendar se hace cuando cambian datos de fondo, como ingresos, dependientes, estado civil, deducciones o créditos.' },
  { q: '¿Pueden enmendar una declaración que hizo otra persona?', a: 'Sí. La revisamos y, si encontramos un error o algo que faltó, preparamos la enmienda correspondiente. No importa quién hizo la declaración original.' },
];
```

---

## /taxes/seguimiento-reembolso

```ts
const title = "Seguimiento de Reembolso de Taxes | Las Vegas";
const description =
  "¿Tu reembolso de taxes no ha llegado? Te ayudamos a rastrearlo con el IRS: pendiente, atrasado o cheque perdido. Atención en español en Las Vegas.";
const service = { name: 'Seguimiento de reembolso de taxes', serviceType: 'Tax refund tracking assistance' };

const eyebrow = 'Seguimiento de reembolso';
const heading = 'Seguimiento de tu Reembolso de Taxes';
const headingAccent = 'que No Ha Llegado';
const hero = { key: 'megamenu/ayuda-irs', alt: 'Persona leyendo una carta con otros sobres sobre el mesón de una cocina' };

const heroParagraphs = [
  'Esperar un reembolso que no llega genera mucha ansiedad, y la mayoría de las veces hay una razón concreta: el IRS lo está revisando, está retenido por una ley o ya se envió y se perdió en el camino. Te ayudamos a averiguar en qué punto está y qué hacer, sin darte vueltas.',
  'Atendemos los tres casos más comunes: reembolso pendiente, atrasado y no cobrado. Revisamos tu estatus con las herramientas del IRS y, si hace falta, te ayudamos a preparar la solicitud correspondiente.',
];

const featuresIntro = 'No necesitas adivinar por qué tarda tu reembolso. Revisamos tu caso contigo y te explicamos qué sigue.';
const features = [
  { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
  { icon: 'support', title: 'Te explicamos el estatus', body: 'Revisamos qué dice el IRS sobre tu reembolso y te lo traducimos a palabras claras.' },
  { icon: 'clock', title: 'Te decimos cuánto esperar', body: 'Distinguimos entre una espera normal y un retraso real, para que sepas cuándo preocuparte.' },
  { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y respondemos tus dudas sin tecnicismos, desde que llegas hasta que terminamos.' },
  { icon: 'afsp', title: 'Revisión humana de tu caso', body: 'Una persona revisa tus documentos y la situación de tu reembolso. No es solo una consulta en línea.' },
  { icon: 'idcard', title: 'Con SSN o ITIN', body: 'Te ayudamos tengas Social Security o ITIN Number.' },
];

const sections = {
  features: { eyebrow: 'Por qué elegirnos', heading: 'Por qué elegirnos para el seguimiento de tu', headingAccent: 'reembolso', image: 'office/asesora-oficina', imageAlt: "Asesora de Data's & Multiservices sonriendo en su escritorio de la oficina" },
  includes: { eyebrow: 'Antes de venir', heading: 'Todo lo que incluye', headingAccent: 'este servicio' },
  steps: { eyebrow: 'Sin complicaciones', heading: '¿Cómo', headingAccent: 'funciona?' },
  cards: { eyebrow: 'Servicios relacionados', heading: 'También te puede', headingAccent: 'interesar' },
  faq: { kicker: 'Resolvemos tus dudas', image: 'faq/preguntas-frecuentes-las-vegas', imageAlt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
};

const groups = [
  {
    id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
    items: [
      { text: 'Consulta de tu reembolso en la herramienta "Where\'s My Refund" del IRS' },
      { text: 'Explicación del estatus y de las causas de retención más comunes' },
      { text: 'Reembolso pendiente: te decimos si el tiempo que llevas esperando es normal' },
      { text: 'Reembolso atrasado: identificamos por qué se retrasó y qué hacer' },
      { text: 'Reembolso no cobrado: te ayudamos a preparar el Formulario 3911 si tu cheque se perdió, llegó dañado o nunca llegó' },
      { text: 'Reembolsos no reclamados de años sin declarar', href: '/taxes/declaracion-personal', description: 'Si no declaraste en años anteriores, quizá el IRS te debe dinero. Hay un plazo de 3 años para reclamarlo.' },
      { text: 'Verificación de identidad del IRS', href: '/irs/verificacion-identidad', description: 'Si el IRS retuvo tu reembolso para verificar tu identidad, te guiamos paso a paso.' },
    ],
  },
  {
    id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
    intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
    items: [
      { text: 'Identificación oficial y Social Security Number o ITIN Number' },
      { text: 'Copia de la declaración que presentaste, o los datos de la declaración' },
      { text: 'La fecha en que presentaste tu declaración y si fue en línea o en papel' },
      { text: 'El monto exacto de reembolso que aparece en tu declaración' },
      { text: 'Cualquier carta o aviso que hayas recibido del IRS' },
      { text: 'Información de cuenta bancaria, o el cheque si ya recibiste uno que no pudiste cobrar' },
    ],
  },
  {
    id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
    items: [
      { text: 'Personas que ya presentaron su declaración y esperan un reembolso' },
      { text: 'Quienes recibieron una carta del IRS sobre su reembolso' },
      { text: 'Quienes perdieron el cheque de su reembolso o les llegó dañado' },
      { text: 'Quienes tienen años sin declarar y creen que el IRS les debe dinero' },
      { text: 'Personas con ITIN o con Social Security' },
    ],
  },
  {
    id: 'pendiente', nav: 'Pendiente', title: 'Reembolso pendiente',
    intro: 'Todavía no pasó el tiempo normal. Qué esperar:',
    items: [
      { text: 'En declaraciones presentadas en línea, el IRS suele emitir el reembolso en menos de 21 días' },
      { text: 'En declaraciones en papel, el proceso es más lento: calcula unas 6 semanas o más' },
      { text: 'Puedes revisar el estatus en la herramienta "Where\'s My Refund" del IRS con tu número de Social Security o ITIN, tu estado civil y el monto exacto del reembolso' },
      { text: 'Si te dice que están revisando tu declaración, no la vuelvas a enviar: duplicarla puede retrasar todo' },
    ],
  },
  {
    id: 'atrasado', nav: 'Atrasado', title: 'Reembolso atrasado',
    intro: 'Pasó más tiempo del normal. Las causas más comunes:',
    items: [
      { text: 'Revisión del IRS: el IRS pide confirmar un dato o revisa tu declaración antes de pagar' },
      { text: 'La PATH Act: si reclamaste el Earned Income Credit o el Additional Child Tax Credit, el IRS no puede emitir tu reembolso antes de mediados de febrero' },
      { text: 'Compensación (offset): el IRS puede usar tu reembolso para pagar otra deuda, como impuestos atrasados, manutención infantil o deudas estatales' },
      { text: 'Verificación de identidad: el IRS retiene el reembolso hasta confirmar que eres tú', href: '/irs/verificacion-identidad', description: 'Te guiamos paso a paso, pero la verificación la haces tú.' },
      { text: 'Datos que no coinciden: un nombre, un número o un monto distinto al de los registros del IRS' },
    ],
  },
  {
    id: 'no-cobrado', nav: 'No cobrado', title: 'Reembolso no cobrado',
    intro: 'El IRS dice que lo envió, pero no lo recibiste o no lo pudiste cobrar.',
    items: [
      { text: 'Cheque perdido, robado o dañado: se pide con el Formulario 3911, la solicitud de rastreo de reembolso' },
      { text: 'Depósito directo que no llegó: confirmamos que la cuenta y el número de ruta estén bien escritos en tu declaración' },
      { text: 'Te ayudamos a preparar el Formulario 3911 con los datos correctos' },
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
      { text: 'No podemos acelerar el pago de tu reembolso: el tiempo lo decide el IRS.' },
    ],
  },
];

const steps = [
  { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada, también en la tarde y los sábados.' },
  { title: 'Cuéntanos qué pasó', body: 'Trae los datos de tu declaración y cualquier carta del IRS. Si no tienes todo, llámanos antes y te decimos qué llevar.' },
  { title: 'Revisamos el estatus contigo', body: 'Consultamos el estado de tu reembolso y te explicamos en español qué significa y qué falta.' },
  { title: 'Te decimos el siguiente paso', body: 'Esperar, responder una carta, preparar el Formulario 3911 o declarar un año pendiente: tú decides con toda la información.' },
];

const cards = [
  { title: 'Taxes personales', body: 'Para individuos y familias: W-2, contratistas 1099 o con ITIN.', href: '/taxes/declaracion-personal', imageKey: 'megamenu/taxes-personales', alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' },
  { title: 'Enmiendas de impuestos', body: 'Si una declaración anterior tuvo un error, la corregimos.', href: '/taxes/enmiendas', imageKey: 'megamenu/taxes-negocio', alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' },
  { title: 'Verificación de identidad del IRS', body: 'Si el IRS te pidió confirmar tu identidad, te guiamos paso a paso.', href: '/irs/verificacion-identidad', imageKey: 'office/fachada-las-vegas', alt: "Fachada de la oficina de Data's & Multiservices en Las Vegas" },
];

const faqs = [
  { q: '¿Cuánto tarda normalmente un reembolso de taxes?', a: 'Si presentaste en línea, el IRS suele emitirlo en menos de 21 días. Si fue en papel, calcula unas 6 semanas o más. Son tiempos generales, no una promesa, y el IRS puede tardar más en algunos casos.' },
  { q: '¿Por qué mi reembolso sigue retenido?', a: 'Las causas más comunes son una revisión del IRS, la PATH Act (que retiene los reembolsos con Earned Income Credit o Additional Child Tax Credit hasta mediados de febrero), una compensación por otra deuda o una verificación de identidad.' },
  { q: '¿Qué hago si mi cheque de reembolso se perdió o llegó dañado?', a: 'Se solicita un rastreo con el Formulario 3911. Te ayudamos a prepararlo con los datos correctos para que el IRS pueda investigar y, si corresponde, emitir un cheque nuevo.' },
  { q: '¿Qué pasa si no declaré en años anteriores y el IRS me debe dinero?', a: 'Para cobrar ese reembolso hay que presentar la declaración de ese año, y solo tienes 3 años para hacerlo. Pasado ese plazo, el dinero ya no se puede reclamar. Podemos preparar esas declaraciones atrasadas.' },
];
```

---

## /taxes/formularios-1099

```ts
const title = "Formularios 1099-NEC para Contratistas | Las Vegas";
const description =
  "Preparamos y presentamos tus formularios 1099-NEC y te explicamos el 1099-MISC y el 1099-K. En español, con precio fijo según tu situación. Ven sin cita.";
const service = { name: 'Formularios 1099-NEC para contratistas', serviceType: 'Form 1099 preparation' };

const eyebrow = 'Formularios 1099';
const heading = 'Formularios 1099-NEC para Contratistas';
const headingAccent = 'en Las Vegas';
const hero = { key: 'megamenu/taxes-negocio', alt: 'Recibo, tableta con gráficas y papeles sobre el banco de trabajo de un taller' };

const heroParagraphs = [
  'Si contratas a personas o empresas para trabajar para ti, el IRS te pide enviarles un formulario 1099-NEC, y entregarlo a tiempo. Si trabajas por contrato, tú recibes esos formularios y tienes que declarar ese ingreso. En los dos casos, saber cuál es cuál evita multas y dolores de cabeza.',
  'Te explicamos las diferencias entre el 1099-NEC, el 1099-MISC y el 1099-K, y preparamos y presentamos los formularios que te corresponden, en español.',
];

const featuresIntro = 'Los formularios 1099 tienen fechas y reglas estrictas. Los preparamos contigo para que lleguen bien y a tiempo.';
const features = [
  { icon: 'price', title: 'Precio fijo según tu situación', body: 'Te decimos cuánto cuesta antes de empezar. No cobramos por hora ni vamos sumando según avance.' },
  { icon: 'clock', title: 'Te avisamos las fechas límite', body: 'El 1099-NEC vence el 31 de enero. Te decimos cuándo y a quién enviarlo para que no pagues multas.' },
  { icon: 'support', title: 'Te explicamos cada formulario', body: '1099-NEC, 1099-MISC o 1099-K: te decimos cuál usar según el tipo de pago.' },
  { icon: 'language', title: 'Atención en español', body: 'Hablamos tu idioma y respondemos tus dudas sin tecnicismos, desde que llegas hasta que terminamos.' },
  { icon: 'afsp', title: 'Revisión humana', body: 'Una persona revisa los datos de cada formulario antes de presentarlo. No es solo un software automático.' },
  { icon: 'idcard', title: 'Con SSN, ITIN o EIN', body: 'Trabajamos con contratistas que tienen Social Security, ITIN o EIN. Si necesitas un EIN, te ayudamos.' },
];

const sections = {
  features: { eyebrow: 'Por qué elegirnos', heading: 'Por qué elegirnos para tus', headingAccent: 'formularios 1099', image: 'office/asesor-oficina', imageAlt: "Asesor de Data's & Multiservices con saco oscuro, sonriendo en la oficina" },
  includes: { eyebrow: 'Antes de venir', heading: 'Todo lo que incluye', headingAccent: 'este servicio' },
  steps: { eyebrow: 'Sin complicaciones', heading: '¿Cómo', headingAccent: 'funciona?' },
  cards: { eyebrow: 'Servicios relacionados', heading: 'También te puede', headingAccent: 'interesar' },
  faq: { kicker: 'Resolvemos tus dudas', image: 'faq/preguntas-frecuentes-las-vegas', imageAlt: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino" },
};

const groups = [
  {
    id: 'incluye', nav: 'Qué incluye', title: 'Qué incluye este servicio',
    items: [
      { text: 'Preparación y presentación de formularios 1099-NEC para los contratistas que pagaste' },
      { text: 'Orientación sobre cuándo corresponde el 1099-MISC y cuándo recibes un 1099-K' },
      { text: 'Entrega de la copia del formulario a cada contratista y presentación al IRS' },
      { text: 'Declaración del ingreso de contratista para quienes reciben 1099' },
      { text: 'Orientación sobre pagos estimados trimestrales y deducciones de contratista' },
      { text: 'Tu declaración de negocio', href: '/taxes/declaracion-negocio', description: 'Si tienes un negocio o LLC, declaramos tus impuestos de negocio por separado.' },
      { text: 'Tu declaración personal', href: '/taxes/declaracion-personal', description: 'Si eres contratista, tus ingresos 1099 también pasan por tu declaración personal.' },
    ],
  },
  {
    id: 'documentos', nav: 'Documentos que traer', title: 'Documentos que necesitas traer',
    intro: 'Si te falta algo de esta lista, llámanos antes de venir: muchas veces hay alternativas.',
    items: [
      { text: 'Nombre, dirección y número de identificación de cada contratista (Social Security, ITIN o EIN), por lo general el Formulario W-9' },
      { text: 'Total pagado a cada contratista durante el año' },
      { text: 'Tu propio EIN o Social Security Number, y los datos de tu negocio' },
      { text: 'Si recibiste 1099: los formularios 1099-NEC, 1099-MISC o 1099-K que te llegaron' },
      { text: 'Comprobantes de gastos del negocio, si quieres revisar deducciones' },
    ],
  },
  {
    id: 'requisitos', nav: 'Requisitos', title: 'Quién puede usar este servicio',
    items: [
      { text: 'Dueños de un negocio o LLC que pagaron a contratistas independientes' },
      { text: 'Contratistas que reciben formularios 1099 y quieren declararlos bien' },
      { text: 'Quienes no saben si les corresponde emitir un 1099' },
      { text: 'Personas con ITIN, Social Security o EIN' },
    ],
  },
  {
    id: 'tipos', nav: 'NEC, MISC y K', title: '1099-NEC, 1099-MISC y 1099-K',
    intro: 'Tres formularios parecidos que se usan en situaciones distintas:',
    items: [
      { text: '1099-NEC: pagos a contratistas independientes por su trabajo. Vence el 31 de enero' },
      { text: '1099-MISC: otros pagos, como rentas o premios. Aplican reglas y fechas propias' },
      { text: '1099-K: lo emiten las plataformas de pago y las apps por las ventas o cobros que procesaron' },
      { text: 'Quién debe emitirlos: por lo general, un negocio que pagó a un contratista por servicios, que no sea su empleado, por encima de un monto mínimo que fija el IRS' },
    ],
  },
  {
    id: 'trimestrales', nav: 'Pagos trimestrales', title: 'Si trabajas por contrato: pagos trimestrales',
    intro: 'Quien trabaja por cuenta propia no tiene retención de impuestos, así que paga durante el año.',
    items: [
      { text: 'Pagos estimados trimestrales en abril, junio, septiembre y enero' },
      { text: 'Impuesto de autoempleo (Seguro Social y Medicare) sobre tus ganancias' },
      { text: 'Deducciones de contratista: herramientas, vehículo, celular, seguros y más, según aplique' },
      { text: 'Multa por no pagar durante el año: te ayudamos a calcular para evitarla' },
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
      { text: 'No decidimos por ti si una persona es contratista o empleado: esa clasificación depende de cada caso y de las reglas del IRS.' },
    ],
  },
];

const steps = [
  { title: 'Ven a la oficina', body: 'Te atendemos por orden de llegada, también en la tarde y los sábados.' },
  { title: 'Trae los datos de tus contratistas', body: 'Nombres, números de identificación y lo que pagaste a cada uno. Si no tienes el Formulario W-9, te decimos cómo conseguirlo.' },
  { title: 'Preparamos y revisamos contigo', body: 'Preparamos los formularios y los revisamos contigo, en español, antes de presentarlos.' },
  { title: 'Los presentamos a tiempo', body: 'Enviamos los formularios al IRS y te entregamos las copias para cada contratista, antes de la fecha límite.' },
];

const cards = [
  { title: 'Taxes de negocio', body: 'Declaración para tu negocio o LLC, con atención aparte de tus impuestos personales.', href: '/taxes/declaracion-negocio', imageKey: 'megamenu/negocio', alt: 'Cliente pagando con tarjeta en el mostrador de una tienda pequeña' },
  { title: 'Taxes personales', body: 'Para individuos y familias: W-2, contratistas 1099 o con ITIN.', href: '/taxes/declaracion-personal', imageKey: 'megamenu/taxes-personales', alt: 'Formularios de impuestos, calculadora y carpeta vino sobre un escritorio de madera' },
  { title: 'Solicitar tu EIN', body: 'Te ayudamos a preparar tu solicitud de EIN para tu negocio o LLC.', href: '/itin-ein/solicitar-ein', imageKey: 'megamenu/itin-ein', alt: 'Persona llenando un formulario junto a una libreta azul, unas llaves y una mochila vino' },
];

const faqs = [
  { q: '¿Cuál es la diferencia entre el 1099-NEC, el 1099-MISC y el 1099-K?', a: 'El 1099-NEC se usa para pagos a contratistas por su trabajo. El 1099-MISC es para otros tipos de pago, como rentas. El 1099-K lo emiten las plataformas de pago por las ventas o cobros que procesaron. Te ayudamos a saber cuál te toca.' },
  { q: '¿Cuándo vence el formulario 1099-NEC?', a: 'El 31 de enero del año siguiente al que pagaste. Tienes que enviar la copia al contratista y presentarla al IRS. Si esa fecha cae en fin de semana o feriado, se pasa al siguiente día hábil.' },
  { q: '¿Qué pasa si no envío un 1099 a mi contratista?', a: 'El IRS puede cobrar una multa por cada formulario que no se presente o que se presente tarde, y aumenta cuanto más se tarda. Si te pasó, llámanos y revisamos qué se puede hacer.' },
  { q: 'Soy contratista y no tengo retención. ¿Debo pagar impuestos durante el año?', a: 'Por lo general sí. Quien trabaja por cuenta propia hace pagos estimados trimestrales, y paga además el impuesto de autoempleo. Te explicamos cuánto y cuándo, según tus ingresos.' },
];
```
