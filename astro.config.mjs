import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

// https://astro.build
export default defineConfig({
  // Update this to your real domain before deploying.
  site: 'https://dummysocial.app',
  integrations: [
    react(),
    // Keep the fake feed (/app) out of the sitemap — only the marketing
    // surface should be indexed.
    sitemap({ filter: (page) => !page.includes('/app') }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
