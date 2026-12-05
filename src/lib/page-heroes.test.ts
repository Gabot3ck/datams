import { describe, it, expect } from "vitest";
import type { ImageMetadata } from "astro";
import { findPage, heroFor, pages } from "./page-heroes";

const img = (src: string) => ({ src, width: 1600, height: 900, format: "webp" }) as ImageMetadata;
const page = (src: string, altEs: string, altEn?: string) => ({
  es: { hero: { image: { src: img(src), alt: altEs } } },
  ...(altEn ? { en: { hero: { image: { src: img(src), alt: altEn } } } } : {}),
});

const modules = {
  "../data/taxes/extension.ts": page("/ext.webp", "Calendario", "Calendar"),
  "../data/taxes/enmiendas.ts": page("/enm.webp", "Formulario"),
  "../data/corte/shared.ts": undefined,
};

describe("heroFor", () => {
  it("devuelve imagen y alt en el idioma de la tarjeta, también con slug EN traducido", () => {
    expect(heroFor("/taxes/extension", "es", modules)).toEqual({ src: img("/ext.webp"), alt: "Calendario" });
    expect(heroFor("/en/taxes/tax-extension", "en", modules)).toEqual({ src: img("/ext.webp"), alt: "Calendar" });
  });

  it("si la página no tiene versión EN, usa el hero ES", () => {
    expect(heroFor("/taxes/enmiendas", "en", modules)?.alt).toBe("Formulario");
  });

  it("devuelve undefined para enlaces que no son páginas de servicio", () => {
    expect(heroFor("/contacto", "es", modules)).toBeUndefined();
    expect(heroFor("tel:+17025550000", "es", modules)).toBeUndefined();
    expect(heroFor("#", "es", modules)).toBeUndefined();
  });

  it("ignora query y ancla del href", () => {
    expect(heroFor("/taxes/extension#faq", "es", modules)?.alt).toBe("Calendario");
  });
});

describe("pages (glob real)", () => {
  it("encuentra las páginas reales de Corte y Otros y deja fuera shared.ts", () => {
    expect(findPage(pages, [], "/corte/divorcios")?.es.hero.image.src).toBeDefined();
    expect(findPage(pages, [], "/otros/")?.es.hero.image.src).toBeDefined();
    expect(Object.keys(pages).some((k) => k.endsWith("/shared.ts"))).toBe(false);
  });

  it("la tarjeta EN de un pilar lleva el alt EN del hero de la hija", () => {
    const hero = heroFor("/en/court/divorce", "en");
    expect(hero?.alt).toBeTruthy();
    expect(hero?.alt).toBe(findPage(pages, [], "/corte/divorcios")?.en?.hero.image.alt);
  });
});
