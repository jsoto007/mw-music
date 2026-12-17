import { useState } from 'react'
import SectionHeading from './SectionHeading'
import { CONTACT_EMAIL, INSTAGRAM_URL } from '../content'

const input = 'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder-white/35 outline-none transition focus:border-gold-400/60 focus:bg-white/[0.05]'

export default function Contact({ t }) {
  const c = t.contact
  const [sent, setSent] = useState(false)

  // No backend yet: open the visitor's email client with the request pre-filled.
  const onSubmit = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    const body = Object.entries(d).map(([k, v]) => `${c.fields[k] || k}: ${v}`).join('\n')
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Quote request: ${d.event || ''}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section id="contact" className="relative scroll-mt-20 bg-coal py-28 lg:py-36">
      <div className="gold-line absolute inset-x-0 top-0 h-px opacity-40" />
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <SectionHeading kicker={c.kicker} title={c.title} lead={c.lead} />
          <ul className="reveal mt-10 space-y-5 text-white/75">
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/30 text-gold-300">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>
              </span>
              {c.info.location}
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/30 text-gold-300">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0-9.75 6.75L2.25 6.75" /></svg>
              </span>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-gold-300">{CONTACT_EMAIL}</a>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/30 text-gold-300">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" /></svg>
              </span>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:text-gold-300">{c.info.instagram}</a>
            </li>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="reveal rounded-3xl border border-white/10 bg-ink/60 p-6 sm:p-10 lg:col-span-3">
          <div className="grid gap-5 sm:grid-cols-2">
            <input required name="name" placeholder={c.fields.name} className={input} autoComplete="name" />
            <input required type="email" name="email" placeholder={c.fields.email} className={input} autoComplete="email" />
            <input name="phone" type="tel" placeholder={c.fields.phone} className={input} autoComplete="tel" />
            <input name="date" type="text" placeholder={c.fields.date} className={input} onFocus={(e) => (e.target.type = 'date')} />
            <select name="event" defaultValue="" required className={`${input} sm:col-span-2 [&>option]:bg-coal`}>
              <option value="" disabled>{c.fields.event}</option>
              {c.eventTypes.map((o) => <option key={o}>{o}</option>)}
            </select>
            <textarea name="message" rows="5" placeholder={c.fields.message} className={`${input} sm:col-span-2`} />
          </div>
          <button type="submit" className="mt-6 w-full rounded-full bg-gradient-to-r from-gold-200 via-gold-400 to-gold-500 px-8 py-4 text-sm font-bold uppercase tracking-widest text-ink transition hover:brightness-110">
            {c.submit}
          </button>
          {sent && <p className="mt-4 text-center text-sm text-gold-200">{c.sent}</p>}
        </form>
      </div>
    </section>
  )
}
