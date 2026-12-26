import { Link } from 'react-router-dom'
import { INSTAGRAM_URL, PROTOTYPE_OWNER } from '../content'
import LangToggle from './LangToggle'

export default function Footer({ t }) {
  return (
    <footer className="border-t border-ink/10 bg-mist py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center lg:px-8">
        <img src="/images/logo.jpg" alt="WM Music Entertainment" className="h-36 w-auto rounded-2xl" loading="lazy" />
        <p className="font-display text-2xl tracking-wider text-gold-gradient">{t.footer.slogan}</p>
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-ink/65">
          {[['/about', t.nav.about], ['/services', t.nav.services], ['/portfolio', t.nav.portfolio], ['/contact', t.nav.contact]].map(([to, label]) => (
            <Link key={to} to={to} className="hover:text-gold-700">{label}</Link>
          ))}
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:text-gold-700">Instagram</a>
        </nav>
        <LangToggle />
        <p className="text-xs text-ink/65" suppressHydrationWarning>© {new Date().getFullYear()} WM Music Entertainment Corp. · Bronx, New York. {t.footer.rights}</p>
        {/* data-nosnippet: keep this notice out of search result snippets. */}
        <p className="text-[11px] text-ink/65" suppressHydrationWarning><span data-nosnippet="">{t.footer.prototype} {new Date().getFullYear()} {PROTOTYPE_OWNER}. {t.footer.prototypeTerms}</span></p>
      </div>
    </footer>
  )
}
