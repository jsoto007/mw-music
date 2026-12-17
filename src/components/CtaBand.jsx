import { Link } from 'react-router-dom'

export default function CtaBand({ t }) {
  return (
    <section className="relative isolate overflow-hidden py-28">
      <img src="/images/stage-purple.jpg" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 -z-10 bg-ink/80" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/40 to-ink" />
      <div className="reveal mx-auto max-w-4xl px-6 text-center">
        <h2 className="font-display text-5xl leading-none tracking-wide text-gold-gradient sm:text-7xl">{t.cta.title}</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">{t.cta.body}</p>
        <Link to="/contact" className="mt-10 inline-flex rounded-full bg-gradient-to-r from-gold-200 via-gold-400 to-gold-500 px-8 py-4 text-sm font-bold uppercase tracking-widest text-ink shadow-xl shadow-gold-500/25 transition hover:brightness-110">
          {t.cta.button}
        </Link>
      </div>
    </section>
  )
}
