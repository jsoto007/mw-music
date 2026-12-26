export default function StatsBand({ t }) {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 lg:grid-cols-4">
        {t.stats.map((s) => (
          <div key={s.label} className="bg-white px-6 py-8 text-center">
            <dd className="font-display text-5xl tracking-wide text-gold-gradient sm:text-6xl">{s.value}</dd>
            <dt className="mt-2 text-xs uppercase tracking-widest text-ink/65">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  )
}
