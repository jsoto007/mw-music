import { useLang, usePagePath } from '../i18n'
import { localPath } from '../paths'

const languages = [['en', 'English'], ['es', 'Español']]

// Manual override for visitors whose device language isn't the one they want to read in.
// Plain links to the same page in each language, so crawlers can follow them too.
export default function LangToggle() {
  const { t, lang } = useLang()
  const path = usePagePath()
  return (
    <div role="group" aria-label={t.ui.language} className="flex items-center rounded-full border border-ink/15 p-0.5 text-sm font-medium">
      {languages.map(([code, name]) => (
        <a
          key={code}
          href={localPath(code, path)}
          lang={code}
          hrefLang={code}
          onClick={() => sessionStorage.setItem('lang', code)}
          aria-current={lang === code ? 'true' : undefined}
          className={`rounded-full px-4 py-2 transition ${lang === code ? 'bg-gold-400 text-ink' : 'text-ink/70 hover:text-ink'}`}
        >
          {name}
        </a>
      ))}
    </div>
  )
}
