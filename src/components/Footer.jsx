import { INSTAGRAM_URL } from '../content'

export default function Footer({ t }) {
  return (
    <footer className="border-t border-white/5 bg-ink py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center lg:px-8">
        <img src="/images/logo.jpg" alt="WM Music Entertainment" className="h-24 w-auto mix-blend-lighten" loading="lazy" />
        <p className="font-display text-2xl tracking-wider text-gold-gradient">{t.footer.slogan}</p>
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="text-sm text-white/55 hover:text-gold-300">Instagram</a>
        <p className="text-xs text-white/35">© {new Date().getFullYear()} WM Music Entertainment Corp. · Bronx, New York. {t.footer.rights}</p>
      </div>
    </footer>
  )
}
