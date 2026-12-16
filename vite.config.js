import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      filename: 'service-worker.js',
      manifest: false,
      workbox: { cleanupOutdatedCaches: true },
    }),
  ],
  build: { outDir: 'build' },
  test: { environment: 'jsdom' },
});
