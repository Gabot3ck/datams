import { describe, expect, it } from 'vitest';
import { TEAM, TEAM_GROUP_PHOTO } from './team';

describe('TEAM', () => {
  it('tiene 5 asesores en el orden confirmado, con id único', () => {
    expect(TEAM.map((m) => m.id)).toEqual([
      'david-takamura',
      'karol-bello',
      'toshiro-takamura',
      'anarella-montero',
      'sara-luna',
    ]);
  });

  it('nombres reales (pregunta 28), iguales en ES y EN', () => {
    for (const m of TEAM) expect(m.name.en).toBe(m.name.es);
    expect(TEAM.map((m) => m.name.es)).toEqual([
      'David Takamura',
      'Karol Bello',
      'Toshiro Takamura',
      'Anarella Montero',
      'Sara Luna',
    ]);
  });

  it('cargos confirmados por el cliente (2026-12-14) y comisiones de Notary Public (pregunta 128)', () => {
    expect(TEAM.map((m) => m.role)).toEqual(['Manager · Notary Public', 'Realtor · Notary Public', 'Tax Preparer', 'Tax Preparer', 'Notary Public']);
  });

  it('sin términos prohibidos: "certificado" (AFSP) ni "notario" (NRS 240.085)', () => {
    for (const m of TEAM) expect(`${m.name.es} ${m.name.en} ${m.role}`).not.toMatch(/certific|notari/i);
  });

  it('cada asesor tiene foto 3:4', () => {
    for (const m of TEAM) expect(m.photo.height / m.photo.width).toBeCloseTo(4 / 3, 2);
  });
});

describe('datos de la empresa', () => {
  it('foto grupal no mayor a 1024px de ancho', () => {
    expect(TEAM_GROUP_PHOTO.width).toBeLessThanOrEqual(1024);
  });
});
