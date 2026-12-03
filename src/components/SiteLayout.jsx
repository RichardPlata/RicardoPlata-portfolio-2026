import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Outlet, useLocation } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig.js'
import SiteHeader from './layout/SiteHeader.jsx'
import Dock from './layout/Dock.jsx'
import './layout/SiteLayout.css'
import './PageTransition.css'

// Portfolio V2 shell: header (wordmark + ES/EN), page content, minimal footer, floating dock.
export default function SiteLayout() {
  const { t } = useTranslation()
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    let restored = false
    try {
      const saved = JSON.parse(sessionStorage.getItem('ricardo-portfolio-scroll-restore') || 'null')
      if (saved?.path === pathname.replace(/^\/[^/]+/, '') && typeof saved.y === 'number') {
        sessionStorage.removeItem('ricardo-portfolio-scroll-restore')
        requestAnimationFrame(() => window.scrollTo({ top: saved.y, left: 0, behavior: 'instant' }))
        restored = true
      }
    } catch {
      // Ignore unavailable session storage.
    }
    if (!restored) window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="v2-shell">
      <a className="skip-link" href="#main-content">{t('skip')}</a>
      <SiteHeader />
      <main key={pathname} id="main-content" className="v2-main page-transition" tabIndex={-1}><Outlet /></main>
      <footer className="v2-footer">
        <p>© {new Date().getFullYear()} {siteConfig.brand}</p>
        <p>{t('footer.location')}</p>
      </footer>
      <Dock />
    </div>
  )
}
