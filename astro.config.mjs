// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// `astro dev` → no optimizamos imágenes remotas (las páginas abren al instante mientras trabajas).
const isDev = process.argv.includes('dev');

export default defineConfig({
  site: 'https://bdinstruments.com',
  compressHTML: true,
  // Genera sitemap-index.xml con todas las páginas (para Google), sin la página 404
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'monthly',
    }),
  ],
  // Al pasar el mouse sobre un enlace, el navegador precarga esa página: el clic se siente instantáneo.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  image: {
    // Las imágenes del WordPress antiguo ya están copiadas en src/assets/wp (ver src/data/wp-images.ts
    // y scripts/copiar-imagenes-wp.mjs). Este dominio queda autorizado solo como respaldo por si
    // se agrega alguna URL nueva del WordPress que todavía no tenga copia local.
    domains: isDev ? [] : ['bdinstruments.com'],
  },
});
