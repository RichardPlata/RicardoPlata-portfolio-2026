import { NavLink, useLocation, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

// Provisional icons (simple inline SVG). Replace the paths with the final icon set later.
const icons = {
  works: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
  about: <><circle cx="12" cy="8" r="3.75" /><path d="M4.5 20c.9-3.9 3.9-6 7.5-6s6.6 2.1 7.5 6" /></>,
  contact: <><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="m3.8 7 8.2 6 8.2-6" /></>,
}

export default function Dock() {
  const { t } = useTranslation()
  const { lang } = useParams()
  const { pathname } = useLocation()
  const items = [
    { key: 'works', to: `/${lang}/works`, active: pathname.startsWith(`/${lang}/works`) || pathname.startsWith(`/${lang}/work/`) },
    { key: 'about', to: `/${lang}/about` },
    { key: 'contact', to: `/${lang}/contact` },
  ]

  return <nav className="v2-dock" aria-label={t('navigation.label')}>
    <ul>
      {items.map((item) => <li key={item.key}>
        <NavLink to={item.to} className={({ isActive }) => `v2-dock-item ${(item.active ?? isActive) ? 'is-active' : ''}`}
          aria-current={(item.active ?? pathname === item.to) ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{icons[item.key]}</svg>
          <span className="v2-dock-label">{t(`navigation.${item.key}`)}</span>
        </NavLink>
      </li>)}
    </ul>
  </nav>
}
