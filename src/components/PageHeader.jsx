// Banner at the top of every inner page: photo background, kicker and title.
export default function PageHeader({ title, subtitle, image }) {
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-44 lg:pb-28 lg:pt-52">
      <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-ink/75" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/30 to-ink/60" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="animate-rise mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
          <span className="h-px w-10 bg-gold-400" />
          WM Music Entertainment
        </p>
        <h1 className="animate-rise font-display text-7xl leading-none tracking-wide text-silver-gradient sm:text-8xl lg:text-9xl" style={{ animationDelay: '.15s' }}>
          {title}
        </h1>
        <p className="animate-rise mt-6 max-w-2xl text-xl text-white/70" style={{ animationDelay: '.3s' }}>{subtitle}</p>
      </div>
    </section>
  )
}
