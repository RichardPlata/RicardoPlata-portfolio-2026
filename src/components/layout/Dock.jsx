import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { HOME_WORKS_ID, homeWorksPath, scrollToSection } from '../../config/sections.js'
import { AboutIcon, ContactIcon, WorksIcon, WorksIconOpen } from './DockIcons.jsx'

// Works points to the projects section of the Home; About and Contact are pages.
// Works renders both folder icons; CSS shows the open one on hover, focus and when active.
const WorksIcons = () => <><WorksIcon /><WorksIconOpen /></>
const items = [
  { key: 'works', to: homeWorksPath, Icon: WorksIcons },
  { key: 'about', to: (lang) => `/${lang}/about`, Icon: AboutIcon },
  { key: 'contact', to: (lang) => `/${lang}/contact`, Icon: ContactIcon },
]

// On the Home only: true while the projects section is in the middle of the viewport.
function useHomeWorksInView(enabled) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    if (!enabled) return undefined
    const section = document.getElementById(HOME_WORKS_ID)
    if (!section || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '-45% 0px -45% 0px' })
    observer.observe(section)
    return () => observer.disconnect()
  }, [enabled])
  return enabled && inView
}

// Active state comes from one place:
// - Home: scroll position (Works is active while its section is in view, nothing otherwise)
// - Other pages: the route (case studies count as Works)
function activeKey(pathname, lang, homeWorksInView) {
  const rest = pathname.replace(new RegExp(`^/${lang}`), '').replace(/\/$/, '')
  if (rest === '') return homeWorksInView ? 'works' : null
  if (rest.startsWith('/work/')) return 'works'
  if (rest.startsWith('/about')) return 'about'
  if (rest.startsWith('/contact')) return 'contact'
  return null
}

export default function Dock() {
  const { t } = useTranslation()
  const { lang } = useParams()
  const { pathname } = useLocation()
  const isHome = pathname.replace(/\/$/, '') === `/${lang}`
  const homeWorksInView = useHomeWorksInView(isHome)
  const active = activeKey(pathname, lang, homeWorksInView)

  return <nav className="v2-dock" aria-label={t('navigation.label')}>
    <ul>
      {items.map(({ key, to, Icon }) => {
        const isActive = active === key
        const isCurrentPage = isActive && key !== 'works'
        // Already on the Home: scroll to the projects instead of navigating.
        const onClick = key === 'works' && isHome
          ? (event) => { if (scrollToSection(HOME_WORKS_ID)) event.preventDefault() }
          : undefined
        return <li key={key}>
          <Link to={to(lang)} onClick={onClick} className={`v2-dock-item v2-dock-item--${key} ${isActive ? 'is-active' : ''}`}
            aria-current={isCurrentPage ? 'page' : isActive ? 'true' : undefined}>
            <span className="v2-dock-key"><Icon /></span>
            <span className="v2-dock-label">{t(`navigation.${key}`)}</span>
          </Link>
        </li>
      })}
    </ul>
  </nav>
}
