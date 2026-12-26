import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Public address of the site, used in canonical links, the sitemap and structured data.
// Netlify sets URL to the site's primary domain on its own builds, so connecting a custom domain there is enough.
// For builds made elsewhere, pass SITE_URL or change the default below.
const site = (process.env.SITE_URL || (process.env.NETLIFY && process.env.URL) || 'https://mw-music.netlify.app').replace(/\/$/, '')

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  define: { __SITE_URL__: JSON.stringify(site) },
  build: { copyPublicDir: !isSsrBuild },
}))
