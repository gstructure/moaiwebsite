import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Static multi-page build (home, /construccion, /tecnologia, /equipo, /contacto). Pages reference /assets/site.css, /assets/site.js, /assets/*.jpg and /logos/*.svg;
// Vite fingerprints them. Output goes to dist/ with content-hashed assets
// (dist/assets/*) that can be cached forever on S3/CloudFront or Amplify.
export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        construccion: resolve(import.meta.dirname, 'construccion/index.html'),
        tecnologia: resolve(import.meta.dirname, 'tecnologia/index.html'),
        equipo: resolve(import.meta.dirname, 'equipo/index.html'),
        contacto: resolve(import.meta.dirname, 'contacto/index.html'),
      },
    },
  },

  appType: 'mpa', // serve each page's own index.html, like static hosting
  server: { port: 5173, open: false },
  preview: { port: 4173 },
});
