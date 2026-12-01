import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import PhotoCards from './PhotoCards.astro';
import img from '../../assets/images/megamenu/datamultiservices-taxes-negocio.webp';

const items = [
  { title: 'Título uno', body: 'Cuerpo uno', href: '/taxes/uno', image: { src: img, alt: 'Alt uno' } },
  { title: 'Título dos', body: 'Cuerpo dos', href: '/taxes/dos', image: { src: img, alt: 'Alt dos' } },
  { title: 'Título tres', body: 'Cuerpo tres', href: '/taxes/tres', image: { src: img, alt: 'Alt tres' } },
];
const render = async (props: Record<string, unknown> = {}) =>
  (await AstroContainer.create()).renderToString(PhotoCards, {
    props: { heading: 'Todo en un lugar', items, ...props },
  });

describe('PhotoCards', () => {
  it('h2 con id y acento en <em>', async () => {
    const html = await render({ headingAccent: 'un lugar' });
    expect(html).toMatch(/<h2[^>]*id="cards-heading"/);
    expect(html).toMatch(/<em[^>]*>un lugar<\/em>/);
  });
  it('un enlace por ítem con su href, h3 y body', async () => {
    const html = await render();
    for (const h of ['/taxes/uno', '/taxes/dos', '/taxes/tres']) expect(html).toContain(`href="${h}"`);
    expect(html.match(/<h3/g)).toHaveLength(3);
    for (const t of ['Título uno', 'Cuerpo dos', 'Título tres']) expect(html).toContain(t);
  });
  it('imágenes lazy con alt', async () => {
    const html = await render();
    expect(html.match(/loading="lazy"/g)).toHaveLength(3);
    expect(html).toContain('alt="Alt dos"');
  });
  it('texto del enlace por idioma', async () => {
    expect(await render()).toContain('Ver más');
    const en = await render({ lang: 'en' });
    expect(en).toContain('Learn more');
    expect(en).not.toContain('Ver más');
  });

  it('id opcional se aplica al h2 y a aria-labelledby', async () => {
    const html = await render({ id: 'otro' });
    expect(html).toMatch(/<h2[^>]*id="otro"/);
    expect(html).toContain('aria-labelledby="otro"');
  });
});
