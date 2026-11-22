// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // TODO(founder): set the real domain once confirmed (OPEN_QUESTIONS #1). Used for canonical URLs and sitemap.
  // site: 'https://example.com',
  output: 'static',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
  // Generates a Content-Security-Policy with hashes for Astro's own inline island scripts,
  // so script-src stays strict (no 'unsafe-inline'). Hosting headers add frame-ancestors etc.
  security: {
    csp: true,
  },
  build: {
    // Keep styles in external files so the strict Content-Security-Policy can stay free of 'unsafe-inline' scripts.
    inlineStylesheets: 'never',
  },
});
