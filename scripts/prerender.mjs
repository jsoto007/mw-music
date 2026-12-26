// Runs after `vite build`. Writes one finished HTML file per page and language, so search engines and
// AI crawlers (most of which don't run JavaScript) get the full text. Also writes 404.html, sitemap.xml,
// robots.txt and llms.txt.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { headTags, llmsTxt, localPath, render, routes, SITE } from '../dist-ssr/entry-server.js'

const template = readFileSync('dist/index.html', 'utf8')

function page(lang, path, url) {
  // React puts image preloads first in its output; they belong in <head>.
  const [, preloads, body] = render(lang, url).match(/^((?:<link rel="preload"[^>]*>)*)([\s\S]*)$/)
  const poster = path === '/' ? '<link rel="preload" as="image" href="/video/hero/booth.jpg" />' : ''
  const slots = {
    '<html lang="en">': `<html lang="${lang}">`,
    '<!--head-->': headTags(lang, path),
    '</head>': `${poster}${preloads}</head>`,
    '<div id="root"></div>': `<div id="root" data-page="${url}">${body}</div>`,
  }
  return Object.entries(slots).reduce((html, [slot, value]) => {
    if (!html.includes(slot)) throw new Error(`index.html is missing ${slot}`)
    return html.replace(slot, () => value)
  }, template)
}

// Flat files (about.html, not about/index.html): Netlify serves them at /about with no redirect.
for (const lang of ['en', 'es']) {
  for (const path of Object.keys(routes)) {
    const url = localPath(lang, path)
    const file = `dist${url === '/' ? '/index' : url}.html`
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, page(lang, path, url))
  }
}
writeFileSync('dist/404.html', page('en', '/404', '/404'))

const abs = (lang, path) => SITE + localPath(lang, path)
const urls = Object.keys(routes).flatMap((path) => {
  const alternates = [['en', 'en'], ['es', 'es'], ['x-default', 'en']]
    .map(([code, l]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${abs(l, path)}"/>`)
    .join('\n')
  return ['en', 'es'].map((lang) => `  <url>\n    <loc>${abs(lang, path)}</loc>\n${alternates}\n  </url>`)
})
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`,
)
writeFileSync(
  'dist/robots.txt',
  `# Everyone is welcome, including AI search crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, Bingbot...).\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
)
writeFileSync('dist/llms.txt', llmsTxt())

rmSync('dist-ssr', { recursive: true })
console.log(`Prerendered ${urls.length} pages for ${SITE}`)
