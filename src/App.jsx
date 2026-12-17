import { useEffect, useState } from 'react'
import { content } from './content'
import { useReveal } from './useReveal'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import CtaBand from './components/CtaBand'
import Contact from './components/Contact'
import Footer from './components/Footer'

const initialLang = () => {
  const saved = localStorage.getItem('lang')
  if (saved === 'en' || saved === 'es') return saved
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const t = content[lang]

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  useReveal(lang)

  return (
    <>
      <Navbar t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} />
        <Marquee t={t} />
        <About t={t} />
        <Services t={t} />
        <Portfolio t={t} />
        <CtaBand t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </>
  )
}
