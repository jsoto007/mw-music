import { useLang } from '../i18n'
import { gallery, serviceImages } from '../content'
import PageHeader from '../components/PageHeader'
import SectionHeading from '../components/SectionHeading'
import Faq from '../components/Faq'
import CtaBand from '../components/CtaBand'

export default function ServicesPage() {
  const { t, lang } = useLang()
  const s = t.services
  const sp = t.servicesPage
  return (
    <>
      <PageHeader title={sp.title} subtitle={sp.subtitle} image="/images/stage-blue-flames.jpg" />

      {/* One alternating block per service */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl space-y-24 px-6 lg:space-y-32 lg:px-8">
          <SectionHeading kicker={s.kicker} title={s.title} lead={s.lead} />
          {s.items.map((item, i) => (
            <article key={item.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <div className={`reveal overflow-hidden rounded-3xl border border-ink/10 ${i % 2 ? 'lg:order-2' : ''}`}>
                <img src={serviceImages[i]} alt={gallery.find((g) => g.src === serviceImages[i])?.alt[lang] ?? ''} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-105" />
              </div>
              <div className="reveal">
                <p className="font-display text-7xl leading-none text-gold-gradient">0{i + 1}</p>
                <h2 className="mt-4 font-display text-4xl tracking-wide text-ink sm:text-5xl">{item.title}</h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/65">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-mist py-28 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading kicker={s.kicker} title={sp.processTitle} center />
          <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sp.process.map((step, i) => (
              <li key={step.title} className="reveal relative rounded-3xl border border-ink/10 bg-white p-8" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-gold-200 to-gold-500 font-display text-2xl text-ink">{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/65">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq t={t} />
      <CtaBand t={t} />
    </>
  )
}
