import { useEffect } from 'react'
import 'lenis/dist/lenis.css'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { LangProvider, useLang } from './i18n'
import { getLenis, startSmoothScroll, stopSmoothScroll } from './smoothScroll'
import { useReveal } from './useReveal'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import PortfolioPage from './pages/PortfolioPage'
import ContactPage from './pages/ContactPage'
import NotFound from './pages/NotFound'

// Smooth, eased scrolling site-wide (off for reduced-motion users). Started before the first render
// so components can subscribe to it as they mount.
startSmoothScroll()
if (import.meta.hot) import.meta.hot.dispose(stopSmoothScroll)

function Layout() {
  const { t, lang, setLang } = useLang()
  const { pathname, hash } = useLocation()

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
      <Navbar t={t} lang={lang} setLang={setLang} />
      <main>
        <Outlet />
      </main>
      <Footer t={t} />
    </>
  )
}

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter>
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
      </BrowserRouter>
    </LangProvider>
  )
}
