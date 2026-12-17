import { useLang, usePageMeta } from '../i18n'
import PageHeader from '../components/PageHeader'
import About from '../components/About'
import Marquee from '../components/Marquee'
import SectionHeading from '../components/SectionHeading'
import CtaBand from '../components/CtaBand'

export default function AboutPage() {
  const { t } = useLang()
  usePageMeta('about')
  const a = t.aboutPage
  return (
    <>
      <PageHeader title={a.title} subtitle={a.subtitle} image="/images/crew-romeo-tour.jpg" />
      <About t={t} />
      <Marquee t={t} />

      {/* Career timeline */}
      <section className="py-28 lg:py-36">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <SectionHeading kicker={t.about.kicker} title={a.timelineTitle} center />
          <ol className="relative mt-16 space-y-12 border-l border-gold-400/30 pl-8 sm:pl-12">
            {a.timeline.map((item) => (
              <li key={item.title} className="reveal relative">
                <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-gold-300 bg-ink shadow-[0_0_20px_rgba(217,169,58,.6)] sm:-left-[57px]" />
                <p className="font-display text-3xl tracking-wide text-gold-gradient">{item.year}</p>
                <h3 className="mt-1 text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-white/65">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="bg-coal py-28 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading kicker={t.about.kicker} title={a.valuesTitle} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => (
              <div key={v.title} className="reveal bg-coal p-8" style={{ transitionDelay: `${i * 80}ms` }}>
                <p className="font-display text-5xl text-gold-gradient">0{i + 1}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-white/60">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand t={t} />
    </>
  )
}
