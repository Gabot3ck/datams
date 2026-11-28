import { describe, expect, it } from 'vitest';
import { TEAM, TEAM_GROUP_PHOTO } from './team';

describe('TEAM', () => {
  it('tiene 5 asesores en el orden confirmado, con id único', () => {
    expect(TEAM.map((m) => m.id)).toEqual(['david-takamura', 'karol-bello', 'asesor-3', 'asesor-4', 'asesor-5']);
  });

  it('nombres confirmados iguales en ES/EN; el resto provisorio numerado por posición', () => {
    expect(TEAM[0].name).toEqual({ es: 'David Takamura', en: 'David Takamura' });
    expect(TEAM[1].name).toEqual({ es: 'Karol Bello', en: 'Karol Bello' });
    expect(TEAM[2].name).toEqual({ es: 'Asesor 3', en: 'Advisor 3' });
    expect(TEAM[4].name).toEqual({ es: 'Asesor 5', en: 'Advisor 5' });
  });

  it('todos con cargo "Tax Preparer" y sin términos prohibidos', () => {
    for (const m of TEAM) {
      expect(m.role).toBe('Tax Preparer');
      expect(`${m.name.es} ${m.name.en} ${m.role}`).not.toMatch(/certific|realtor|notari/i);
    }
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
