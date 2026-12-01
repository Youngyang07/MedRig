import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const page = (name) => resolve(import.meta.dirname, name);

export default defineConfig({
  base: './',
  server: { port: 5178, host: '127.0.0.1', hmr: { overlay: false } },
  preview: { port: 5179, host: '127.0.0.1' },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      input: {
        main: page('index.html'),
        deep: page('deep.html'),
        muscles: page('muscles.html'),
        learn: page('learn.html'),
        spot: page('spot.html'),
      },
    },
  },
});
