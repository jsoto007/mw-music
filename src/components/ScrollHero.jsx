import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
import { heroClips, storyFrames } from '../content'
import { getLenis } from '../smoothScroll'

// Scroll-driven hero. The section is several screens tall with a sticky viewport inside:
//  1. Intro: large framed video (crossfading between clips) with the headline and CTAs.
//  2. As you scroll, the video shrinks into a framed card and the story begins.
//  3. Three panels (Live / Sound / Tour) swap in with a big word, a label, a caption and new footage.
const INTRO_END = 0.22 // share of the scroll used to shrink the video into the card
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))

// Browser-only values: `fallback` is used in the prerendered HTML, then React re-renders with the real one.
const noSubscribe = () => () => {}
const useBrowserValue = (read, fallback) => useSyncExternalStore(noSubscribe, read, () => fallback)
const readReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
let narrow // decided once, so resizing doesn't swap the video files
const readNarrow = () => (narrow ??= window.innerWidth < 768)

export default function ScrollHero({ t }) {
  const sectionRef = useRef(null)
  const frameRef = useRef(null)
  const innerRef = useRef(null)
  const storyVideoRefs = useRef({})
  const introRef = useRef(null)
  const decorRef = useRef(null)
  const videoRefs = useRef([])
  const [panel, setPanel] = useState(-1) // -1 = intro, 0..2 = story panels
  const [clip, setClip] = useState(0)
  const [started, setStarted] = useState(false) // start loading story media once the user scrolls
  const hydrated = useBrowserValue(() => true, false) // no video is requested before we know the screen size
  const reduced = useBrowserValue(readReduced, false)
  const mobile = useBrowserValue(readNarrow, false)
  const panels = t.story.panels

  // Scroll progress drives the shrink and the active panel. Only compositor-friendly properties
  // (transform, opacity) change per frame, layout is measured once (and on resize), and React
  // state is only touched when the panel actually changes.
  useEffect(() => {
    let top = 0, height = 1, vw = 1, vh = 1, fw = 1, fh = 1, shift = 0, last = { panel: -2, started: false, pe: '' }
    const measure = () => {
      const el = sectionRef.current
      if (!el) return
      top = el.getBoundingClientRect().top + window.scrollY
      height = el.offsetHeight
      vw = window.innerWidth
      vh = window.innerHeight
      // The frame sits below the navbar; `shift` recenters it in the viewport as it shrinks.
      const f = frameRef.current
      fw = f.offsetWidth
      fh = f.offsetHeight
      shift = vh / 2 - (f.offsetTop + fh / 2)
    }
    const update = (y = window.scrollY) => {
      const p = clamp((y - top) / (height - vh))
      const s = reduced ? (p > 0.02 ? 1 : 0) : clamp(p / INTRO_END)
      const e = 1 - Math.pow(1 - s, 3) // ease-out

      // Card size at the end of the shrink. The frame is scaled down (and its content scaled back
      // up by the inverse) instead of animating clip-path, so the browser never repaints the video.
      const cw = Math.min(vw * (mobile ? 0.72 : 0.38), 560)
      const ch = Math.min(vh * 0.66, cw * 1.25)
      const sx = 1 - (1 - cw / fw) * e
      const sy = 1 - (1 - ch / fh) * e
      if (frameRef.current) frameRef.current.style.transform = `translate3d(0, ${shift * e}px, 0) scale3d(${sx}, ${sy}, 1)`
      if (innerRef.current) innerRef.current.style.transform = `scale3d(${1 / sx}, ${1 / sy}, 1)`
      if (introRef.current) {
        introRef.current.style.opacity = String(1 - clamp(s * 2.2))
        introRef.current.style.transform = `translate3d(0, ${-60 * s}px, 0)`
        const pe = s > 0.3 ? 'none' : 'auto'
        if (pe !== last.pe) introRef.current.style.pointerEvents = last.pe = pe
      }
      if (decorRef.current) decorRef.current.style.opacity = String(e)

      if (p > 0.01 && !last.started) setStarted((last.started = true))
      const story = (p - INTRO_END) / (1 - INTRO_END)
      const next = s < 0.98 ? -1 : Math.min(2, Math.floor(clamp(story, 0, 0.999) * 3))
      if (next !== last.panel) setPanel((last.panel = next))
    }

    measure()
    update()
    // With Lenis, update inside its animation frame (no one-frame lag); otherwise on native scroll.
    const lenis = getLenis()
    const onLenis = ({ scroll }) => update(scroll)
    const onScroll = () => update()
    if (lenis) lenis.on('scroll', onLenis)
    else window.addEventListener('scroll', onScroll, { passive: true })
    const onResize = () => { measure(); update() }
    window.addEventListener('resize', onResize)
    const ro = new ResizeObserver(onResize)
    if (sectionRef.current) ro.observe(sectionRef.current)
    return () => {
      if (lenis) lenis.off('scroll', onLenis)
      else window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      ro.disconnect()
    }
  }, [reduced, mobile])

  // Hero clip rotation: play the active clip, advance when it ends (or after a safety timeout).
  // The hero is hidden from panel 2 on, so pause it there to save decoding work while scrolling.
  const heroVisible = panel <= 0
  useEffect(() => {
    if (reduced || !hydrated) return
    videoRefs.current.forEach((v, i) => {
      if (!v) return
      if (i === clip && heroVisible) { v.play().catch(() => {}) } else v.pause()
    })
    if (!heroVisible) return
    const id = setTimeout(() => setClip((c) => (c + 1) % heroClips.length), (heroClips[clip].seconds + 2) * 1000)
    return () => clearTimeout(id)
  }, [clip, reduced, heroVisible, hydrated])
  // Restart a clip from the beginning when it becomes the active one.
  useEffect(() => {
    const v = videoRefs.current[clip]
    if (v) v.currentTime = 0
  }, [clip])

  // Only the story videos on screen play; the rest stay paused.
  useEffect(() => {
    Object.entries(storyVideoRefs.current).forEach(([key, v]) => {
      if (!v) return
      if (!reduced && started && Number(key.split('-')[0]) + 1 === panel) v.play().catch(() => {})
      else v.pause()
    })
  }, [panel, started, reduced])
  const nextClip = () => setClip((c) => (c + 1) % heroClips.length)
  const loadClip = (i) => hydrated && !reduced && (i === clip || i === (clip + 1) % heroClips.length)

  const inStory = panel >= 0

  return (
    <section ref={sectionRef} id="top" className="relative h-[420vh]" aria-label={t.ui.intro}>
      <div className="sticky top-0 h-svh overflow-hidden bg-paper">
        {/* Decorative gold ellipses behind the story (fade in as the video shrinks) */}
        <div ref={decorRef} className="pointer-events-none absolute inset-0 opacity-0" aria-hidden="true">
          <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            {[18, 28, 38, 48].map((r, i) => (
              <ellipse key={r} cx={i % 2 ? 62 : 38} cy="50" rx={r + 12} ry={r * 0.55} fill="none" stroke="#b98a22" strokeOpacity=".4" strokeWidth=".12" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(217,169,58,.16),transparent_60%)]" />
        </div>

        {/* The hero video. Scaling the frame shrinks it into the panel-1 card. */}
        <div
          ref={frameRef}
          className={`absolute inset-x-3 bottom-3 top-20 overflow-hidden rounded-3xl bg-ink transition-opacity duration-700 will-change-transform md:inset-x-5 md:bottom-5 ${panel > 0 ? 'opacity-0' : 'opacity-100'}`}
        >
          <div ref={innerRef} className="absolute inset-0 will-change-transform">
          {heroClips.map((c, i) => (
            <video
              key={c.src}
              ref={(el) => (videoRefs.current[i] = el)}
              src={loadClip(i) ? (mobile ? c.mobile : c.src) : undefined}
              poster={c.poster}
              muted
              playsInline
              preload={loadClip(i) ? 'auto' : 'none'}
              onEnded={i === clip ? nextClip : undefined}
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === clip ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
          {/* Layers between video and text: warm gold tint, dot screen, film grain, then a scrim. */}
          {/* Blend modes over moving video are costly on phones, so phones get a plain tint and no grain. */}
          <div className="absolute inset-0 bg-gold-600/15 md:bg-gold-600/25 md:mix-blend-color" />
          <div className="video-dots absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute -inset-[10%] hidden overflow-hidden md:block"><div className="video-grain absolute inset-0 opacity-25" /></div>
          <div className={`absolute inset-0 bg-ink transition-opacity duration-700 ${inStory ? 'opacity-15' : 'opacity-45'}`} />
          <div className={`absolute inset-0 transition-opacity duration-700 bg-[radial-gradient(ellipse_at_center,rgba(7,7,7,.55)_0%,rgba(7,7,7,.2)_45%,rgba(7,7,7,.85)_100%)] ${inStory ? 'opacity-0' : 'opacity-100'}`} />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/90 to-transparent" />
          </div>
        </div>

        {/* Story panels 2 and 3: two offset frames each */}
        {storyFrames.map((frames, pi) => {
          const on = panel === pi + 1
          return frames.map((f, fi) => (
            <div
              key={`${pi}-${fi}`}
              className={`absolute overflow-hidden rounded-[4px] shadow-2xl shadow-ink/30 transition-[opacity,transform] duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] ${
                fi === 0
                  ? 'left-[6%] top-[14%] h-[38vh] w-[52vw] md:left-[14%] md:top-[14%] md:h-[64vh] md:w-[26vw]'
                  : 'right-[6%] top-[46%] h-[34vh] w-[48vw] md:right-[15%] md:top-[23%] md:h-[58vh] md:w-[24vw]'
              } ${on ? 'translate-y-0 opacity-100' : fi === 0 ? 'translate-y-16 opacity-0' : '-translate-y-16 opacity-0'}`}
              style={{ transitionDelay: on ? `${fi * 120}ms` : '0ms' }}
              aria-hidden="true"
            >
              {f.video ? (
                <>
                  <video ref={(el) => (storyVideoRefs.current[`${pi}-${fi}`] = el)} src={started && !reduced ? f.video : undefined} poster={f.poster} muted loop playsInline preload="none" className="h-full w-full object-cover" />
                  <div className="video-dots absolute inset-0 opacity-40" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                </>
              ) : (
                <img src={f.image} alt="" loading="lazy" className="h-full w-full object-cover" />
              )}
            </div>
          ))
        })}

        {/* Big word, label and counter for the active panel */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-live="polite">
          {panels.map((p, pi) => (
            <div key={p.word} className="absolute inset-x-0 flex items-center justify-center">
              <span
                className={`absolute left-6 hidden font-serif text-3xl italic text-ink/85 transition-[opacity,transform] duration-700 xl:block ${panel === pi ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'}`}
              >
                {p.label}
              </span>
              <h2 className={`font-display text-[22vw] leading-none tracking-wide md:text-[13vw] ${pi === 0 ? 'text-white [text-shadow:0_4px_30px_rgba(0,0,0,.45)]' : 'text-gold-500'}`} aria-hidden={panel !== pi}>
                {[...p.word].map((ch, ci) => (
                  <span
                    key={ci}
                    className={`inline-block transition-[opacity,transform] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] ${panel === pi ? 'translate-y-0 opacity-100' : 'translate-y-[40%] opacity-0'}`}
                    style={{ transitionDelay: panel === pi ? `${ci * 60}ms` : '0ms' }}
                  >
                    {ch}
                  </span>
                ))}
              </h2>
              <span className={`absolute right-6 hidden text-sm tracking-[0.3em] text-ink/70 transition-opacity duration-700 lg:block lg:right-10 ${panel === pi ? 'opacity-100' : 'opacity-0'}`}>
                0{pi + 1} / 0{panels.length}
              </span>
            </div>
          ))}
        </div>

        {/* Caption under the frames */}
        <div className="pointer-events-none absolute inset-x-6 bottom-14 text-center md:bottom-24">
          {panels.map((p, pi) => (
            <p key={p.word} className={`absolute inset-x-0 text-xs font-medium uppercase tracking-[0.25em] text-ink/80 transition-[opacity,transform] duration-700 sm:text-sm ${panel === pi ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}>
              {p.caption}
            </p>
          ))}
        </div>

        {/* Bottom-left tagline and panel progress */}
        <div className={`absolute bottom-8 left-6 hidden text-[11px] xl:block uppercase tracking-[0.3em] text-ink/65 transition-opacity duration-700 lg:left-10 ${inStory ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-gold-700">{t.story.tagline[0]}</p>
          <p className="mt-1">{t.story.tagline[1]}</p>
          <div className="mt-4 flex gap-2">
            {panels.map((p, pi) => (
              <span key={p.word} className={`h-px transition-all duration-500 ${panel === pi ? 'w-12 bg-gold-500' : 'w-5 bg-ink/30'}`} />
            ))}
          </div>
        </div>

        {/* Intro: headline and CTAs over the full-screen video */}
        <div ref={introRef} className="absolute inset-x-3 bottom-3 top-20 flex will-change-[opacity,transform] flex-col items-center justify-center px-6 text-center">
          <p className="animate-rise mb-4 text-[11px] font-semibold uppercase tracking-[0.3em] sm:mb-6 sm:text-xs sm:tracking-[0.35em] text-gold-300" style={{ animationDelay: '.1s' }}>
            {t.hero.eyebrow}
          </p>
          <h1 className="animate-rise font-display text-5xl leading-[0.92] tracking-wide sm:text-7xl lg:text-[6.5rem] xl:text-[7.5rem]" style={{ animationDelay: '.25s' }}>
            <span className="block text-silver-gradient">{t.hero.title[0]} {t.hero.title[1]}</span>
            <span className="mt-1 block font-serif text-4xl normal-case italic tracking-normal text-gold-200 sm:text-6xl lg:text-7xl">{t.hero.titleAccent}</span>
          </h1>
          <span className="animate-rise mt-5 h-px sm:mt-7 w-20 bg-gold-400/70" style={{ animationDelay: '.4s' }} />
          <p className="animate-rise mt-5 max-w-2xl text-sm leading-relaxed text-white/80 sm:mt-7 sm:text-lg" style={{ animationDelay: '.45s' }}>
            {t.hero.lead}
          </p>
          <div className="animate-rise mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4" style={{ animationDelay: '.6s' }}>
            <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-200 via-gold-400 to-gold-500 px-7 py-3 text-xs sm:px-8 sm:py-4 sm:text-sm font-bold uppercase tracking-widest text-ink shadow-xl shadow-gold-500/25 transition hover:brightness-110">
              {t.hero.primary}
              <svg className="h-4 w-4 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>
            </Link>
            <Link to="/portfolio" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-ink/30 px-7 py-3 text-xs sm:px-8 sm:py-4 sm:text-sm font-bold uppercase tracking-widest text-white transition hover:border-gold-300 hover:text-gold-200">
              {t.hero.secondary}
            </Link>
          </div>

          {/* Clip indicators, then a scroll cue where the screen is tall enough for it */}
          {!reduced && (
            <div className="mt-4 flex gap-2 sm:mt-6">
              {heroClips.map((c, i) => (
                <button key={c.src} onClick={() => setClip(i)} aria-label={`${t.ui.video} ${i + 1}`} aria-current={i === clip} className="py-2.5">
                  <span className="block h-0.5 w-8 overflow-hidden rounded-full bg-white/20">
                    <span
                      key={i === clip ? `on-${clip}` : 'off'}
                      className={`block h-full bg-gold-400 ${i === clip ? 'hero-progress' : 'w-0'}`}
                      style={i === clip ? { animationDuration: `${c.seconds}s` } : undefined}
                    />
                  </span>
                </button>
              ))}
            </div>
          )}
          <div className="absolute bottom-6 hidden flex-col items-center gap-3 md:[@media(min-height:860px)]:flex">
            <span className="text-[11px] uppercase tracking-[0.35em] text-white/60">{t.hero.scroll}</span>
            <span className="h-8 w-px overflow-hidden bg-white/15"><span className="scroll-line block h-1/2 w-full bg-gold-300" /></span>
          </div>
        </div>
      </div>
    </section>
  )
}
