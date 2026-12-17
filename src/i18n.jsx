import { createContext, useContext, useEffect, useState } from 'react'
import { content } from './content'

const LangContext = createContext(null)

const initialLang = () => {
  const saved = localStorage.getItem('lang')
  if (saved === 'en' || saved === 'es') return saved
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang, t: content[lang] }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
