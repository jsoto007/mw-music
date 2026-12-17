import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

export default function Navbar({ t, lang, setLang }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40) // React skips the render when the value is unchanged
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    ['/about', t.nav.about],
    ['/services', t.nav.services],
    ['/portfolio', t.nav.portfolio],
    ['/contact', t.nav.contact],
  ]

  const LangToggle = () => (
    <div className="flex items-center rounded-full border border-white/15 p-0.5 text-xs font-semibold tracking-wider">
      {['en', 'es'].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-3 py-1 uppercase transition ${lang === l ? 'bg-gold-400 text-ink' : 'text-white/70 hover:text-white'}`}
        >
          {l}
        </button>
      ))}
    </div>
  )

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? 'bg-ink/95 border-b border-white/5 md:bg-ink/85 md:backdrop-blur-md' : 'bg-transparent'}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label={t.ui.home}>
          <img src="/images/logo.jpg" alt="" className="h-10 w-auto rounded-sm mix-blend-lighten" />
          <span className="hidden font-display text-2xl tracking-wide sm:block">
            <span className="text-gold-gradient">WM</span> <span className="text-silver-gradient">Music</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map(([href, label]) => (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }) => `relative text-sm font-medium tracking-wide transition hover:text-gold-300 ${isActive ? 'text-gold-300' : 'text-white/75'}`}
            >
              {({ isActive }) => (
                <>
                  {label}
                  <span className={`absolute -bottom-1.5 left-0 h-px bg-gold-400 transition-all duration-300 ${isActive ? 'w-full' : 'w-0'}`} />
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <LangToggle />
          <Link to="/contact" className="rounded-full bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 px-5 py-2.5 text-sm font-semibold text-ink shadow-lg shadow-gold-500/20 transition hover:brightness-110">
            {t.nav.cta}
          </Link>
        </div>

        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label={t.ui.menu} aria-expanded={open}>
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="M6 18 18 6M6 6l12 12" /> : <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 px-6 pb-6 lg:hidden">
          <div className="flex flex-col gap-1 py-4">
            {links.map(([href, label]) => (
              <NavLink
                key={href}
                to={href}
                className={({ isActive }) => `rounded-lg px-3 py-3 text-base font-medium hover:bg-white/5 ${isActive ? 'text-gold-300' : 'text-white/85'}`}
              >
                {label}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <LangToggle />
            <Link to="/contact" className="rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-ink">
              {t.nav.cta}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
