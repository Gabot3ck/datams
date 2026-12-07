import { describe, expect, it } from 'vitest';
import type { ImageMetadata } from 'astro';
import { FAQ_BY_CATEGORY, FAQ_PHOTOS, categoryOf, faqImageFor } from './faq-images';

const img = (name: string) => ({ src: `/${name}.webp`, width: 1080, height: 1440, format: 'webp' }) as ImageMetadata;
const both = {
  '../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp': { default: img('asesora') },
  '../assets/images/faq/datamultiservices-preguntas-frecuentes-asesor-las-vegas.webp': { default: img('asesor') },
};
const onlyCurrent = { '../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp': both['../assets/images/faq/datamultiservices-preguntas-frecuentes-las-vegas.webp'] };
const routes = [
  { es: '/inmigracion/', en: '/en/immigration/' },
  { es: '/inmigracion/daca', en: '/en/immigration/daca-renewal' },
  { es: '/taxes/enmiendas', en: '/en/taxes/amended-returns' },
];

describe('categoryOf', () => {
  it('toma el primer segmento de una ruta ES (pilar o hija, con o sin barra)', () => {
    expect(categoryOf('/taxes/', routes)).toBe('taxes');
    expect(categoryOf('/taxes/enmiendas', routes)).toBe('taxes');
    expect(categoryOf('/notary-public/apostillas/', routes)).toBe('notary-public');
  });

  it('pasa una ruta EN con slug traducido a su categoría ES', () => {
    expect(categoryOf('/en/immigration/', routes)).toBe('inmigracion');
    expect(categoryOf('/en/immigration/daca-renewal', routes)).toBe('inmigracion');
    expect(categoryOf('/en/taxes/amended-returns/', routes)).toBe('taxes');
  });

  it('devuelve undefined si la ruta EN no está registrada o es la home', () => {
    expect(categoryOf('/en/nada', routes)).toBeUndefined();
    expect(categoryOf('/', routes)).toBeUndefined();
  });
});

describe('faqImageFor', () => {
  it('usa la foto de la categoría con el alt del idioma', () => {
    expect(faqImageFor('/notary-public/apostillas', 'es', both)).toEqual({ src: img('asesor'), alt: FAQ_PHOTOS.asesor.alt.es });
    expect(faqImageFor('/en/immigration/daca-renewal', 'en', both, routes)).toEqual({ src: img('asesor'), alt: FAQ_PHOTOS.asesor.alt.en });
    expect(faqImageFor('/taxes/enmiendas', 'es', both)).toEqual({ src: img('asesora'), alt: FAQ_PHOTOS.asesora.alt.es });
  });

  it('si falta el archivo de la foto, cae en la actual (con su alt)', () => {
    expect(faqImageFor('/notary-public/apostillas', 'en', onlyCurrent)).toEqual({ src: img('asesora'), alt: FAQ_PHOTOS.asesora.alt.en });
  });

  it('una ruta sin categoría usa la foto actual', () => {
    expect(faqImageFor('/', 'es', both).src).toEqual(img('asesora'));
  });

  it('el reparto cubre las 10 categorías; Real Estate usa la imagen sin personas', () => {
    expect(Object.keys(FAQ_BY_CATEGORY).sort()).toEqual(
      ['bienes-raices', 'corte', 'dmv', 'inmigracion', 'irs', 'itin-ein', 'negocio', 'notary-public', 'otros', 'taxes'],
    );
    expect(new Set(Object.values(FAQ_BY_CATEGORY))).toEqual(new Set(['asesora', 'asesor', 'documentos']));
    expect(FAQ_BY_CATEGORY['bienes-raices']).toBe('documentos');
  });
});
