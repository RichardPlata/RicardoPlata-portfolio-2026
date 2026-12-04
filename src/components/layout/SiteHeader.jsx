import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../../config/siteConfig.js'
import isotype from '../../assets/brand/isotipo-color.svg'

const scrollKey = 'ricardo-portfolio-scroll-restore'

// Wordmark (home link) + ES/EN switch. Main navigation lives in the bottom Dock.
// Theme toggle can be added here later (see src/theme/theme.js).
export default function SiteHeader() {
  const { t } = useTranslation()
  const { lang } = useParams()
  const { pathname, search, hash } = useLocation()
  const navigate = useNavigate()

  // Already on the Home (e.g. scrolled down to Works): go back to the top instead of doing nothing.
  const goHome = (event) => {
    if (pathname !== `/${lang}`) return
    event.preventDefault()
    if (hash) navigate(`/${lang}`, { replace: true, state: { smoothTop: true } })
    else window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  const languageTarget = (language) => ({ pathname: pathname.replace(/^\/[^/]+/, `/${language}`), search, hash })
  const preserveScroll = () => {
    try {
      sessionStorage.setItem(scrollKey, JSON.stringify({ path: pathname.replace(/^\/[^/]+/, ''), y: window.scrollY, x: window.scrollX }))
    } catch {
      // Storage unavailable: the language still changes.
    }
  }

  return <header className="v2-header">
    <Link className="v2-wordmark" to={`/${lang}`} onClick={goHome} aria-label={t('navigation.home')}>
      {/* Brand isotype. Other versions (claro, oscuro, negativo) live in src/assets/brand/. */}
      <img className="v2-wordmark-mark" src={isotype} alt="" width="226" height="254" />
      <span>{siteConfig.brand}</span>
    </Link>
    <nav className="v2-language" aria-label={t('language.label')}>
      <Link to={languageTarget('es')} onClick={preserveScroll} lang="es" hrefLang="es" aria-label={t('language.spanish')} aria-current={lang === 'es' ? 'true' : undefined}>ES</Link>
      <Link to={languageTarget('en')} onClick={preserveScroll} lang="en" hrefLang="en" aria-label={t('language.english')} aria-current={lang === 'en' ? 'true' : undefined}>EN</Link>
    </nav>
  </header>
}
