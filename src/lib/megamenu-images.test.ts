import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { ImageMetadata } from "astro";
import { findHeroImage, findMegaImage, withMegaImages } from "./megamenu-images";

const meta = (src: string) => ({ default: { src, width: 960, height: 1200, format: "webp" } as ImageMetadata });

describe("findMegaImage", () => {
  const modules = {
    "../assets/images/megamenu/datamultiservices-taxes-personales.webp": meta("/a.webp"),
    "../assets/images/megamenu/datamultiservices-taxes-negocio.webp": meta("/b.webp"),
  };

  it("encuentra la imagen por clave exacta", () => {
    expect(findMegaImage(modules, "taxes-personales")?.src).toBe("/a.webp");
    expect(findMegaImage(modules, "taxes-negocio")?.src).toBe("/b.webp");
  });

  it("no confunde claves que son prefijo de otra", () => {
    expect(findMegaImage(modules, "taxes")).toBeUndefined();
  });

  it("devuelve undefined sin clave o si falta el archivo", () => {
    expect(findMegaImage(modules, undefined)).toBeUndefined();
    expect(findMegaImage(modules, "dmv")).toBeUndefined();
  });
});

describe("findHeroImage", () => {
  const page = (src: string) => ({ es: { hero: { image: { src: meta(src).default, alt: "" } } } });
  const modules = {
    "../data/taxes/index.ts": page("/pilar.webp"),
    "../data/taxes/extension.ts": page("/ext.webp"),
    "../data/dmv/shared.ts": undefined, // módulo sin `content`
  };
  const routes = [
    { es: "/taxes/", en: "/en/taxes/", enBuilt: true },
    { es: "/taxes/extension", en: "/en/taxes/tax-extension", enBuilt: true },
    { es: "/corte/", en: "/en/court/", enBuilt: false },
  ];

  it("encuentra el hero de una hija y de un pilar (con o sin barra final)", () => {
    expect(findHeroImage(modules, routes, "/taxes/extension")?.src).toBe("/ext.webp");
    expect(findHeroImage(modules, routes, "/taxes/extension/")?.src).toBe("/ext.webp");
    expect(findHeroImage(modules, routes, "/taxes/")?.src).toBe("/pilar.webp");
    expect(findHeroImage(modules, routes, "/taxes")?.src).toBe("/pilar.webp");
  });

  it("traduce el slug EN a su gemela ES", () => {
    expect(findHeroImage(modules, routes, "/en/taxes/tax-extension")?.src).toBe("/ext.webp");
  });

  it("no confunde /taxes/enmiendas con una ruta EN", () => {
    expect(findHeroImage({ ...modules, "../data/taxes/enmiendas.ts": page("/enm.webp") }, routes, "/taxes/enmiendas")?.src).toBe("/enm.webp");
  });

  it("devuelve undefined si la página no existe aún o el href es '#'", () => {
    expect(findHeroImage(modules, routes, "/corte/")).toBeUndefined();
    expect(findHeroImage(modules, routes, "/en/court/")).toBeUndefined();
    expect(findHeroImage(modules, routes, "#")).toBeUndefined();
  });
});

describe("withMegaImages", () => {
  it("quita imageKey de lo que llega al componente React", async () => {
    // "clave-inexistente" no tiene archivo: no se llama a getImage.
    const [sub] = await withMegaImages([{ label: "X", imageKey: "clave-inexistente", items: [] }]);
    expect(sub).toEqual({ label: "X", items: [] });
  });
});

describe("Navbar — claves de imagen", () => {
  const navbar = readFileSync(new URL("../components/Navbar.astro", import.meta.url), "utf8");
  const keys = [...navbar.matchAll(/imageKey: "([^"]+)"/g)].map((m) => m[1]);
  const docs = readFileSync(new URL("../../docs/megamenu-images/PROMPTS.md", import.meta.url), "utf8");

  // 13 desde 2026-12-08: Real Estate quedó como lista simple, sin panel ni imagen.
  it("cada subcategoría ES y EN tiene clave (13 × 2)", () => {
    expect(keys).toHaveLength(26);
    expect(new Set(keys).size).toBe(13);
  });

  it("todas las claves tienen prompt documentado", () => {
    for (const k of new Set(keys)) expect(docs).toContain(`**${k}**`);
  });
});
