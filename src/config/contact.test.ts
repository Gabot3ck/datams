import { describe, expect, it } from 'vitest';
import {
  CONTACT_SUBJECTS,
  PHONE_COUNTRIES,
  MESSAGE_MIN,
  MESSAGE_MAX,
  digitsOnly,
  formatPhone,
  isValidEmail,
  isValidName,
  isValidPhone,
  toE164,
  validateContact,
} from './contact';

const valid = {
  name: 'María José Pérez',
  email: 'maria@example.com',
  country: 'US',
  phone: '(702) 555-1234',
  subject: 'taxes-personal',
  message: 'Quiero declarar mis taxes de este año.',
  policy: 'on',
};

describe('asuntos', () => {
  it('tiene ids únicos y etiqueta ES/EN en cada uno', () => {
    const ids = CONTACT_SUBJECTS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const s of CONTACT_SUBJECTS) {
      expect(s.label.es.length).toBeGreaterThan(0);
      expect(s.label.en.length).toBeGreaterThan(0);
    }
  });

  it('no ofrece consulta legal ni usa términos prohibidos (NRS 240.085 / AFSP)', () => {
    const text = CONTACT_SUBJECTS.map((s) => `${s.label.es} ${s.label.en}`).join(' ');
    expect(text).not.toMatch(/legal|abogad|attorney|notari|licenciad|certific/i);
    expect(text).toContain('Notary Public');
  });

  it('dice "Servicios DMV" / "DMV Services" (NRS 482.160)', () => {
    const dmv = CONTACT_SUBJECTS.find((s) => s.id === 'dmv');
    expect(dmv?.label.es).toBe('Servicios DMV');
    expect(dmv?.label.en).toBe('DMV Services');
  });
});

describe('teléfono', () => {
  it('ofrece +1 (EE.UU.) por defecto y +52 (México)', () => {
    expect(PHONE_COUNTRIES.map((c) => c.dial)).toEqual(['+1', '+52']);
    expect(PHONE_COUNTRIES[0].code).toBe('US');
  });

  it('digitsOnly deja solo dígitos', () => {
    expect(digitsOnly('(702) 555-1234')).toBe('7025551234');
  });

  it('valida números de EE.UU. (10 dígitos, área y central no empiezan en 0/1)', () => {
    expect(isValidPhone('US', '(702) 555-1234')).toBe(true);
    expect(isValidPhone('US', '702555123')).toBe(false); // 9 dígitos
    expect(isValidPhone('US', '102 555 1234')).toBe(false); // área empieza en 1
    expect(isValidPhone('US', '702 155 1234')).toBe(false); // central empieza en 1
  });

  it('valida números de México (10 dígitos)', () => {
    expect(isValidPhone('MX', '55 1234 5678')).toBe(true);
    expect(isValidPhone('MX', '5512345678')).toBe(true);
    expect(isValidPhone('MX', '551234567')).toBe(false);
    expect(isValidPhone('MX', '0512345678')).toBe(false);
  });

  it('rechaza un país desconocido', () => {
    expect(isValidPhone('CL', '912345678')).toBe(false);
  });

  it('formatea mientras se escribe, según el país', () => {
    expect(formatPhone('US', '7025551234')).toBe('(702) 555-1234');
    expect(formatPhone('US', '70255')).toBe('(702) 55');
    expect(formatPhone('MX', '5512345678')).toBe('55 1234 5678');
    expect(formatPhone('US', '702555123499')).toBe('(702) 555-1234'); // corta en 10
  });

  it('arma el número en formato E.164', () => {
    expect(toE164('US', '(702) 555-1234')).toBe('+17025551234');
    expect(toE164('MX', '55 1234 5678')).toBe('+525512345678');
  });
});

describe('nombre y email', () => {
  it('acepta nombres hispanos con tildes, ñ, guion y apóstrofo', () => {
    expect(isValidName('María José Pérez')).toBe(true);
    expect(isValidName('Ana Núñez-Ortiz')).toBe(true);
    expect(isValidName("John O'Connor")).toBe(true);
  });

  it('pide nombre y apellido, sin números', () => {
    expect(isValidName('María')).toBe(false);
    expect(isValidName('María 123')).toBe(false);
    expect(isValidName('   ')).toBe(false);
  });

  it('valida el formato de email', () => {
    expect(isValidEmail('maria@example.com')).toBe(true);
    expect(isValidEmail('maria@example')).toBe(false);
    expect(isValidEmail('maria example.com')).toBe(false);
  });
});

describe('validateContact', () => {
  it('acepta un envío completo y válido', () => {
    expect(validateContact(valid, 'es')).toEqual({ ok: true, errors: {} });
  });

  it('marca cada campo inválido con su mensaje en el idioma pedido', () => {
    const r = validateContact(
      { name: 'Ana', email: 'x', country: 'US', phone: '123', subject: 'nada', message: 'hola', policy: '' },
      'es',
    );
    expect(r.ok).toBe(false);
    expect(Object.keys(r.errors).sort()).toEqual(['email', 'message', 'name', 'phone', 'subject']);
    expect(r.errors.message).toContain(String(MESSAGE_MIN));
    const en = validateContact({ ...valid, email: '' }, 'en');
    expect(en.errors.email).toMatch(/email/i);
  });

  it('la casilla de privacidad es opcional: sin marcar igual es válido', () => {
    expect(validateContact({ ...valid, policy: '' }, 'es')).toEqual({ ok: true, errors: {} });
  });

  it('limita el largo del mensaje', () => {
    const r = validateContact({ ...valid, message: 'a'.repeat(MESSAGE_MAX + 1) }, 'es');
    expect(r.errors.message).toBeDefined();
  });
});
