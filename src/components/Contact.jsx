import { useState } from 'react'
import SectionHeading from './SectionHeading'
import { CONTACT_EMAIL, INSTAGRAM_URL } from '../content'

const input = 'w-full rounded-xl border border-ink/40 bg-white px-4 py-3 text-ink placeholder-ink/65 outline-none transition focus:border-gold-600 focus:ring-2 focus:ring-gold-400/40'

export const FORM_NAME = 'quote-request'

export default function Contact({ t, lang }) {
  const c = t.contact
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  // Netlify Forms: POST the fields (url-encoded) to the site root. The matching static form
  // in index.html lets Netlify detect the form and its fields at deploy time. Don't add data-netlify here:
  // Netlify would rewrite this form in the prerendered pages and React could no longer attach to it.
  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    data.set('language', lang)
    setStatus('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-20 bg-mist py-28 lg:py-36">
      <div className="gold-line absolute inset-x-0 top-0 h-px opacity-40" />
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <SectionHeading kicker={c.kicker} title={c.title} lead={c.lead} />
          <ul className="reveal mt-10 space-y-5 text-ink/75">
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/50 text-gold-700">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>
              </span>
              {c.info.location}
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/50 text-gold-700">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0-9.75 6.75L2.25 6.75" /></svg>
              </span>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-gold-700">{CONTACT_EMAIL}</a>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-500/50 text-gold-700">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" /></svg>
              </span>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:text-gold-700">{c.info.instagram}</a>
            </li>
          </ul>
        </div>

        <form name={FORM_NAME} method="POST" onSubmit={onSubmit} className="reveal rounded-3xl border border-ink/10 bg-white p-6 sm:p-10 lg:col-span-3">
          <input type="hidden" name="form-name" value={FORM_NAME} />
          <p className="hidden">
            <label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            <input required name="name" placeholder={c.fields.name} className={input} autoComplete="name" />
            <input required type="email" name="email" placeholder={c.fields.email} className={input} autoComplete="email" />
            <input name="phone" type="tel" placeholder={c.fields.phone} className={input} autoComplete="tel" />
            <input name="date" type="text" placeholder={c.fields.date} className={input} onFocus={(e) => (e.target.type = 'date')} />
            <select name="event" defaultValue="" required className={`${input} sm:col-span-2 [&>option]:bg-white`}>
              <option value="" disabled>{c.fields.event}</option>
              {c.eventTypes.map((o) => <option key={o}>{o}</option>)}
            </select>
            <textarea name="message" rows="5" placeholder={c.fields.message} className={`${input} sm:col-span-2`} />
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-6 w-full rounded-full bg-gradient-to-r from-gold-200 via-gold-400 to-gold-500 px-8 py-4 text-sm font-bold uppercase tracking-widest text-ink transition hover:brightness-110 disabled:opacity-60"
          >
            {status === 'sending' ? c.sending : c.submit}
          </button>
          <p aria-live="polite" className="mt-4 min-h-5 text-center text-sm">
            {status === 'sent' && <span className="text-gold-700">{c.sent}</span>}
            {status === 'error' && (
              <span className="text-red-700">
                {c.error} <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  )
}
