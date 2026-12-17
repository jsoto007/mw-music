export default function SectionHeading({ kicker, title, lead, center }) {
  return (
    <div className={`reveal max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300`}>
        <span className="h-px w-8 bg-gold-400" />
        {kicker}
        {center && <span className="h-px w-8 bg-gold-400" />}
      </p>
      <h2 className="font-display text-5xl leading-none tracking-wide text-silver-gradient sm:text-6xl lg:text-7xl">{title}</h2>
      {lead && <p className="mt-6 text-lg leading-relaxed text-white/65">{lead}</p>}
    </div>
  )
}
