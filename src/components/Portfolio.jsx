import { useEffect, useState } from 'react'
import SectionHeading from './SectionHeading'
import { gallery } from '../content'

export default function Portfolio({ t }) {
  const p = t.portfolio
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((a) => (a + 1) % gallery.length)
      if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + gallery.length) % gallery.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <section id="portfolio" className="scroll-mt-20 py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading kicker={p.kicker} title={p.title} lead={p.lead} />
        <div className="mt-16 grid auto-rows-[220px] grid-flow-dense grid-cols-2 gap-4 md:grid-cols-4">
          {gallery.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setActive(i)}
              className={`reveal group relative overflow-hidden rounded-2xl border border-white/10 ${img.span || ''}`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent opacity-0 transition group-hover:opacity-100" />
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <img src={gallery[active].src} alt={gallery[active].alt} className="max-h-[88vh] max-w-full rounded-xl object-contain" onClick={(e) => e.stopPropagation()} />
          <button className="absolute right-5 top-5 text-3xl text-white/70 hover:text-white" aria-label="Close">×</button>
          <button className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-4xl text-white/60 hover:text-gold-300" aria-label="Previous"
            onClick={(e) => { e.stopPropagation(); setActive((active - 1 + gallery.length) % gallery.length) }}>‹</button>
          <button className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-4xl text-white/60 hover:text-gold-300" aria-label="Next"
            onClick={(e) => { e.stopPropagation(); setActive((active + 1) % gallery.length) }}>›</button>
        </div>
      )}
    </section>
  )
}
