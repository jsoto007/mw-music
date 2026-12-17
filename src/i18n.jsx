import { createContext, useContext, useEffect, useState } from 'react'
import { content } from './content'

const LangContext = createContext(null)

// The site follows the visitor's browser/OS language: Spanish if Spanish comes before English
// in their language list, otherwise English. The EN/ES toggle overrides it for the current visit only.
export function detectLang() {
  for (const l of navigator.languages?.length ? navigator.languages : [navigator.language || 'en']) {
    const code = l.toLowerCase().slice(0, 2)
    if (code === 'es' || code === 'en') return code
  }
  return 'en'
}

const initialLang = () => {
  const chosen = sessionStorage.getItem('lang')
  return chosen === 'en' || chosen === 'es' ? chosen : detectLang()
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)
  const t = content[lang]

  const setLang = (l) => {
    sessionStorage.setItem('lang', l)
    setLangState(l)
  }

  // Keep <html lang>, the tab title and the meta description in the current language.
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
