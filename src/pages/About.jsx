import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../config/siteConfig.js'
import { about } from '../content/about.js'
import '../styles/pages.css'

// About: a short personal introduction. Copy lives in src/content/about.js;
// the résumé (EN) or CV (ES) opens in a new tab as a secondary action.
export default function About() {
  const { t } = useTranslation()
  const { lang } = useParams()
  const copy = about[lang] || about.en
  const cv = lang === 'es' ? siteConfig.links.cv : siteConfig.links.resume
  useEffect(() => { document.title = `${t('aboutPage.title')} | ${siteConfig.brand}` }, [t])

  return <article className="about" aria-labelledby="about-title">
    <header className="about-intro">
      <div className="about-intro-copy">
        <p className="page-eyebrow">{copy.label}</p>
        <h1 id="about-title">{copy.title}</h1>
        <p className="about-lead">{copy.intro}</p>
      </div>
      <figure className="about-portrait">
        <img src={siteConfig.profile.portrait} alt={copy.portraitAlt} loading="eager" decoding="async" />
      </figure>
    </header>

    <section className="about-story" aria-labelledby="about-story-title">
      <h2 id="about-story-title" className="page-eyebrow">{copy.story.label}</h2>
      <div className="about-story-body">{copy.story.body.map((p) => <p key={p}>{p}</p>)}</div>
    </section>

    <section className="about-explore" aria-labelledby="about-explore-title">
      <h2 id="about-explore-title" className="page-eyebrow">{copy.explore.label}</h2>
      <ol>{copy.explore.items.map((item, i) => <li key={item.title}>
        <span className="about-explore-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
        <h3>{item.title}</h3>
        <p>{item.body}</p>
      </li>)}</ol>
    </section>

    <footer className="about-closing">
      <p>{copy.closing}</p>
      <div className="about-actions">
        <Link className="about-action about-action--primary" to={`/${lang}/contact`}>{copy.contact} <span aria-hidden="true">→</span></Link>
        {cv?.status === 'ready' && <a className="about-action" href={cv.href} target="_blank" rel="noopener noreferrer">{copy.resume} <span aria-hidden="true">↗</span></a>}
      </div>
    </footer>
  </article>
}
