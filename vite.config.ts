import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { siteMetadata } from './site-metadata.ts'

/**
 * GitHub Pages serves a project site from /<repository>/, so assets need that
 * prefix. The deploy workflow passes the right values in:
 *
 *   BASE_PATH  "/my-repo" for a project site, empty for <user>.github.io
 *   SITE_URL   the full public address, used by the canonical and Open Graph tags
 */
const basePath = (process.env.BASE_PATH ?? '').replace(/^\/|\/$/g, '')

export default defineConfig({
  base: basePath ? `/${basePath}/` : '/',
  // Fixed at build time, so the prerendered page and the browser always agree.
  define: { __BUILD_YEAR__: new Date().getFullYear() },
  plugins: [react(), tailwindcss(), siteMetadata(process.env.SITE_URL)],
})
