import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import ServiceHero from './ServiceHero.astro';
import img from '../../assets/images/megamenu/datamultiservices-taxes-personales.webp';

const render = async (props: Record<string, unknown>, slot = '<p>Intro</p>') =>
  (await AstroContainer.create()).renderToString(ServiceHero, { props, slots: { default: slot } });

describe('ServiceHero', () => {
  it('renderiza un <h1> con el heading y el acento', async () => {
    const html = await render({ eyebrow: 'Taxes', heading: 'Taxes en Las Vegas', headingAccent: 'Sin Sorpresas' });
    expect(html).toMatch(/<h1[^>]*>/);
    expect(html).toContain('Taxes en Las Vegas');
    expect(html).toContain('Sin Sorpresas');
    expect(html).toContain('not-italic');
  });
  it('renderiza el slot de intro', async () => {
    const html = await render({ eyebrow: 'X', heading: 'Y' }, '<p>Párrafo de intro</p>');
    expect(html).toContain('Párrafo de intro');
  });
  it('CTA por defecto llama al teléfono del negocio', async () => {
    const html = await render({ eyebrow: 'X', heading: 'Y' });
    expect(html).toContain('href="tel:+17026400088"');
    expect(html).toContain('Llámanos: (702) 640-0088');
    expect(await render({ eyebrow: 'X', heading: 'Y', lang: 'en' })).toContain('Call (702) 640-0088');
  });
  it('respeta ctaHref y ctaLabel', async () => {
    const html = await render({ eyebrow: 'X', heading: 'Y', ctaHref: 'https://wa.me/1', ctaLabel: 'WhatsApp' });
    expect(html).toContain('https://wa.me/1');
    expect(html).toContain('WhatsApp');
  });
  it('sin image: sin <picture> y con CTA (como hoy)', async () => {
    const html = await render({ eyebrow: 'X', heading: 'Y' });
    expect(html).not.toContain('<picture');
    expect(html).toContain('href="tel:+17026400088"');
  });
  it('con image: <picture> eager con fetchpriority y alt', async () => {
    const html = await render({ eyebrow: 'X', heading: 'Y', image: { src: img, alt: 'Foto hero' } });
    expect(html).toContain('<picture');
    expect(html).toContain('alt="Foto hero"');
    expect(html).toContain('loading="eager"');
    expect(html).toContain('fetchpriority="high"');
  });
  it('imagePosition se aplica a la foto', async () => {
    const html = await render({ eyebrow: 'X', heading: 'Y', image: { src: img, alt: 'a' }, imagePosition: 'object-[60%_30%]' });
    expect(html).toContain('object-[60%_30%]');
  });
  it('showCta={false} oculta el botón de llamada', async () => {
    const html = await render({ eyebrow: 'X', heading: 'Y', showCta: false });
    expect(html).not.toContain('href="tel:');
  });
});
