import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://warlife.in',
  output: 'static',

  // Performance: prefetch visible links for near-instant navigations
  prefetch: {
    defaultStrategy: 'viewport',
    prefetchAll: false,
  },

  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/admin') &&
        !page.includes('/404'),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
    build: {
      // Split CSS per page for smaller initial payloads
      cssCodeSplit: true,
      // Minify aggressively
      minify: 'esbuild',
      // Optimize chunk splitting
      rollupOptions: {
        output: {
          manualChunks: undefined,
        },
      },
    },
  },

  // Inline small scripts/styles to reduce HTTP requests
  build: {
    inlineStylesheets: 'auto',
  },
});
