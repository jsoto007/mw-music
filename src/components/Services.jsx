import SectionHeading from './SectionHeading'
import MoreLink from './MoreLink'

const icons = [
  // stage / production
  <path key="0" d="M3 20h18M5 20V9l7-5 7 5v11M9 20v-5h6v5" />,
  // audio
  <path key="1" d="M9 9v6m3-9v12m3-8v4M6 11v2m12-2v2" />,
  // teleprompter
  <path key="2" d="M4 5h16v10H4zM8 19h8M12 15v4M7 9h10M7 12h6" />,
  // touring
  <path key="3" d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
  // consulting
  <path key="4" d="M12 3v2m0 14v2M5.6 5.6l1.4 1.4m10 10 1.4 1.4M3 12h2m14 0h2M5.6 18.4 7 17m10-10 1.4-1.4M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />,
]

export default function Services({ t, preview }) {
  const s = t.services
  return (
    <section id="services" className="relative scroll-mt-20 bg-coal py-28 lg:py-36">
      <div className="gold-line absolute inset-x-0 top-0 h-px opacity-40" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading kicker={s.kicker} title={s.title} lead={s.lead} center />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {s.items.map((item, i) => (
            <article
              key={item.title}
              className={`reveal group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-8 transition duration-500 hover:-translate-y-1 hover:border-gold-400/40 ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold-400/0 blur-2xl transition duration-500 group-hover:bg-gold-400/15" />
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-400/30 bg-gold-400/10 text-gold-300">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{icons[i]}</svg>
              </div>
              <p className="mt-6 font-display text-sm tracking-[0.25em] text-white/35">0{i + 1}</p>
              <h3 className="mt-1 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-white/60">{item.body}</p>
            </article>
          ))}
        </div>
        {preview && <div className="reveal mt-12 text-center"><MoreLink to="/services">{t.more.services}</MoreLink></div>}
      </div>
    </section>
  )
}
