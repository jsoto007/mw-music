// Everything search engines, AI assistants and link previews read in <head>, for one page in one language.
// Used at build time (scripts/prerender.mjs) and again in the browser when the visitor changes page.
import { artists, content, INSTAGRAM_URL } from './content'
import { localPath, routes } from './paths'

// Set in vite.config.js.
export const SITE = __SITE_URL__

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const abs = (path) => (path === '/' ? `${SITE}/` : SITE + path)

function structuredData(lang, path, title, description) {
  const t = content[lang]
  const key = routes[path]
  const url = abs(localPath(lang, path))
  const org = { '@id': `${SITE}/#organization` }
  const founder = { '@id': `${SITE}/#wilfredo-medina` }
  const service = (s) => ({ '@type': 'Service', name: s.title, description: s.body, provider: org, areaServed: 'Worldwide' })

  const graph = [
    {
      '@type': 'Organization',
      ...org,
      name: 'WM Music Entertainment Corp.',
      alternateName: 'WM Music Entertainment',
      url: `${SITE}/`,
      logo: `${SITE}/images/logo.jpg`,
      image: `${SITE}/og.jpg`,
      description: t.meta.description,
      slogan: t.footer.slogan,
      foundingDate: '2016',
      founder,
      address: { '@type': 'PostalAddress', addressLocality: 'Bronx', addressRegion: 'NY', postalCode: '10452', addressCountry: 'US' },
      areaServed: 'Worldwide',
      knowsLanguage: ['en', 'es'],
      makesOffer: t.services.items.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title } })),
    },
    {
      '@type': 'Person',
      ...founder,
      name: t.about.name,
      jobTitle: t.about.role.split(',')[0],
      description: t.about.body[0],
      worksFor: org,
      image: `${SITE}/images/founder-teleprompter.jpg`,
      sameAs: [INSTAGRAM_URL],
    },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'WM Music Entertainment', publisher: org, inLanguage: ['en', 'es'] },
    {
      '@type': { about: 'AboutPage', contact: 'ContactPage', portfolio: 'CollectionPage' }[key] || 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: lang,
      isPartOf: { '@id': `${SITE}/#website` },
      about: key === 'about' ? founder : org,
    },
  ]
  if (path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'WM Music Entertainment', item: abs(localPath(lang, '/')) },
        { '@type': 'ListItem', position: 2, name: t.nav[key], item: url },
      ],
    })
  }
  if (key === 'services') {
    graph.push(...t.services.items.map(service), {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: lang,
      mainEntity: t.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

// Tags carry data-seo so the browser can swap them as a set. `path` is unprefixed ('/about').
export function headTags(lang, path) {
  const t = content[lang]
  const key = routes[path]
  const { title, description } = (key ? t.pageMeta[key] : t.pageMeta.notFound) || t.meta
  const tags = [`<title data-seo>${esc(title)}</title>`]
  const meta = (attr, name, value) => tags.push(`<meta data-seo ${attr}="${name}" content="${esc(value)}" />`)

  if (!key) {
    meta('name', 'robots', 'noindex')
    return tags.join('\n    ')
  }

  const url = abs(localPath(lang, path))
  meta('name', 'description', description)
  meta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
  tags.push(`<link data-seo rel="canonical" href="${url}" />`)
  for (const [hreflang, l] of [['en', 'en'], ['es', 'es'], ['x-default', 'en']]) {
    tags.push(`<link data-seo rel="alternate" hreflang="${hreflang}" href="${abs(localPath(l, path))}" />`)
  }
  meta('property', 'og:type', 'website')
  meta('property', 'og:site_name', 'WM Music Entertainment')
  meta('property', 'og:url', url)
  meta('property', 'og:title', title)
  meta('property', 'og:description', description)
  meta('property', 'og:locale', lang === 'es' ? 'es_US' : 'en_US')
  meta('property', 'og:locale:alternate', lang === 'es' ? 'en_US' : 'es_US')
  meta('property', 'og:image', `${SITE}/og.jpg`)
  meta('property', 'og:image:width', '1200')
  meta('property', 'og:image:height', '630')
  meta('property', 'og:image:alt', 'WM Music Entertainment')
  meta('name', 'twitter:card', 'summary_large_image')
  const json = JSON.stringify(structuredData(lang, path, title, description)).replace(/</g, '\\u003c')
  tags.push(`<script data-seo type="application/ld+json">${json}</script>`)
  return tags.join('\n    ')
}

// Plain-text summary for AI assistants (llmstxt.org). Built from the same copy as the pages.
export function llmsTxt() {
  const t = content.en
  const link = (lang, path) => {
    const m = content[lang].pageMeta[routes[path]] || content[lang].meta
    return `- [${m.title}](${abs(localPath(lang, path))}): ${m.description}`
  }
  const pages = Object.keys(routes)
  return `# WM Music Entertainment Corp.

> ${t.meta.description}

${t.about.body.join('\n\n')}

- Founder: ${t.about.name}
- Founded: 2016
- Location: ${t.contact.info.location}
- Artists worked with: ${artists.join(', ')}

## Services

${t.services.items.map((s) => `- ${s.title}: ${s.body}`).join('\n')}

## Frequently asked questions

${t.faq.items.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Pages

${pages.map((p) => link('en', p)).join('\n')}

## Páginas en español

${pages.map((p) => link('es', p)).join('\n')}
`
}
