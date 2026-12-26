// Banner at the top of every inner page: kicker and title beside a framed photo.
export default function PageHeader({ title, subtitle, image }) {
  return (
    <section className="pb-16 pt-32 lg:pb-20 lg:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <p className="animate-rise mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-700">
            <span className="h-px w-10 bg-gold-400" />
            WM Music Entertainment
          </p>
          <h1 className="animate-rise font-display text-7xl leading-none tracking-wide text-ink sm:text-8xl lg:text-9xl" style={{ animationDelay: '.15s' }}>
            {title}
          </h1>
          <p className="animate-rise mt-6 max-w-2xl text-xl text-ink/70" style={{ animationDelay: '.3s' }}>{subtitle}</p>
        </div>
        <img src={image} alt="" className="animate-rise aspect-[16/10] w-full rounded-3xl object-cover" style={{ animationDelay: '.3s' }} />
      </div>
    </section>
  )
}
