import SectionHeading from './SectionHeading'
import MoreLink from './MoreLink'

// `preview` shows a shorter version with a link to the About page.
export default function About({ t, preview }) {
  const a = t.about
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden py-28 lg:py-36">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        <div className="reveal relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10">
            <img src="/images/founder-teleprompter.jpg" alt="Wilfredo Medina operating the teleprompter during a live show" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-8 -right-4 w-56 overflow-hidden rounded-2xl border border-gold-400/30 shadow-2xl shadow-black sm:-right-8 sm:w-64">
            <img src="/images/console-lighting.jpg" alt="Lighting console on tour" className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </div>
          <div className="absolute -left-3 top-8 h-24 w-1 rounded-full bg-gradient-to-b from-gold-300 to-transparent" />
        </div>

        <div>
          <SectionHeading kicker={a.kicker} title={a.title} />
          <div className="reveal mt-8 space-y-5 text-lg leading-relaxed text-white/70">
            {(preview ? a.body.slice(0, 2) : a.body).map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <figure className="reveal mt-10 border-l-2 border-gold-400 pl-6">
            <blockquote className="font-serif text-3xl italic leading-snug text-gold-200">“{a.quote}”</blockquote>
            <figcaption className="mt-4 text-sm">
              <span className="font-semibold text-white">{a.name}</span>
              <span className="text-white/50"> · {a.role}</span>
            </figcaption>
          </figure>
          {preview && <div className="reveal mt-10"><MoreLink to="/about">{t.more.about}</MoreLink></div>}
        </div>
      </div>
    </section>
  )
}
