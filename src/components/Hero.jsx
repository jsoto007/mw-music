import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { heroClips } from '../content'

export default function Hero({ t }) {
  const [active, setActive] = useState(0)
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [mobile] = useState(() => window.innerWidth < 768)
  const refs = useRef([])

  // Play the active clip from the start; pause the others. Each clip advances to the next when it ends.
  useEffect(() => {
    if (reduced) return
    refs.current.forEach((v, i) => {
      if (!v) return
      if (i === active) {
        v.currentTime = 0
        v.play().catch(() => {})
      } else {
        v.pause()
      }
    })
  }, [active, reduced])

  // Safety net: move on even if a clip stalls or autoplay is blocked.
  useEffect(() => {
    if (reduced) return
    const id = setTimeout(() => setActive((a) => (a + 1) % heroClips.length), (heroClips[active].seconds + 3) * 1000)
    return () => clearTimeout(id)
  }, [active, reduced])

  const next = () => setActive((a) => (a + 1) % heroClips.length)
  // Only download the clip on screen and the one after it.
  const shouldLoad = (i) => !reduced && (i === active || i === (active + 1) % heroClips.length)

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
      {/* Background: concert clips that crossfade from one to the next. */}
      <div className="absolute inset-0 -z-20 overflow-hidden bg-ink">
        {heroClips.map((clip, i) => (
          <video
            key={clip.src}
            ref={(el) => (refs.current[i] = el)}
            src={shouldLoad(i) ? (mobile ? clip.mobile : clip.src) : undefined}
            poster={clip.poster}
            muted
            playsInline
            preload={shouldLoad(i) ? 'auto' : 'none'}
            onEnded={i === active ? next : undefined}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full scale-105 object-cover transition-opacity duration-[1500ms] ease-in-out ${i === active ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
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

      {/* Clip indicators: show which clip is playing; click to jump to one. */}
      {!reduced && (
        <div className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 gap-2 lg:flex">
          {heroClips.map((clip, i) => (
            <button
              key={clip.src}
              onClick={() => setActive(i)}
              aria-label={`Video ${i + 1}`}
              aria-current={i === active}
              className="group h-6 py-2.5"
            >
              <span className="block h-1 w-10 overflow-hidden rounded-full bg-white/20">
                <span
                  key={i === active ? `on-${active}` : 'off'}
                  className={`block h-full rounded-full bg-gold-400 ${i === active ? 'hero-progress' : 'w-0'}`}
                  style={i === active ? { animationDuration: `${clip.seconds}s` } : undefined}
                />
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Equalizer scroll cue */}
      <a href="#about" className="absolute bottom-6 right-6 hidden items-end gap-1 lg:flex" aria-label={t.hero.scroll}>
        {[0, 0.2, 0.4, 0.1, 0.3].map((d, i) => (
          <span key={i} className="eq-bar block h-6 w-1 rounded-full bg-gold-400/80" style={{ animationDelay: `${d}s` }} />
        ))}
      </a>
    </section>
  )
}
