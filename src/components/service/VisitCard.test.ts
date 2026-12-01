import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import VisitCard from './VisitCard.astro';
import { BUSINESS, buildHoursTable } from '@config/site';

const render = async (props: Record<string, unknown>) =>
  (await AstroContainer.create()).renderToString(VisitCard, { props });

describe('VisitCard', () => {
  it('título, horario de cada temporada y dirección', async () => {
    const html = await render({});
    expect(html).toContain('Ven sin cita');
    for (const s of buildHoursTable('es').seasons) expect(html).toContain(s.label);
    expect(html).toContain(BUSINESS.address.street);
  });
  it('CTA de llamada y Cómo llegar', async () => {
    const html = await render({});
    expect(html).toContain(`href="tel:${BUSINESS.phone}"`);
    expect(html).toContain('Cómo llegar');
    expect(html).toContain(BUSINESS.directionsUrl.replace(/&/g, '&#38;'));
  });
  it('en inglés', async () => {
    const html = await render({ lang: 'en' });
    expect(html).toContain('Walk in');
    expect(html).toContain('Get directions');
  });
  it('es un aside etiquetado por su h2', async () => {
    expect(await render({})).toMatch(/<aside[^>]*aria-labelledby="visit-heading"/);
  });

  it('id opcional se aplica al h2 y a aria-labelledby', async () => {
    const html = await render({ id: 'otro' });
    expect(html).toMatch(/<h2[^>]*id="otro"/);
    expect(html).toContain('aria-labelledby="otro"');
  });
});
