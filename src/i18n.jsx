import { createContext, useContext, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { content } from './content'
import { langOf, localPath, routes } from './paths'
import { headTags } from './seo'

const LangContext = createContext(null)

// The URL decides the language (/es/... is Spanish). A small script at the top of index.html sends
// visitors whose device is in Spanish from an English address to its /es twin before anything renders,
// unless they picked a language in the footer during this visit.
export function LangProvider({ lang, children }) {
  // Follow the device if its language changes while the page is open.
  useEffect(() => {
    const onChange = () => {
      const next = window.preferredLang()
      const current = langOf(window.location.pathname)
      if (next === current) return
      const path = current === 'es' ? window.location.pathname.slice(3) || '/' : window.location.pathname
      window.location.replace(localPath(next, path))
    }
    window.addEventListener('languagechange', onChange)
    return () => window.removeEventListener('languagechange', onChange)
  }, [])

  return <LangContext.Provider value={{ lang, t: content[lang] }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

// The current page as a key of `routes` ('/about'), without language prefix or trailing slash.
export function usePagePath() {
  return useLocation().pathname.replace(/(.)\/$/, '$1')
}

// Swaps the <head> tags when the visitor moves to another page. The first page already has them (prerendered).
export function useHead() {
  const { lang } = useLang()
  const path = usePagePath()
  useEffect(() => {
    document.documentElement.lang = lang
    const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href')
    const html = headTags(lang, path)
    if (routes[path] && canonical && html.includes(`rel="canonical" href="${canonical}"`)) return
    document.querySelectorAll('head [data-seo]').forEach((el) => el.remove())
    document.head.insertAdjacentHTML('beforeend', html)
  }, [lang, path])
}
