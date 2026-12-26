// URL scheme: English lives at the root (/, /about), Spanish under /es (/es, /es/about).
// Every page has its own address in each language, so search engines can index both.
export const routes = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/portfolio': 'portfolio',
  '/contact': 'contact',
}

export const langOf = (url) => (/^\/es(\/|$)/.test(url) ? 'es' : 'en')

// Router basename for each language: links inside the app stay unprefixed (<Link to="/about">).
export const basenameOf = (lang) => (lang === 'es' ? '/es' : '/')

// Full path of a page in a language: localPath('es', '/about') -> '/es/about'
export const localPath = (lang, path) => (lang === 'es' ? (path === '/' ? '/es' : `/es${path}`) : path)
