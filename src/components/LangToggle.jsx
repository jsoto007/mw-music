import { useLang } from '../i18n'

const languages = [['en', 'English'], ['es', 'Español']]

// Manual override for visitors whose device language isn't the one they want to read in.
export default function LangToggle() {
  const { t, lang, setLang } = useLang()
  return (
    <div role="group" aria-label={t.ui.language} className="flex items-center rounded-full border border-ink/15 p-0.5 text-sm font-medium">
      {languages.map(([code, name]) => (
        <button
          key={code}
          lang={code}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-4 py-2 transition ${lang === code ? 'bg-gold-400 text-ink' : 'text-ink/70 hover:text-ink'}`}
        >
          {name}
        </button>
      ))}
    </div>
  )
}
