import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../config/siteConfig.js'
import WorksDesk from '../components/works/WorksDesk.jsx'
import '../styles/pages.css'

// Works: the four projects as folders laid out on a desk.
export default function Works() {
  const { t } = useTranslation()
  useEffect(() => { document.title = `${t('works.title')} | ${siteConfig.brand}` }, [t])
  return <section className="works" aria-labelledby="works-title">
    <header className="page-heading">
      <p className="page-eyebrow">{t('works.eyebrow')}</p>
      <h1 id="works-title">{t('works.title')}</h1>
      <p className="page-lead">{t('works.lead')}</p>
    </header>
    <WorksDesk />
  </section>
}
