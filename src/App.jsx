import { useEffect } from 'react'
import 'lenis/dist/lenis.css'
import { Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { LangProvider, useHead, useLang } from './i18n'
import { getLenis } from './smoothScroll'
import { useReveal } from './useReveal'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import PortfolioPage from './pages/PortfolioPage'
import ContactPage from './pages/ContactPage'
import NotFound from './pages/NotFound'

function Layout() {
  const { t, lang } = useLang()
  const { pathname, hash } = useLocation()
  useHead()

  // New page: jump to the top (or to the #section in the URL).
  useEffect(() => {
    const lenis = getLenis()
    const target = hash ? document.querySelector(hash) : null
    if (lenis) lenis.scrollTo(target || 0, { immediate: true })
    else if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  useReveal(`${pathname}-${lang}`)

  return (
    <>
      <Navbar t={t} />
      <main>
        <Outlet />
      </main>
      <Footer t={t} />
    </>
  )
}

// The router is provided by main.jsx (browser) or entry-server.jsx (build).
export default function App({ lang }) {
  return (
    <LangProvider lang={lang}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </LangProvider>
  )
}
