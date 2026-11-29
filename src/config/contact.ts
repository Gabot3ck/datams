// Formulario de contacto: asuntos, países del teléfono y validaciones.
// Lo usan el formulario (navegador) y la función de Cloudflare (functions/api/contact.ts),
// así la regla es la misma en los dos lados. Sin dependencias de Astro ni del DOM.

export type Lang = 'es' | 'en';

/** Asuntos del selector. Sin "consulta legal": no somos abogados (NRS 240A). */
export const CONTACT_SUBJECTS = [
  { id: 'taxes-personal', label: { es: 'Taxes personales', en: 'Personal taxes' } },
  { id: 'taxes-business', label: { es: 'Taxes de negocio', en: 'Business taxes' } },
  { id: 'irs', label: { es: 'Carta o trámite del IRS', en: 'IRS letter or paperwork' } },
  { id: 'itin-ein', label: { es: 'ITIN / EIN', en: 'ITIN / EIN' } },
  { id: 'notary-public', label: { es: 'Notary Public', en: 'Notary Public' } },
  { id: 'immigration', label: { es: 'Formularios de inmigración', en: 'Immigration forms' } },
  // NRS 482.160: "DMV" siempre seguido de "servicios" (DECISIONES-NEGOCIO.md §1.8).
  { id: 'dmv', label: { es: 'Servicios DMV', en: 'DMV Services' } },
  { id: 'business', label: { es: 'Trámites de negocio (LLC, licencias)', en: 'Business paperwork (LLC, licenses)' } },
  { id: 'other', label: { es: 'Otra consulta', en: 'Other question' } },
] as const;

export type SubjectId = (typeof CONTACT_SUBJECTS)[number]['id'];

/** Países del teléfono: +1 por defecto (oficina en Las Vegas) y +52 para números de México.
 *  Etiqueta en texto, no emoji de bandera: Windows no dibuja banderas (muestra "US"). */
export const PHONE_COUNTRIES = [
  { code: 'US', dial: '+1', label: { es: 'EE.UU.', en: 'US' }, placeholder: '(702) 555-1234', pattern: /^[2-9]\d{2}[2-9]\d{6}$/ },
  { code: 'MX', dial: '+52', label: { es: 'México', en: 'Mexico' }, placeholder: '55 1234 5678', pattern: /^[2-9]\d{9}$/ },
] as const;

export type CountryCode = (typeof PHONE_COUNTRIES)[number]['code'];

export const NAME_MAX = 80;
export const EMAIL_MAX = 254;
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 2000;

const country = (code: string) => PHONE_COUNTRIES.find((c) => c.code === code);

export const digitsOnly = (value: string) => value.replace(/\D/g, '');

/** Formato visible mientras se escribe: US (702) 555-1234 · MX 55 1234 5678. Máx. 10 dígitos. */
export function formatPhone(code: string, value: string): string {
  const d = digitsOnly(value).slice(0, 10);
  if (code === 'MX') {
    return [d.slice(0, 2), d.slice(2, 6), d.slice(6)].filter(Boolean).join(' ');
  }
  if (d.length <= 3) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export function isValidPhone(code: string, value: string): boolean {
  const c = country(code);
  return !!c && c.pattern.test(digitsOnly(value));
}

export function toE164(code: string, value: string): string {
  return `${country(code)?.dial ?? ''}${digitsOnly(value)}`;
}

// Letras (con tildes y ñ), apóstrofo, guion y punto; al menos nombre y apellido.
const NAME_RE = /^\p{L}[\p{L}'’.-]*(?:\s+\p{L}[\p{L}'’.-]*)+$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isValidName = (v: string) => {
  const t = v.trim();
  return t.length <= NAME_MAX && NAME_RE.test(t);
};

export const isValidEmail = (v: string) => {
  const t = v.trim();
  return t.length <= EMAIL_MAX && EMAIL_RE.test(t);
};

export const isValidSubject = (v: string) => CONTACT_SUBJECTS.some((s) => s.id === v);

/** Campos obligatorios. La casilla de privacidad es opcional (pedido del cliente) y no se valida. */
export type ContactField = 'name' | 'email' | 'phone' | 'subject' | 'message';

export const ERRORS: Record<Lang, Record<string, string>> = {
  es: {
    nameEmpty: 'Escribe tu nombre y apellido.',
    name: 'Escribe tu nombre y apellido, solo con letras.',
    emailEmpty: 'Escribe tu correo electrónico.',
    email: 'Revisa tu correo: debe verse como nombre@correo.com.',
    phoneEmpty: 'Escribe tu número de teléfono.',
    phone: 'Revisa el número: deben ser 10 dígitos.',
    subject: 'Elige el motivo de tu consulta.',
    messageEmpty: 'Escribe tu mensaje.',
    message: `El mensaje debe tener entre ${MESSAGE_MIN} y ${MESSAGE_MAX} caracteres.`,
  },
  en: {
    nameEmpty: 'Enter your first and last name.',
    name: 'Enter your first and last name, using letters only.',
    emailEmpty: 'Enter your email address.',
    email: 'Check your email: it should look like name@email.com.',
    phoneEmpty: 'Enter your phone number.',
    phone: 'Check the number: it must have 10 digits.',
    subject: 'Choose the reason for your message.',
    messageEmpty: 'Enter your message.',
    message: `Your message must be between ${MESSAGE_MIN} and ${MESSAGE_MAX} characters.`,
  },
};

export interface ContactInput {
  name?: string;
  email?: string;
  country?: string;
  phone?: string;
  subject?: string;
  message?: string;
  policy?: string;
}

/** Un validador por campo: devuelve el mensaje de error o '' si está bien. */
export function fieldError(field: ContactField, data: ContactInput, lang: Lang): string {
  const e = ERRORS[lang];
  const v = (data[field] ?? '').trim();
  switch (field) {
    case 'name':
      return !v ? e.nameEmpty : isValidName(v) ? '' : e.name;
    case 'email':
      return !v ? e.emailEmpty : isValidEmail(v) ? '' : e.email;
    case 'phone':
      return !v ? e.phoneEmpty : isValidPhone(data.country ?? '', v) ? '' : e.phone;
    case 'subject':
      return isValidSubject(v) ? '' : e.subject;
    case 'message':
      return !v ? e.messageEmpty : v.length < MESSAGE_MIN || v.length > MESSAGE_MAX ? e.message : '';
  }
}

export const CONTACT_FIELDS: ContactField[] = ['name', 'email', 'phone', 'subject', 'message'];

export function validateContact(data: ContactInput, lang: Lang) {
  const errors: Partial<Record<ContactField, string>> = {};
  for (const f of CONTACT_FIELDS) {
    const msg = fieldError(f, data, lang);
    if (msg) errors[f] = msg;
  }
  return { ok: Object.keys(errors).length === 0, errors };
}

export const subjectLabel = (id: string, lang: Lang) =>
  CONTACT_SUBJECTS.find((s) => s.id === id)?.label[lang] ?? id;
