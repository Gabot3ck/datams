// Imágenes del megamenú: una por subcategoría, en src/assets/images/megamenu/
// con nombre `datamultiservices-<clave>.webp` (ver docs/megamenu-images/PROMPTS.md).
// Se buscan con import.meta.glob para que una imagen faltante no rompa el build:
// la subcategoría queda sin imagen y el panel muestra el fondo gris.
//
// Al pasar el cursor por un servicio, el panel muestra el hero de su página
// (src/data/<categoría>/<slug-es>.ts). Si la página aún no existe, queda la
// imagen de la subcategoría.
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";
import type { MegaSubcategory, MegaSubItem } from "../components/MegaMenu.tsx";
import { ROUTES, type RoutePair } from "../config/routes";
import { stripTrailingSlash } from "../config/site";

const files = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/images/megamenu/*.{webp,jpg,jpeg,png}",
  { eager: true },
);

type PageModule = { es: { hero: { image: { src: ImageMetadata } } } } | undefined;

// shared.ts (textos fijos por categoría) no exporta `content`: queda fuera del glob.
const pages = import.meta.glob<PageModule>(["../data/*/*.ts", "!../data/*/shared.ts"], {
  eager: true,
  import: "content",
});

/** Busca la imagen de una clave entre los módulos del glob. */
export function findMegaImage(
  modules: Record<string, { default: ImageMetadata }>,
  key: string | undefined,
): ImageMetadata | undefined {
  if (!key) return undefined;
  const entry = Object.entries(modules).find(([path]) =>
    /\/datamultiservices-(.+)\.\w+$/.exec(path)?.[1] === key,
  );
  return entry?.[1].default;
}

/**
 * Hero de la página a la que apunta `href` (ES o EN).
 * `../data/<cat>/index.ts` = `/<cat>/`; `../data/<cat>/<slug>.ts` = `/<cat>/<slug>`.
 * Los slugs EN pueden estar traducidos: se pasa a la gemela ES con ROUTES.
 */
export function findHeroImage(
  modules: Record<string, PageModule>,
  routes: Pick<RoutePair, "es" | "en">[],
  href: string,
): ImageMetadata | undefined {
  if (!href.startsWith("/")) return undefined;
  let path = stripTrailingSlash(href);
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
  return entry?.[1]?.es.hero.image.src;
}

export type SubcategoryWithKey = MegaSubcategory & { imageKey?: string };

// Caja del panel: 288–320px de ancho → 640px cubre pantallas 2x.
const optimized = async (src: ImageMetadata) =>
  (await getImage({ src, width: 640, format: "webp", quality: 78 })).src;

/** Convierte `imageKey` en `image` (URL optimizada) y agrega a cada servicio el hero de su página. */
export async function withMegaImages(subs: SubcategoryWithKey[]): Promise<MegaSubcategory[]> {
  return Promise.all(
    subs.map(async ({ imageKey, ...sub }) => {
      const items: MegaSubItem[] = await Promise.all(
        sub.items.map(async (item) => {
          const hero = findHeroImage(pages, ROUTES, item.href);
          return hero ? { ...item, image: await optimized(hero) } : item;
        }),
      );
      const meta = findMegaImage(files, imageKey);
      return meta ? { ...sub, items, image: await optimized(meta) } : { ...sub, items };
    }),
  );
}
