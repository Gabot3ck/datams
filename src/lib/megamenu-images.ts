// Imágenes del megamenú: una por subcategoría, en src/assets/images/megamenu/
// con nombre `datamultiservices-<clave>.webp` (ver docs/megamenu-images/PROMPTS.md).
// Se buscan con import.meta.glob para que una imagen faltante no rompa el build:
// la subcategoría queda sin imagen y el panel muestra el fondo gris.
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";
import type { MegaSubcategory } from "../components/MegaMenu.tsx";

const files = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/images/megamenu/*.{webp,jpg,jpeg,png}",
  { eager: true },
);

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

export type SubcategoryWithKey = MegaSubcategory & { imageKey?: string };

/** Convierte `imageKey` en `image` (URL optimizada) para el componente React. */
export async function withMegaImages(subs: SubcategoryWithKey[]): Promise<MegaSubcategory[]> {
  return Promise.all(
    subs.map(async ({ imageKey, ...sub }) => {
      const meta = findMegaImage(files, imageKey);
      if (!meta) return sub;
      // Caja del panel: 288–320px de ancho → 640px cubre pantallas 2x.
      const img = await getImage({ src: meta, width: 640, format: "webp", quality: 78 });
      return { ...sub, image: img.src };
    }),
  );
}
