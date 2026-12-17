// Writes dist/sitemap.xml and the absolute Sitemap line in dist/robots.txt after `vite build`.
// Set SITE_URL to the live domain, e.g. SITE_URL=https://www.example.com npm run build
import { readFileSync, writeFileSync } from 'node:fs'

const site = (process.env.SITE_URL || 'https://www.wmmusicentertainment.com').replace(/\/$/, '')
const routes = ['/', '/about', '/services', '/portfolio', '/contact']
const today = new Date().toISOString().slice(0, 10)

const urls = routes
  .map((r) => `  <url><loc>${site}${r}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${r === '/' ? '1.0' : '0.8'}</priority></url>`)
  .join('\n')
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)

const robots = readFileSync('dist/robots.txt', 'utf8').replace('Sitemap: /sitemap.xml', `Sitemap: ${site}/sitemap.xml`)
writeFileSync('dist/robots.txt', robots)
console.log(`sitemap.xml written for ${site}`)
