import SectionHeading from './SectionHeading'

export default function Faq({ t }) {
  return (
    <section id="faq" className="scroll-mt-20 py-28 lg:py-36">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <SectionHeading kicker={t.faq.kicker} title={t.faq.title} />
        <dl className="mt-14 divide-y divide-ink/10 border-y border-ink/10">
          {t.faq.items.map((f) => (
            <div key={f.q} className="reveal grid gap-3 py-8 md:grid-cols-5 md:gap-10">
              <dt className="text-xl font-semibold text-ink md:col-span-2">{f.q}</dt>
              <dd className="leading-relaxed text-ink/70 md:col-span-3">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
