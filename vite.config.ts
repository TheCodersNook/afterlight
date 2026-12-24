import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    target: 'es2022',
    chunkSizeWarningLimit: 1500,
    // Fonts and other small assets are inlined so the published build is a handful of text files.
    assetsInlineLimit: 1024 * 1024,
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
});
