import { useEffect, useState } from 'react'
import SectionHeading from './SectionHeading'
import MoreLink from './MoreLink'
import { gallery } from '../content'

// Photo grid with a lightbox. On the home page (`preview`) it shows the first few photos;
// on the Portfolio page it shows everything with category filters.
export default function Portfolio({ t, lang, preview, kicker, title, lead }) {
  const p = t.portfolio
  const [active, setActive] = useState(null)
  const [filter, setFilter] = useState('all')
  const items = preview ? gallery.slice(0, 8) : gallery.filter((g) => filter === 'all' || g.cat === filter)
  const filters = t.portfolioPage.filters

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((a) => (a + 1) % items.length)
      if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, items.length])

  return (
    <section id="portfolio" className={`scroll-mt-20 ${preview ? 'py-28 lg:py-36' : 'pb-28 pt-8 lg:pb-36'}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading kicker={kicker ?? p.kicker} title={title ?? p.title} lead={lead ?? p.lead} />
        {!preview && (
          <div className="mt-10 flex flex-wrap gap-2" role="tablist">
            {Object.entries(filters).map(([key, label]) => (
              <button
                key={key}
                role="tab"
                aria-selected={filter === key}
                onClick={() => setFilter(key)}
                className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${filter === key ? 'border-gold-400 bg-gold-400 text-ink' : 'border-white/15 text-white/70 hover:border-gold-400/60 hover:text-white'}`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
        <div className="mt-12 grid auto-rows-[220px] grid-flow-dense grid-cols-2 gap-4 md:grid-cols-4">
          {items.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setActive(i)}
              className={`reveal is-visible group relative overflow-hidden rounded-2xl border border-white/10 ${img.span || ''}`}
            >
              <img src={img.src} alt={img.alt[lang]} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent opacity-0 transition group-hover:opacity-100" />
            </button>
          ))}
        </div>
        {preview && <div className="reveal mt-12"><MoreLink to="/portfolio">{t.more.portfolio}</MoreLink></div>}
      </div>

      {active !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <img src={items[active].src} alt={items[active].alt[lang]} className="max-h-[88vh] max-w-full rounded-xl object-contain" onClick={(e) => e.stopPropagation()} />
          <button className="absolute right-5 top-5 text-3xl text-white/70 hover:text-white" aria-label={t.ui.close}>×</button>
          <button className="absolute left-4 top-1/2 -translate-y-1/2 p-3 text-4xl text-white/60 hover:text-gold-300" aria-label={t.ui.prev}
            onClick={(e) => { e.stopPropagation(); setActive((active - 1 + items.length) % items.length) }}>‹</button>
          <button className="absolute right-4 top-1/2 -translate-y-1/2 p-3 text-4xl text-white/60 hover:text-gold-300" aria-label={t.ui.next}
            onClick={(e) => { e.stopPropagation(); setActive((active + 1) % items.length) }}>›</button>
        </div>
      )}
    </section>
  )
}
