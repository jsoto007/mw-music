import { createContext, useContext, useEffect, useState } from 'react'
import { content } from './content'

const LangContext = createContext(null)

// The site follows the visitor's browser/OS language: Spanish if Spanish comes before English
// in their language list, otherwise English. The footer toggle overrides it for the current visit only.
export function detectLang() {
  for (const l of navigator.languages?.length ? navigator.languages : [navigator.language || 'en']) {
    const code = l.toLowerCase().slice(0, 2)
    if (code === 'es' || code === 'en') return code
  }
  return 'en'
}

const currentLang = () => {
  const chosen = sessionStorage.getItem('lang')
  return chosen === 'en' || chosen === 'es' ? chosen : detectLang()
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(currentLang)
  const t = content[lang]

  const setLang = (l) => {
    sessionStorage.setItem('lang', l)
    setLangState(l)
  }

  // Follow the device if its language changes while the page is open.
  useEffect(() => {
    const onChange = () => setLangState(currentLang())
    window.addEventListener('languagechange', onChange)
    return () => window.removeEventListener('languagechange', onChange)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

const setMeta = (selector, value) => document.querySelector(selector)?.setAttribute('content', value)

// Per-page <title>, description and Open Graph tags in the current language.
// `key` is one of content[lang].pageMeta; null falls back to the site-wide meta.
export function usePageMeta(key) {
  const { t, lang } = useLang()
  useEffect(() => {
    const m = (key && t.pageMeta[key]) || t.meta
    const description = m.description || t.meta.description
    document.title = m.title
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', m.title)
    setMeta('meta[property="og:description"]', description)
    setMeta('meta[property="og:locale"]', lang === 'es' ? 'es_US' : 'en_US')
  }, [key, t, lang])
}
