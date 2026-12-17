import { useLang, usePageMeta } from '../i18n'
import MoreLink from '../components/MoreLink'

export default function NotFound() {
  const { t } = useLang()
  usePageMeta('notFound')
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 pt-24 text-center">
      <p className="font-display text-[10rem] leading-none text-gold-gradient">404</p>
      <h1 className="mt-2 font-display text-5xl tracking-wide text-silver-gradient">{t.notFound.title}</h1>
      <p className="mt-4 text-white/60">{t.notFound.body}</p>
      <div className="mt-8"><MoreLink to="/">{t.notFound.back}</MoreLink></div>
    </section>
  )
}
