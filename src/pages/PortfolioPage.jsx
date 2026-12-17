import { useLang, usePageMeta } from '../i18n'
import PageHeader from '../components/PageHeader'
import VideoGrid from '../components/VideoGrid'
import Portfolio from '../components/Portfolio'
import Marquee from '../components/Marquee'
import CtaBand from '../components/CtaBand'

export default function PortfolioPage() {
  const { t, lang } = useLang()
  usePageMeta('portfolio')
  const p = t.portfolioPage
  return (
    <>
      <PageHeader title={p.title} subtitle={p.subtitle} image="/images/stage-red-flames.jpg" />
      <Marquee t={t} />
      <VideoGrid t={t} lang={lang} />
      <Portfolio t={t} lang={lang} kicker={t.portfolio.kicker} title={p.photosTitle} lead={t.portfolio.lead} />
      <CtaBand t={t} />
    </>
  )
}
