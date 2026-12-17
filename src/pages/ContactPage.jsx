import { useLang, usePageMeta } from '../i18n'
import PageHeader from '../components/PageHeader'
import Contact from '../components/Contact'

export default function ContactPage() {
  const { t, lang } = useLang()
  usePageMeta('contact')
  return (
    <>
      <PageHeader title={t.contactPage.title} subtitle={t.contactPage.subtitle} image="/images/console-lighting.jpg" />
      <Contact t={t} lang={lang} />
    </>
  )
}
