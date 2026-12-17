import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

export default function Hero({ t }) {
  const videoRef = useRef(null)

  // Load the smaller file on phones and skip the video for reduced-motion users.
  useEffect(() => {
    const v = videoRef.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    v.src = window.innerWidth < 768 ? '/video/hero-mobile.mp4' : '/video/hero.mp4'
    v.play().catch(() => {})
  }, [])

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
      {/* Background concert video (muted, looping). Falls back to the poster image. */}
      <div className="absolute inset-0 -z-20 overflow-hidden bg-ink">
        <video
          ref={videoRef}
          className="h-full w-full scale-105 object-cover"
          poster="/images/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </div>
      {/* Overlays: darken, vignette and fade to page */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/45 to-ink/25" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,transparent_20%,rgba(7,7,7,.7)_80%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      <div className="absolute inset-y-0 left-0 -z-10 w-2/3 bg-gradient-to-r from-ink/70 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-6 pb-20 pt-40 lg:px-8 lg:pb-28">
        <div className="max-w-5xl">
          <p className="animate-rise mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300" style={{ animationDelay: '.1s' }}>
            <span className="h-px w-10 bg-gold-400" />
            {t.hero.eyebrow}
          </p>
          <h1 className="animate-rise font-display text-6xl leading-[0.9] tracking-wide sm:text-7xl lg:text-[7rem] xl:text-[7.5rem]" style={{ animationDelay: '.25s' }}>
            <span className="block text-silver-gradient">{t.hero.title[0]}</span>
            <span className="block text-silver-gradient">{t.hero.title[1]}</span>
            <span className="mt-2 block text-gold-gradient">{t.hero.titleAccent}</span>
          </h1>
          <p className="animate-rise mt-8 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl" style={{ animationDelay: '.45s' }}>
            {t.hero.lead}
          </p>
          <div className="animate-rise mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: '.6s' }}>
            <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-200 via-gold-400 to-gold-500 px-8 py-4 text-sm font-bold uppercase tracking-widest text-ink shadow-xl shadow-gold-500/25 transition hover:brightness-110">
              {t.hero.primary}
              <svg className="h-4 w-4 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>
            </Link>
            <Link to="/portfolio" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white backdrop-blur-sm transition hover:border-gold-300 hover:text-gold-200">
              {t.hero.secondary}
            </Link>
          </div>
        </div>

        {/* Stats strip */}
        <dl className="animate-rise mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md lg:grid-cols-4" style={{ animationDelay: '.8s' }}>
          {t.stats.map((s) => (
            <div key={s.label} className="bg-ink/60 px-6 py-6">
              <dt className="text-xs uppercase tracking-widest text-white/55">{s.label}</dt>
              <dd className="mt-2 font-display text-4xl tracking-wide text-gold-gradient sm:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Equalizer scroll cue */}
      <a href="#about" className="absolute bottom-6 right-6 hidden items-end gap-1 lg:flex" aria-label={t.hero.scroll}>
        {[0, 0.2, 0.4, 0.1, 0.3].map((d, i) => (
          <span key={i} className="eq-bar block h-6 w-1 rounded-full bg-gold-400/80" style={{ animationDelay: `${d}s` }} />
        ))}
      </a>
    </section>
  )
}
