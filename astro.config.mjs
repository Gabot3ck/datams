// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { SITE_URL, canonicalURL } from './src/config/site.ts';
import { inSitemap } from './src/config/routes.ts';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  build: { format: 'preserve' },
  integrations: [
    react(),
    sitemap({
      // Fuera: páginas EN sin construir y páginas `noindex` (ver inSitemap en routes.ts).
      filter: (page) => inSitemap(page),
      // Cada <loc> debe coincidir con el <link rel="canonical"> de la página.
      serialize: (item) => ({
        ...item,
        url: canonicalURL(new URL(item.url).pathname),
      }),
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
