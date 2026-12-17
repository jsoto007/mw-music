export default function StatsBand({ t }) {
  return (
    <section className="relative bg-ink py-16">
      <dl className="reveal mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
        {t.stats.map((s) => (
          <div key={s.label} className="bg-ink px-6 py-8 text-center">
            <dd className="font-display text-5xl tracking-wide text-gold-gradient sm:text-6xl">{s.value}</dd>
            <dt className="mt-2 text-xs uppercase tracking-widest text-white/55">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  )
}
