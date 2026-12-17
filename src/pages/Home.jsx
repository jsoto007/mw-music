import { useLang, usePageMeta } from '../i18n'
import ScrollHero from '../components/ScrollHero'
import StatsBand from '../components/StatsBand'
import Marquee from '../components/Marquee'
import About from '../components/About'
import Services from '../components/Services'
import Portfolio from '../components/Portfolio'
import CtaBand from '../components/CtaBand'
import Contact from '../components/Contact'

export default function Home() {
  const { t, lang } = useLang()
  usePageMeta('home')
  return (
    <>
      <ScrollHero t={t} />
      <StatsBand t={t} />
      <Marquee t={t} />
      <About t={t} preview />
      <Services t={t} preview />
      <Portfolio t={t} lang={lang} preview />
      <CtaBand t={t} />
      <Contact t={t} lang={lang} />
    </>
  )
}
