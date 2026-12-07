// Foto del FAQ de las páginas de servicio, elegida por categoría para que no
// se vea la misma persona en todo el sitio. El Home usa siempre la foto actual
// (la importa HomePage.astro). Prompts y proceso: docs/faq-images/PROMPTS.md.
//
// Se buscan con import.meta.glob: si el archivo de una foto todavía no existe,
// esa categoría usa la foto actual y el build no se rompe.
import type { ImageMetadata } from "astro";
import { ROUTES, type RoutePair } from "../config/routes";
import { stripTrailingSlash } from "../config/site";

type Lang = "es" | "en";
type Modules = Record<string, { default: ImageMetadata }>;
type Routes = Pick<RoutePair, "es" | "en">[];

const files = import.meta.glob<{ default: ImageMetadata }>(
  ["../assets/images/faq/*.webp", "../assets/images/megamenu/datamultiservices-notary-documentos.webp"],
  { eager: true },
);

export const FAQ_PHOTOS = {
  asesora: {
    file: "faq/datamultiservices-preguntas-frecuentes-las-vegas",
    alt: {
      es: "Asesora de Data's & Multiservices con una tableta, hablando sobre fondo vino",
      en: "Data's & Multiservices advisor with a tablet, speaking against a wine-colored background",
    },
  },
  // Retrato 2 de Nosotros retocado con IA (fondo de la oficina desenfocado, sin placa).
  asesor: {
    file: "faq/datamultiservices-preguntas-frecuentes-asesor-las-vegas",
    alt: {
      es: "Asesor de Data's & Multiservices en la oficina de Las Vegas",
      en: "Data's & Multiservices advisor at the Las Vegas office",
    },
  },
  // Real Estate: sin personas. Ahí quien atiende es la agente con licencia, no un
  // asesor de la oficina (DECISIONES §3.15; los tests prohíben "asesor/advisor").
  documentos: {
    file: "megamenu/datamultiservices-notary-documentos",
    alt: {
      es: "Pila de documentos con un clip y una pluma sobre un escritorio negro, junto a una caja de archivo vino",
      en: "A stack of clipped documents and a pen on a black desk, next to a wine-colored file box",
    },
  },
} as const;

type PhotoKey = keyof typeof FAQ_PHOTOS;

/** Categoría (primer segmento de la URL en español) → foto. */
export const FAQ_BY_CATEGORY: Record<string, PhotoKey> = {
  taxes: "asesora",
  irs: "asesora",
  "itin-ein": "asesora",
  negocio: "asesora",
  "bienes-raices": "documentos",
  "notary-public": "asesor",
  inmigracion: "asesor",
  dmv: "asesor",
  corte: "asesor",
  otros: "asesor",
};

/** Categoría ES de una ruta ES o EN (los slugs EN pueden estar traducidos: se pasa por ROUTES). */
export function categoryOf(pathname: string, routes: Routes = ROUTES): string | undefined {
  let path = stripTrailingSlash(pathname);
  if (path === "/en" || path.startsWith("/en/")) {
    const route = routes.find((r) => stripTrailingSlash(r.en) === path);
    if (!route) return undefined;
    path = stripTrailingSlash(route.es);
  }
  return path.split("/")[1] || undefined;
}

function findFile(modules: Modules, file: string): ImageMetadata | undefined {
  return Object.entries(modules).find(([p]) => p.endsWith(`/${file}.webp`))?.[1].default;
}

/** Foto del FAQ (imagen + alt en el idioma pedido) para la página en `pathname`. */
export function faqImageFor(
  pathname: string,
  lang: Lang,
  modules: Modules = files,
  routes: Routes = ROUTES,
): { src: ImageMetadata; alt: string } {
  const category = categoryOf(pathname, routes);
  const key: PhotoKey = (category && FAQ_BY_CATEGORY[category]) || "asesora";
  const src = findFile(modules, FAQ_PHOTOS[key].file);
  if (src) return { src, alt: FAQ_PHOTOS[key].alt[lang] };
  const fallback = findFile(modules, FAQ_PHOTOS.asesora.file);
  if (!fallback) throw new Error(`Falta la foto del FAQ: ${FAQ_PHOTOS.asesora.file}.webp`);
  return { src: fallback, alt: FAQ_PHOTOS.asesora.alt[lang] };
}
