import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../config/siteConfig.js'
import { about } from '../content/about.js'
import '../styles/pages.css'

function Entries({ items }) {
  return <ol className="sheet-entries">{items.map((e) => <li key={e.title + e.place}>
    <div className="sheet-entry-head">
      <h3>{e.title}</h3>
      {e.period && <span>{e.period}</span>}
    </div>
    <p className="sheet-entry-place">{e.place}</p>
    {e.body && <p>{e.body}</p>}
  </li>)}</ol>
}

// About: a personal editorial sheet. Content lives in src/content/about.js and the locales.
export default function About() {
  const { t } = useTranslation()
  const { lang } = useParams()
  const copy = about[lang] || about.en
  const cv = lang === 'es' ? siteConfig.links.cv : siteConfig.links.resume
  useEffect(() => { document.title = `${t('aboutPage.title')} | ${siteConfig.brand}` }, [t])

  return <article className="sheet" aria-labelledby="about-title">
    <aside className="sheet-side">
      <figure className="sheet-portrait">
        <img src={siteConfig.profile.portrait} alt={t('about.portraitAlt', { name: 'Ricardo G. Plata' })} loading="eager" />
      </figure>
      <h1 id="about-title">Ricardo G. Plata</h1>
      <p className="sheet-role">{copy.role}</p>
      <p className="sheet-location">{copy.location}</p>
      {cv?.status === 'ready' && <a className="sheet-cv" href={cv.href} download>{t('aboutPage.download')} <span aria-hidden="true">↓</span></a>}
    </aside>

    <div className="sheet-main">
      <section aria-labelledby="sheet-profile">
        <h2 id="sheet-profile" className="sheet-label">{t('aboutPage.profile')}</h2>
        <div className="sheet-bio">{t('about.biography', { returnObjects: true }).slice(0, 3).map((p) => <p key={p}>{p}</p>)}</div>
      </section>
      <section aria-labelledby="sheet-experience">
        <h2 id="sheet-experience" className="sheet-label">{t('aboutPage.experience')}</h2>
        <Entries items={copy.experience} />
      </section>
      <div className="sheet-grid">
        <section aria-labelledby="sheet-education">
          <h2 id="sheet-education" className="sheet-label">{t('aboutPage.education')}</h2>
          <Entries items={copy.education} />
        </section>
        <section aria-labelledby="sheet-certifications">
          <h2 id="sheet-certifications" className="sheet-label">{t('aboutPage.certifications')}</h2>
          <Entries items={copy.certifications} />
        </section>
      </div>
      <div className="sheet-grid sheet-grid--3">
        {['skills', 'tools', 'languages'].map((group) => <section key={group} aria-labelledby={`sheet-${group}`}>
          <h2 id={`sheet-${group}`} className="sheet-label">{t(`aboutPage.${group}`)}</h2>
          <ul className="sheet-list">{copy[group].map((item) => <li key={item}>{item}</li>)}</ul>
        </section>)}
      </div>
    </div>
  </article>
}
