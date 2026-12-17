import { useRef, useState } from 'react'
import SectionHeading from './SectionHeading'
import { videos } from '../content'

function VideoCard({ v, lang, t }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)

  const play = () => {
    setPlaying(true)
    requestAnimationFrame(() => ref.current?.play())
  }

  return (
    <figure className={`reveal group relative overflow-hidden rounded-3xl border border-white/10 bg-coal ${v.full ? 'aspect-video md:col-span-3 md:aspect-auto md:h-[520px]' : v.wide ? 'aspect-video md:col-span-2 md:aspect-auto md:h-[440px]' : 'aspect-[4/5] md:aspect-auto md:h-[440px]'}`}>
      <video
        ref={ref}
        src={v.src}
        poster={v.poster}
        preload="none"
        playsInline
        controls={playing}
        className="h-full w-full object-cover"
        onEnded={() => setPlaying(false)}
      />
      {!playing && (
        <button onClick={play} className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" aria-label={`${t.ui.play}: ${v.title[lang]}`}>
          <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold-300/60 bg-ink/40 backdrop-blur transition duration-300 group-hover:scale-110 group-hover:bg-gold-400">
            <svg className="ml-1 h-8 w-8 text-gold-200 transition group-hover:text-ink" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" /></svg>
          </span>
          <figcaption className="absolute bottom-6 left-6 font-display text-3xl tracking-wide text-white">{v.title[lang]}</figcaption>
        </button>
      )}
    </figure>
  )
}

export default function VideoGrid({ t, lang }) {
  const p = t.portfolioPage
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading kicker={t.portfolio.kicker} title={p.videosTitle} lead={p.videosLead} />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {videos.map((v) => <VideoCard key={v.src} v={v} lang={lang} t={t} />)}
        </div>
      </div>
    </section>
  )
}
