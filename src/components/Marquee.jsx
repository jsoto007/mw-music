import { artists } from '../content'

export default function Marquee({ t }) {
  const row = [...artists, ...artists, ...artists]
  return (
    <section className="relative border-y border-white/5 bg-coal py-8" aria-label={t.marquee}>
      <p className="mb-5 text-center text-[11px] font-semibold uppercase tracking-[0.35em] text-white/45">{t.marquee}</p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="animate-marquee flex w-max items-center gap-14">
          {[...row, ...row].map((a, i) => (
            <span key={i} className="flex items-center gap-14 whitespace-nowrap font-display text-3xl tracking-wider text-white/60 sm:text-4xl">
              {a}
              <span className="text-gold-400">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
