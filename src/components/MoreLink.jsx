import { Link } from 'react-router-dom'

export default function MoreLink({ to, children }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-gold-300 transition hover:text-gold-200">
      {children}
      <svg className="h-4 w-4 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>
    </Link>
  )
}
