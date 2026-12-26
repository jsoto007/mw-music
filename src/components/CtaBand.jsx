import { Link } from 'react-router-dom'

export default function CtaBand({ t }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="reveal grid overflow-hidden rounded-3xl bg-gold-400 lg:grid-cols-5">
        <div className="p-8 sm:p-12 lg:col-span-3 lg:p-16">
          <h2 className="font-display text-5xl leading-none tracking-wide text-ink sm:text-7xl">{t.cta.title}</h2>
          <p className="mt-6 max-w-xl text-lg text-ink/85">{t.cta.body}</p>
          <Link to="/contact" className="mt-10 inline-flex rounded-full bg-ink px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-ink/85">
            {t.cta.button}
          </Link>
        </div>
        <img src="/images/stage-purple.jpg" alt="" className="h-64 w-full object-cover lg:col-span-2 lg:h-full" loading="lazy" />
      </div>
    </section>
  )
}
