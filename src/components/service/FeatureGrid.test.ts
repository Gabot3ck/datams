import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import FeatureGrid from './FeatureGrid.astro';
import img from '../../assets/images/office/datamultiservices-asesora-oficina.webp';

const items = [
  { icon: 'afsp', title: 'Título uno', body: 'Cuerpo uno' },
  { icon: 'clock', title: 'Título dos', body: 'Cuerpo dos' },
  { icon: 'support', title: 'Título tres', body: 'Cuerpo tres' },
];
const render = async (props: Record<string, unknown> = {}) =>
  (await AstroContainer.create()).renderToString(FeatureGrid, {
    props: { heading: 'Por qué nos eligen', image: { src: img, alt: 'Foto equipo' }, items, ...props },
  });

describe('FeatureGrid', () => {
  it('h2 con id y acento en <em>', async () => {
    const html = await render({ headingAccent: 'nos eligen' });
    expect(html).toMatch(/<h2[^>]*id="features-heading"/);
    expect(html).toMatch(/<em[^>]*>nos eligen<\/em>/);
  });
  it('un h3 por ítem con título y body', async () => {
    const html = await render();
    expect(html.match(/<h3/g)).toHaveLength(3);
    for (const t of ['Título uno', 'Cuerpo dos', 'Título tres']) expect(html).toContain(t);
  });
  it('un svg aria-hidden por ítem', async () => {
    const html = await render();
    expect(html.match(/<svg[^>]*aria-hidden="true"/g)).toHaveLength(3);
  });
  it('imagen lazy con alt', async () => {
    const html = await render();
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('alt="Foto equipo"');
  });
  it('intro se omite si no viene', async () => {
    expect(await render({ intro: 'Texto intro' })).toContain('Texto intro');
    expect(await render()).not.toContain('mb-fluid-lg" data-reveal');
  });

  it('id opcional se aplica al h2 y a aria-labelledby', async () => {
    const html = await render({ id: 'otro' });
    expect(html).toMatch(/<h2[^>]*id="otro"/);
    expect(html).toContain('aria-labelledby="otro"');
  });
});
