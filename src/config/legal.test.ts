import { describe, expect, it } from 'vitest';
import { PRIVACY, LEGAL_NOTICE as LEGAL } from './legal';

// Pregunta 32 (2026-12-15): el cliente pidió guiarse por las páginas de otro sitio;
// se sumaron 4 puntos (DECISIONES §1.11). No hubo revisión de un abogado.
const text = (p: unknown) => JSON.stringify(p);

describe('textos legales: agregados de la pregunta 32', () => {
  it('privacidad: se puede navegar sin dar datos (ES y EN)', () => {
    expect(text(PRIVACY.es)).toContain('Puedes navegar por el sitio sin darnos tus datos personales');
    expect(text(PRIVACY.en)).toContain('You can browse the site without giving us your personal data');
  });
  it('aviso legal: disponibilidad, uso del contenido y enlaces (ES y EN)', () => {
    for (const k of ['esté siempre disponible', 'publicarlos en otro sitio, venderlos, redistribuirlos', 'Si encuentras un enlace roto']) expect(text(LEGAL.es)).toContain(k);
    for (const k of ['will always be available', 'republish them on another site, sell them, redistribute them', 'If you find a broken link']) expect(text(LEGAL.en)).toContain(k);
  });
});
