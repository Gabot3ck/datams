// Hero de cada página de servicio, buscado por su URL (ES o EN).
// Lo usan el megamenú (al pasar el cursor por un servicio) y las tarjetas de
// servicios relacionados: así, al cambiar un hero en src/data/<cat>/<slug>.ts,
// todas las tarjetas y el menú que llevan a esa página se actualizan solos.
import type { ImageMetadata } from "astro";
import { ROUTES, type RoutePair } from "../config/routes";
import { stripTrailingSlash } from "../config/site";

type HeroImg = { src: ImageMetadata; alt: string };
export type PageModule =
  | { es: { hero: { image: HeroImg } }; en?: { hero: { image: HeroImg } } }
  | undefined;

// shared.ts (textos fijos por categoría) no exporta `content`: queda fuera del glob.
export const pages = import.meta.glob<PageModule>(["../data/*/*.ts", "!../data/*/shared.ts"], {
  eager: true,
  import: "content",
});

/**
 * Módulo de datos de la página a la que apunta `href` (ES o EN).
 * `../data/<cat>/index.ts` = `/<cat>/`; `../data/<cat>/<slug>.ts` = `/<cat>/<slug>`.
 * Los slugs EN pueden estar traducidos: se pasa a la gemela ES con ROUTES.
 */
export function findPage(
  modules: Record<string, PageModule>,
  routes: Pick<RoutePair, "es" | "en">[],
  href: string,
): PageModule {
  if (!href.startsWith("/")) return undefined;
  let path = stripTrailingSlash(href.split(/[?#]/)[0]);
  if (path === "/en" || path.startsWith("/en/")) {
    const route = routes.find((r) => stripTrailingSlash(r.en) === path);
    if (!route) return undefined;
    path = stripTrailingSlash(route.es);
  }
  const entry = Object.entries(modules).find(([file]) => {
    const m = /\/data\/([^/]+)\/([^/]+)\.ts$/.exec(file);
    if (!m) return false;
    return path === (m[2] === "index" ? `/${m[1]}` : `/${m[1]}/${m[2]}`);
  });
  return entry?.[1];
}

/** Imagen del hero (versión ES) de la página a la que apunta `href`. */
export function findHeroImage(
  modules: Record<string, PageModule>,
  routes: Pick<RoutePair, "es" | "en">[],
  href: string,
): ImageMetadata | undefined {
  return findPage(modules, routes, href)?.es.hero.image.src;
}

/** Hero (imagen + alt en el idioma pedido) de la página a la que apunta `href`. */
export function heroFor(href: string, lang: "es" | "en", modules = pages): HeroImg | undefined {
  const page = findPage(modules, ROUTES, href);
  return page?.[lang]?.hero.image ?? page?.es.hero.image;
}
