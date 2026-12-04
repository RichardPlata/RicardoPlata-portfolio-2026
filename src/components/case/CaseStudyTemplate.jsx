import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { professionalProjects } from '../../data/projects.js'
import { CaseBlock, CaseMedia } from './CaseBlocks.jsx'
import './CaseStudyTemplate.css'

const pad = (n) => String(n).padStart(2, '0')

// Chapter numbers start at 02: the cover is chapter 01 of the shared structure.
function useActiveChapter(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) setActive(visible[0].target.id)
    }, { rootMargin: '-30% 0px -60% 0px' })
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [ids])
  return active
}

function nextProjects(slug) {
  const ordered = [...professionalProjects].sort((a, b) => a.order - b.order)
  const start = ordered.findIndex((p) => p.slug === slug)
  const rotated = [...ordered.slice(start + 1), ...ordered.slice(0, Math.max(start, 0))]
  return rotated.filter((p) => !p.upcoming && p.slug !== slug).slice(0, 2)
}

// Chapter links scroll without adding history entries, so Back leaves the case study
// instead of stepping back through every chapter that was clicked.
function goToChapter(event, id) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
  const element = document.getElementById(id)
  if (!element) return
  event.preventDefault()
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(history.state, '', `#${id}`)
}

export default function CaseStudyTemplate({ study, lang }) {
  const { t } = useTranslation()
  const { t: tp } = useTranslation('projects')
  const copy = study[lang]
  const { cover, chapters } = copy
  const [ids] = useState(() => chapters.map((c) => c.id))
  const active = useActiveChapter(ids)
  const upNext = nextProjects(study.slug)
  const indexRef = useRef(null)

  // Keep the active chapter visible in the index when it scrolls horizontally (mobile).
  useEffect(() => {
    const list = indexRef.current
    const link = list?.querySelector('[aria-current="true"]')
    if (!list || !link || list.scrollWidth <= list.clientWidth) return
    list.scrollTo({ left: link.parentElement.offsetLeft - list.clientWidth / 2 + link.offsetWidth / 2, behavior: 'smooth' })
  }, [active])

  return <div className="cs" style={{ '--cs-accent': study.accent }}>
    <header className="cs-cover" data-case-reveal>
      <p className="cs-label cs-cover-label">{cover.label}</p>
      <h1>{study.title}</h1>
      <p className="cs-cover-subtitle">{cover.subtitle}</p>
      <ul className="cs-tags cs-cover-tags" aria-label={t('caseStudy.tags')}>{cover.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      {cover.cta && <a className="cs-action cs-cover-cta" href={cover.cta.href} target="_blank" rel="noopener noreferrer">{cover.cta.label} <span aria-hidden="true">↗</span></a>}
    </header>

    <div className="cs-cover-media"><CaseMedia item={cover.media} priority /></div>

    <section className="cs-intro" aria-label={t('caseStudy.projectInfo')} data-case-reveal>
      <p className="cs-intro-text">{cover.intro}</p>
      <dl className="cs-meta">{cover.meta.map((m) => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}</dl>
    </section>

    <nav className="cs-index" aria-label={t('caseStudy.onThisPage')}>
      <ol ref={indexRef}>{chapters.map((c, i) => <li key={c.id}>
        <a href={`#${c.id}`} onClick={(event) => goToChapter(event, c.id)} aria-current={active === c.id ? 'true' : undefined}>
          <span aria-hidden="true">{pad(i + 2)}</span>{c.nav}
        </a>
      </li>)}</ol>
    </nav>

    {chapters.map((chapter, i) => <section key={chapter.id} id={chapter.id} className="cs-chapter" aria-labelledby={`${chapter.id}-title`} data-case-reveal>
      <header className="cs-chapter-header">
        <p className="cs-label">
          <span className="cs-chapter-number">{pad(i + 2)}</span> {chapter.eyebrow}
          {chapter.status && <span className={`cs-status cs-status--${chapter.status}`}>{t(`caseStudy.status.${chapter.status}`)}</span>}
        </p>
        <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
      </header>
      <div className="cs-chapter-body">
        {chapter.blocks.map((block, j) => <CaseBlock key={`${chapter.id}-${j}`} block={block} />)}
      </div>
    </section>)}

    {upNext.length > 0 && <section className="cs-next" aria-labelledby="cs-next-title">
      <h2 id="cs-next-title" className="cs-label">{t('caseStudy.upNext')}</h2>
      <ul>{upNext.map((p) => <li key={p.slug}>
        <Link to={`/${lang}/work/${p.slug}`}>
          <span className="cs-next-title">{p.title}</span>
          <span className="cs-next-type">{tp(p.typeKey)}</span>
          <span className="cs-next-arrow" aria-hidden="true">↗</span>
        </Link>
      </li>)}</ul>
    </section>}
  </div>
}
