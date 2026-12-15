// Textos legales del sitio (ES/EN): Política de Privacidad y Aviso Legal.
// Redacción original, guiada por la estructura de theprofessionalmultiservices.com/privacy-policy
// y los términos y aviso legal de guzmantaxaccounting.com (sin copiar texto).
// Obligatorios: NRS 603A.340/345 (privacidad), NRS 240A.150 (no somos abogados),
// NRS 482.160 (no afiliación al DMV), regla AFSP del IRS. Ver DECISIONES-NEGOCIO.md §1.8 y §1.11.
// Deben revisarlo el cliente o un abogado antes de publicar. **texto** = negrita.
import { BUSINESS, SITE_NAME } from './site';

export type Block = string | { list: string[] };
export interface LegalDoc {
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: { heading: string; body: Block[] }[];
}

// Día en que el formulario empezó a enviar en producción (decisión 2026-12-02).
export const EFFECTIVE_DATE = { es: '1 de diciembre de 2026', en: 'December 1, 2026' };
// Plazo elegido por el negocio (2026-12-02). Ni la ley federal ni NRS 603A fijan un plazo
// máximo o mínimo para mensajes de contacto: basta con declararlo y cumplirlo.
export const RETENTION = { es: 'durante 3 meses', en: '3 months' };

const { street, city, region, postalCode } = BUSINESS.address;
const ADDRESS = `${street}, ${city}, ${region} ${postalCode}`;
const PHONE = BUSINESS.phoneDisplay;
const EMAIL = BUSINESS.email;

// Textos exactos de la ley (los mismos del footer y de Servicios).
export const NOT_ATTORNEYS = {
  es: 'No somos abogados en el estado de Nevada. No estamos autorizados para brindar asesoramiento legal ni representación legal, y no podemos aceptar honorarios por brindar asesoramiento legal o representación legal.',
  en: 'We are not attorneys licensed to practice law in the State of Nevada. We are not authorized to give legal advice or provide legal representation, and we may not accept fees for legal advice or legal representation.',
};
export const NOT_DMV = {
  es: 'Este servicio de preparación de documentos es un negocio independiente, no afiliado al Departamento de Vehículos Motorizados de Nevada (DMV).',
  en: 'This document preparation service is a third-party business not affiliated with the Nevada Department of Motor Vehicles.',
};

export const PRIVACY: Record<'es' | 'en', LegalDoc> = {
  es: {
    title: "Política de Privacidad | Data's & Multiservices Las Vegas",
    description: 'Qué datos recibimos en este sitio, para qué los usamos, con quién se comparten y cómo puedes revisarlos o corregirlos. No vendemos tus datos.',
    h1: 'Política de Privacidad',
    intro: `En ${SITE_NAME} respetamos tu privacidad. Esta política explica qué información recibimos cuando usas este sitio web, para qué la usamos y qué opciones tienes. Es corta porque recogemos muy pocos datos.`,
    sections: [
      { heading: '1. Quiénes somos', body: [`${SITE_NAME} opera este sitio. Estamos en ${ADDRESS}. Tel. ${PHONE}. Email: ${EMAIL}.`] },
      {
        heading: '2. Qué datos recibimos',
        body: [
          'Puedes navegar por el sitio sin darnos tus datos personales. Solo recibimos datos cuando tú los envías por el formulario de contacto:',
          { list: ['Nombre y apellido.', 'Correo electrónico.', 'Teléfono (+1 o +52).', 'Asunto y mensaje.', 'Si marcas la casilla opcional "Leí y acepto la Política de Privacidad", también recibimos esa marca. Puedes enviar el formulario sin marcarla.'] },
          'Además, los servicios técnicos que usamos pueden recibir datos de tu conexión, como tu dirección IP y datos del navegador. Lo explicamos en la sección 4.',
        ],
      },
      { heading: '3. Para qué los usamos', body: ['Usamos tus datos solo para responder tu mensaje. No los usamos para marketing. No los vendemos. No creamos perfiles tuyos.'] },
      {
        heading: '4. Con quién se comparten',
        body: [
          'Usamos proveedores que procesan datos por nosotros. Solo reciben lo necesario para su función:',
          {
            list: [
              '**Cloudflare.** Aloja el sitio en Cloudflare Pages y procesa el formulario. También usa Turnstile, un sistema antispam que revisa datos técnicos de tu visita, como la IP.',
              '**Resend.** Envía a nuestro correo el mensaje que escribes en el formulario.',
              '**Google.** Mostramos un mapa de Google Maps en la página de contacto y cargamos fuentes de Google Fonts. Google puede usar cookies o tecnologías similares según su propia política.',
            ],
          },
          'También hay enlaces a nuestras páginas de Instagram y Facebook. Si los abres, esas plataformas aplican sus propias políticas.',
          'Podemos divulgar información si la ley lo exige, por ejemplo ante una orden judicial. También podemos hacerlo para proteger derechos o seguridad, o para investigar un fraude.',
        ],
      },
      {
        heading: '5. Cookies y seguimiento',
        body: [
          'Este sitio no usa cookies propias, ni analítica, ni publicidad. No hay cuentas de usuario.',
          'Los servicios de terceros de la sección 4 (como Google) pueden usar cookies o seguir tu actividad a lo largo del tiempo y entre distintos sitios web. No controlamos esas prácticas. Puedes limitar las cookies desde la configuración de tu navegador. Nuestro sitio no responde a las señales "No rastrear" (Do Not Track) del navegador, pero tampoco hace seguimiento propio.',
        ],
      },
      { heading: '6. No vendemos tus datos', body: ['No vendemos tu información personal a nadie, y no la compartimos a cambio de dinero. Si quieres pedir expresamente que no la vendamos, escríbenos o llámanos a los datos de la sección 1. Atenderemos tu solicitud dentro del plazo que marca la ley de Nevada.'] },
      { heading: '7. Cuánto tiempo guardamos tus mensajes', body: [`El formulario no guarda tus datos en una base de datos. Tu mensaje llega al correo del negocio. Lo conservamos ${RETENTION.es} y luego lo eliminamos, salvo que la ley nos exija guardarlo.`] },
      { heading: '8. Seguridad', body: ['Usamos medidas razonables para proteger tu información: conexión cifrada y servicios reconocidos. Ningún sistema en internet es 100 % seguro, así que no podemos garantizarlo. No incluyas en el formulario datos sensibles, como tu número de Seguro Social, números de cuenta o contraseñas. Si necesitamos esos datos, te los pediremos en persona.'] },
      { heading: '9. Revisar o corregir tus datos', body: ['Puedes pedirnos que revisemos, corrijamos o eliminemos los datos que nos enviaste por el formulario. Escríbenos o llámanos con tu nombre y el correo que usaste. Podemos pedirte datos para confirmar que eres tú.'] },
      { heading: '10. Datos que entregas en persona', body: ['Los documentos y la información que nos das en la oficina para tus trámites no se rigen por esta política del sitio. Se rigen por el servicio que contrates con nosotros.'] },
      {
        heading: '11. Menores, cambios y contacto',
        body: [
          'Este sitio no está dirigido a menores de 13 años y no recogemos sus datos a propósito. Si crees que un menor nos escribió, avísanos y lo eliminaremos.',
          'Si cambiamos esta política, publicaremos la versión nueva en esta página con su fecha.',
          `¿Dudas? Escríbenos a ${EMAIL} o llama al ${PHONE}.`,
        ],
      },
    ],
  },
  en: {
    title: "Privacy Policy | Data's & Multiservices Las Vegas",
    description: 'What data we receive on this site, why we use it, who it is shared with, and how you can review or correct it. We do not sell your data.',
    h1: 'Privacy Policy',
    intro: `At ${SITE_NAME} we respect your privacy. This policy explains what information we receive when you use this website, why we use it, and what choices you have. It is short because we collect very little data.`,
    sections: [
      { heading: '1. Who we are', body: [`${SITE_NAME} operates this website. We are at ${ADDRESS}. Phone: ${PHONE}. Email: ${EMAIL}.`] },
      {
        heading: '2. What data we receive',
        body: [
          'You can browse the site without giving us your personal data. We only receive data when you send it through the contact form:',
          { list: ['First and last name.', 'Email address.', 'Phone number (+1 or +52).', 'Subject and message.', 'If you check the optional box "I have read and accept the Privacy Policy," we also receive that checkmark. You can send the form without checking it.'] },
          'The technical services we use may also receive data about your connection, such as your IP address and browser details. See section 4.',
        ],
      },
      { heading: '3. Why we use it', body: ['We use your data only to reply to your message. We do not use it for marketing. We do not sell it. We do not build profiles about you.'] },
      {
        heading: '4. Who it is shared with',
        body: [
          'We use providers that process data for us. They only receive what they need to do their job:',
          {
            list: [
              '**Cloudflare.** Hosts the site on Cloudflare Pages and processes the form. It also runs Turnstile, an anti-spam check that looks at technical data from your visit, such as your IP.',
              '**Resend.** Delivers the message you type in the form to our email.',
              '**Google.** We show a Google Maps map on the contact page and load Google Fonts. Google may use cookies or similar technologies under its own policy.',
            ],
          },
          'We also link to our Instagram and Facebook pages. If you open them, those platforms apply their own policies.',
          'We may disclose information if the law requires it, for example under a court order. We may also do so to protect rights or safety, or to investigate fraud.',
        ],
      },
      {
        heading: '5. Cookies and tracking',
        body: [
          'This site has no first-party cookies, no analytics, and no advertising. There are no user accounts.',
          'The third-party services in section 4 (such as Google) may use cookies or track your activity over time and across different websites. We do not control those practices. You can limit cookies in your browser settings. Our site does not respond to browser "Do Not Track" signals, but it does not track you itself.',
        ],
      },
      { heading: '6. We do not sell your data', body: ['We do not sell your personal information to anyone, and we do not share it in exchange for money. To make an express request that we not sell it, email or call us using the details in section 1. We will respond within the time set by Nevada law.'] },
      { heading: '7. How long we keep your messages', body: [`The form does not save your data in a database. Your message arrives in the business email. We keep it for ${RETENTION.en} and then delete it, unless the law requires us to keep it.`] },
      { heading: '8. Security', body: ['We use reasonable measures to protect your information, such as encrypted connections and reputable services. No internet system is 100% secure, so we cannot guarantee it. Do not put sensitive data in the form, such as your Social Security number, account numbers, or passwords. If we need them, we will ask for them in person.'] },
      { heading: '9. Reviewing or correcting your data', body: ['You can ask us to review, correct, or delete the data you sent through the form. Email or call us with your name and the email address you used. We may ask for details to confirm it is you.'] },
      { heading: '10. Data you give us in person', body: ['Documents and information you give us at the office for your paperwork are not governed by this website policy. They are governed by the service you hire from us.'] },
      {
        heading: '11. Children, changes, and contact',
        body: [
          'This site is not directed to children under 13, and we do not knowingly collect their data. If you think a child wrote to us, let us know and we will delete it.',
          'If we change this policy, we will post the new version on this page with its date.',
          `Questions? Email ${EMAIL} or call ${PHONE}.`,
        ],
      },
    ],
  },
};

export const LEGAL_NOTICE: Record<'es' | 'en', LegalDoc> = {
  es: {
    title: "Aviso Legal y Términos de Uso | Data's & Multiservices",
    description: 'Quiénes somos, qué hacemos y qué no. Credenciales, Notary Public, Servicios DMV, inmigración, IRS y condiciones de uso de este sitio.',
    h1: 'Aviso Legal y Términos de Uso',
    intro: 'Este aviso explica quién opera este sitio, qué servicios ofrecemos y cuáles son sus límites. Al usar el sitio aceptas estas condiciones. Si no estás de acuerdo, te pedimos que no lo uses.',
    sections: [
      { heading: '1. Titular del sitio', body: [`${SITE_NAME}, ${ADDRESS}. Tel. ${PHONE}. Email: ${EMAIL}. Atendemos sin cita, por orden de llegada.`] },
      { heading: '2. No somos abogados', body: [NOT_ATTORNEYS.es] },
      { heading: '3. No estamos afiliados al gobierno', body: [`${NOT_DMV.es} Tampoco estamos afiliados al IRS, a USCIS ni a ninguna otra agencia del gobierno. Los nombres, marcas o sellos que se muestran en el sitio sirven para identificar el trámite y pertenecen a sus titulares.`] },
      // Regla AFSP (DECISIONES-NEGOCIO.md §1.7). No afirmar ni negar EA hasta ver la tarjeta.
      { heading: '4. Taxes e IRS', body: ['Nuestros preparadores completaron el Annual Filing Season Program del IRS. No te representamos ante el IRS: ni en auditorías, ni en cobranza, acuerdos de pago, ofertas de compromiso (OIC) o apelaciones. En esos casos te ayudamos a entender el proceso y a preparar tus documentos, y la gestión ante el IRS la haces tú. Si necesitas representación, te sugerimos consultar a un profesional autorizado.'] },
      { heading: '5. Notary Public', body: ['El Notary Public de nuestra oficina actúa como Notary Public del estado de Nevada. Solo puede verificar identidad y firmas. No da asesoría legal, no te dice qué documento necesitas y no revisa si el contenido es correcto.'] },
      { heading: '6. Inmigración', body: ['Solo te ayudamos a llenar formularios con la información que tú nos das. No elegimos el formulario por ti, no damos asesoría migratoria y no somos representantes acreditados ante USCIS. Tú eres responsable de que los datos sean verdaderos y completos.'] },
      { heading: '7. Información general, sin garantías', body: ['El contenido del sitio es informativo. Puede cambiar sin aviso y no sustituye la asesoría de un profesional. No garantizamos resultados, como reembolsos, aprobaciones o plazos. Cada caso es distinto y la decisión final la toman las autoridades. Tampoco garantizamos que el sitio esté siempre disponible ni que toda la información esté al día.'] },
      { heading: '8. Propiedad intelectual', body: [`Los textos, el diseño, las imágenes y el logo de este sitio son de ${SITE_NAME} o se usan con autorización. No puedes copiarlos, publicarlos en otro sitio, venderlos, redistribuirlos ni usarlos con fines comerciales sin nuestro permiso por escrito.`] },
      { heading: '9. Enlaces a terceros', body: ['El sitio puede enlazar a páginas de otras empresas, como Google, Instagram o Facebook. No las controlamos ni somos responsables de su contenido ni de su privacidad. Si encuentras un enlace roto o que te parezca ofensivo, avísanos.'] },
      { heading: '10. Limitación de responsabilidad', body: ['Usas el sitio bajo tu propio riesgo. En la medida que permita la ley, no somos responsables por daños que resulten de usar el sitio o de confiar en su contenido, ni por fallas técnicas o interrupciones. Esto no limita derechos que la ley no te permita renunciar.'] },
      { heading: '11. Ley aplicable y cambios', body: ['Estas condiciones se rigen por las leyes del estado de Nevada. Podemos actualizar este aviso. La versión vigente es la que aparece en esta página.'] },
      { heading: '12. Contacto', body: [`Escríbenos a ${EMAIL}, llama al ${PHONE} o visítanos en ${ADDRESS}. Para saber cómo tratamos tus datos, lee nuestra Política de Privacidad.`] },
    ],
  },
  en: {
    title: "Legal Notice and Terms of Use | Data's & Multiservices",
    description: 'Who we are, what we do and what we do not. Credentials, Notary Public, DMV Services, immigration, IRS and terms of use for this website.',
    h1: 'Legal Notice and Terms of Use',
    intro: 'This notice explains who operates this site, what services we offer, and where our limits are. By using the site you accept these terms. If you do not agree, please do not use it.',
    sections: [
      { heading: '1. Site owner', body: [`${SITE_NAME}, ${ADDRESS}. Phone: ${PHONE}. Email: ${EMAIL}. We serve walk-ins on a first-come, first-served basis.`] },
      { heading: '2. We are not attorneys', body: [NOT_ATTORNEYS.en] },
      { heading: '3. Not affiliated with any government agency', body: [`${NOT_DMV.en} We are also not affiliated with the IRS, USCIS, or any other government agency. Names, marks, or seals shown on the site identify the procedure and belong to their owners.`] },
      { heading: '4. Taxes and the IRS', body: ['Our preparers have completed the IRS Annual Filing Season Program. We do not represent you before the IRS: not in audits, collections, payment agreements, offers in compromise (OIC), or appeals. In those cases we can help you understand the process and prepare your documents, and you handle the IRS yourself. If you need representation, we suggest you consult an authorized professional.'] },
      { heading: '5. Notary Public', body: ['The Notary Public at our office acts as a Nevada Notary Public. A Notary Public in Nevada can only verify identity and signatures. They do not give legal advice, do not tell you which document you need, and do not check whether the content is correct.'] },
      { heading: '6. Immigration', body: ['We only help you fill out forms with the information you give us. We do not choose the form for you, we do not give immigration advice, and we are not accredited representatives before USCIS. You are responsible for making sure your information is true and complete.'] },
      { heading: '7. General information, no guarantees', body: ['The content of this site is informational. It may change without notice and does not replace professional advice. We do not guarantee results, such as refunds, approvals, or timelines. Every case is different, and the final decision belongs to the authorities. We also do not guarantee that the site will always be available or that all information is up to date.'] },
      { heading: '8. Intellectual property', body: [`The text, design, images, and logo on this site belong to ${SITE_NAME} or are used with permission. You may not copy them, republish them on another site, sell them, redistribute them, or use them commercially without our written permission.`] },
      { heading: '9. Third-party links', body: ['The site may link to other companies\' pages, such as Google, Instagram, or Facebook. We do not control them and are not responsible for their content or privacy practices. If you find a broken link or one you find offensive, let us know.'] },
      { heading: '10. Limitation of liability', body: ['You use the site at your own risk. To the extent the law allows, we are not liable for damages from using the site or relying on its content, or for technical failures or interruptions. This does not limit rights that the law does not let you waive.'] },
      { heading: '11. Governing law and changes', body: ['These terms are governed by the laws of the State of Nevada. We may update this notice. The current version is the one on this page.'] },
      { heading: '12. Contact', body: [`Email ${EMAIL}, call ${PHONE}, or visit us at ${ADDRESS}. To learn how we handle your data, read our Privacy Policy.`] },
    ],
  },
};
