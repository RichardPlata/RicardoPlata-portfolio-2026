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
  const { pathname, hash, state } = useLocation()

  useEffect(() => {
    if (hash) {
      // Arriving at a section (e.g. /es#selected-work): wait for the page to render, then jump to it.
      const id = decodeURIComponent(hash.slice(1))
      const frame = requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' })))
      return () => cancelAnimationFrame(frame)
    }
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
    if (!restored) {
      const smooth = state?.smoothTop && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: 0, left: 0, behavior: smooth ? 'smooth' : 'instant' })
    }
    // `state` is read only when the path or hash changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash])

  return (
    <div className="v2-shell">
      <a className="skip-link" href="#main-content">{t('skip')}</a>
      <SiteHeader />
      <main key={pathname} id="main-content" className="v2-main page-transition" tabIndex={-1}><Outlet /></main>
      <footer className="v2-footer">
        <p>© {new Date().getFullYear()} {siteConfig.brand} · {t('footer.location')}</p>
        {/* Nugget, the Carnotaurus, was made by Ricardo's friend Tomoe_512 (see docs/CREDITS.md). */}
        <p className="v2-footer-credit">
          {t('footer.dinoCredit')} <a href="https://www.artstation.com/tomoe_512" target="_blank" rel="noopener noreferrer">Tomoe_512</a>
        </p>
        {/* Required attribution for the CC BY 4.0 meat model the Carnotaurus eats (see docs/CREDITS.md). */}
        <p className="v2-footer-credit">
          {t('footer.modelCredit')} <a href="https://sketchfab.com/3d-models/voxel-meat-37411eb003d74182a29707f724bc3a16" target="_blank" rel="noopener noreferrer">“Voxel Meat”</a> · Voxels · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
        </p>
      </footer>
      <Dock />
    </div>
  )
}
