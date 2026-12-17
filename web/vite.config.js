import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * The dev server is the single public origin: the browser only ever talks to
 * port 3000, and /api is proxied to the API container. That keeps session
 * cookies first-party and avoids CORS entirely.
 */
const sandboxDomain = process.env.BASE44_SANDBOX_HOST_DOMAIN;

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts: ['localhost', '127.0.0.1', ...(sandboxDomain ? [`.${sandboxDomain}`] : [])],
    proxy: {
      '/api': {
        target: process.env.API_PROXY_TARGET || 'http://localhost:4000',
        changeOrigin: false
      },
      '/sitemap.xml': {
        target: process.env.API_PROXY_TARGET || 'http://localhost:4000',
        changeOrigin: false
      }
    },
    watch: { usePolling: true, interval: 250 }
  }
});
