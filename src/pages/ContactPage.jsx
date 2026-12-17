import { useLang } from '../i18n'
import PageHeader from '../components/PageHeader'
import Contact from '../components/Contact'

export default function ContactPage() {
  const { t } = useLang()
  return (
    <>
      <PageHeader title={t.contactPage.title} subtitle={t.contactPage.subtitle} image="/images/console-lighting.jpg" />
      <Contact t={t} />
    </>
  )
}
