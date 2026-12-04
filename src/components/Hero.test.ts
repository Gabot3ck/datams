import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Hero from './Hero.astro';

const render = async (lang: 'es' | 'en' = 'es') =>
  (await AstroContainer.create()).renderToString(Hero, { props: { lang, id: 'hero-test' } });

// Devuelve el HTML de cada slide (desde su apertura hasta la siguiente)
const slideChunks = (html: string) => html.split(/(?=<div[^>]*data-hero-slide)/).slice(1);

describe('Hero', () => {
  it('tiene un solo <h1>: el título del slide 1', async () => {
    const html = await render('es');
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
    expect(html).toMatch(/<h1[^>]*>\s*Taxes en Las Vegas, con atención en español/);
    expect(await render('en')).toMatch(/<h1[^>]*>\s*Las Vegas Tax Preparation/);
  });

  it('en <990px los slides forman una fila con scroll-snap que se desliza con el dedo', async () => {
    const html = await render();
    const track = html.match(/<div[^>]*data-hero-track[^>]*>/)?.[0] ?? '';
    for (const cls of ['max-lg:flex', 'max-lg:overflow-x-auto', 'max-lg:snap-x', 'max-lg:snap-mandatory']) {
      expect(track).toContain(cls);
    }
    // El track no se oculta a lectores de pantalla: adentro van el <h1> y los CTA
    expect(track).not.toContain('aria-hidden');
    // La sección no bloquea el gesto horizontal en mobile
    const section = html.match(/<section[^>]*data-hero[^>]*>/)?.[0] ?? '';
    expect(section).not.toMatch(/(^|\s|")touch-pan-y/);
    expect(section).toContain('lg:touch-pan-y');
  });

  it('cada slide lleva su propio panel de texto, visible siempre en <990px', async () => {
    const chunks = slideChunks(await render());
    expect(chunks).toHaveLength(4);
    chunks.forEach((chunk, i) => {
      const slide = chunk.match(/<div[^>]*data-hero-slide[^>]*>/)?.[0] ?? '';
      expect(slide).toContain('max-lg:snap-start');
      expect(slide).toContain('max-lg:opacity-100!');
      const panel = chunk.match(/<div[^>]*data-hero-panel[^>]*>/)?.[0] ?? '';
      expect(panel).toContain(`data-index="${i}"`);
      expect(panel).toContain('max-lg:opacity-100!');
      expect(panel).toContain('max-lg:pointer-events-auto!');
    });
  });

  it('las flechas se ocultan en <990px; los puntos tienen área táctil de 44px', async () => {
    const html = await render();
    for (const attr of ['data-hero-prev', 'data-hero-next']) {
      const btn = html.match(new RegExp(`<button[^>]*${attr}[^>]*>`))?.[0] ?? '';
      expect(btn).toContain('max-lg:hidden');
    }
    const dots = html.match(/<button[^>]*data-hero-dot[^>]*>/g) ?? [];
    expect(dots).toHaveLength(4);
    dots.forEach((dot) => expect(dot).toContain('size-11'));
  });
});
