import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { professionalProjects } from '../../data/projects.js'
import LazyVideo from '../LazyVideo.jsx'

function WorkMedia({ project }) {
  const { t } = useTranslation()
  const media = project.media
  if (media?.type === 'video') return <LazyVideo src={media.src} className="work-media-video" ariaLabel={project.title} rootMargin="300px" />
  if (media?.type === 'image') return <img className={media.fit === 'contain' ? 'is-contained' : ''} src={media.src} alt="" loading="lazy" decoding="async" />
  return <span className="work-media-pending">
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="4.5" width="17" height="15" rx="2" /><path d="m3.5 16 5-5 4 4 3-3 5 5" /><circle cx="15.5" cy="9" r="1.5" /></svg>
    <small>{t('works.mediaPending')}</small>
  </span>
}

// The four featured projects as folders on a desk. Used on the Home and the Works page.
export default function WorksDesk() {
  const { t } = useTranslation()
  const { lang } = useParams()
  const projects = [...professionalProjects].sort((a, b) => a.order - b.order)
  return <ol className="works-desk">
    {projects.map((project, i) => <li key={project.slug} className={`work-folder work-folder--${i + 1}`}>
      <Link to={`/${lang}/work/${project.slug}`} className="work-folder-link">
        <span className="work-folder-tab"><span>{String(i + 1).padStart(2, '0')}</span>{project.disciplines[0]}</span>
        <span className="work-folder-body">
          <span className="work-media"><WorkMedia project={project} /></span>
          <span className="work-info">
            <span className="work-title">{project.title}</span>
            <span className="work-summary">{project.summary[lang]}</span>
            <span className="work-disciplines">{project.disciplines.map((d) => <span key={d}>{d}</span>)}</span>
            <span className="work-open">{t('works.open')} <span aria-hidden="true">→</span></span>
          </span>
        </span>
      </Link>
    </li>)}
  </ol>
}
