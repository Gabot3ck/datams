import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import ProcessSteps from './ProcessSteps.astro';

const render = async (props: Record<string, unknown>) =>
  (await AstroContainer.create()).renderToString(ProcessSteps, { props });

describe('ProcessSteps', () => {
  const steps = [
    { title: 'Agenda tu cita', body: 'Por WhatsApp o teléfono.' },
    { title: 'Trae tus documentos', body: 'Lista abajo.' },
  ];
  it('deja un espacio entre el título y el acento', async () => {
    const html = await render({ heading: '¿Cómo', headingAccent: 'funciona?', steps, layout: 'row' });
    const h2 = html.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)![1];
    expect(h2.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()).toBe('¿Cómo funciona?');
  });
  it('usa una lista ordenada', async () => {
    const html = await render({ heading: 'Cómo funciona', steps });
    expect(html).toMatch(/<ol/);
  });
  it('renderiza título y cuerpo de cada paso', async () => {
    const html = await render({ heading: 'Cómo funciona', steps });
    expect(html).toContain('Agenda tu cita');
    expect(html).toContain('Por WhatsApp o teléfono.');
    expect(html).toContain('Trae tus documentos');
  });
  it('renderiza el heading como <h2>', async () => {
    const html = await render({ heading: 'Cómo funciona el proceso', steps });
    expect(html).toMatch(/<h2[^>]*>[^<]*Cómo funciona el proceso/);
  });

  describe('layout row', () => {
    const four = [1, 2, 3, 4].map((n) => ({ title: `Paso ${n}`, body: `Cuerpo ${n}` }));
    const three = four.slice(0, 3);
    it('4 pasos: lg:grid-cols-4 y número de cada paso', async () => {
      const html = await render({ heading: '¿Cómo', layout: 'row', steps: four });
      expect(html).toMatch(/<ol[^>]*lg:grid-cols-4/);
      for (const n of [1, 2, 3, 4]) expect(html).toMatch(new RegExp(String.raw`>\s*${n}\s*</span>`));
    });
    it('3 pasos: md:grid-cols-3', async () => {
      const html = await render({ heading: '¿Cómo', layout: 'row', steps: three });
      expect(html).toMatch(/<ol[^>]*md:grid-cols-3/);
      expect(html).not.toContain('lg:grid-cols-4');
    });
    it('eyebrow y acento del heading', async () => {
      const html = await render({ heading: '¿Cómo', headingAccent: 'funciona?', eyebrow: 'Sin complicaciones', layout: 'row', steps: three });
      expect(html).toContain('Sin complicaciones');
      expect(html).toMatch(/<em[^>]*>funciona\?<\/em>/);
    });
    it('cta tel: renderiza botón con ícono de teléfono', async () => {
      const html = await render({ heading: 'x', layout: 'row', steps: three, cta: { label: 'Llámanos: (702) 640-0088', href: 'tel:+17026400088' } });
      expect(html).toMatch(/<a[^>]*class="btn btn-primary"[^>]*href="tel:\+17026400088"|<a[^>]*href="tel:\+17026400088"[^>]*class="btn btn-primary"/);
      expect(html).toContain('Llámanos: (702) 640-0088');
      expect(html).toContain('<svg');
    });
    it('cta no tel: sin ícono', async () => {
      const html = await render({ heading: 'x', layout: 'row', steps: three, cta: { label: 'Ir', href: '/contacto' } });
      expect(html).not.toContain('<svg');
    });
  });
  it('sin layout no usa grid-cols', async () => {
    const html = await render({ heading: 'x', steps });
    expect(html).not.toContain('grid-cols');
  });

  it('id opcional se aplica al h2 y a aria-labelledby en ambos layouts', async () => {
    for (const layout of ['list', 'row']) {
      const html = await render({ heading: 'x', steps, layout, id: 'otro' });
      expect(html).toMatch(/<h2[^>]*id="otro"/);
      expect(html).toContain('aria-labelledby="otro"');
    }
  });
});
