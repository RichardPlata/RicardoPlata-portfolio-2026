import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../config/siteConfig.js'
import '../styles/pages.css'

// Home: identity-first composition. The stage reserves space for the 3D object
// (Carnotaurus keychain). Replace <HeroObjectSlot /> with the 3D canvas when the model is ready.
function HeroObjectSlot() {
  const { t } = useTranslation()
  return <div className="home-object" role="img" aria-label={t('home.objectLabel')}>
    <span className="home-object-ring" aria-hidden="true" />
    <span className="home-object-tag" aria-hidden="true">
      <span className="home-object-kicker">3D</span>
      <span>{t('home.objectName')}</span>
      <span className="home-object-status">{t('home.objectStatus')}</span>
    </span>
  </div>
}

export default function Home() {
  const { t } = useTranslation()
  const { lang } = useParams()
  return <section className="home" aria-labelledby="home-title">
    <div className="home-aurora" aria-hidden="true"><span /><span /></div>
    <HeroObjectSlot />
    <div className="home-intro">
      <p className="home-eyebrow">{t('hero.location')} · {t('hero.availability')}</p>
      <h1 id="home-title">{siteConfig.brand}</h1>
      <p className="home-role">{t('home.role')}</p>
      <p className="home-text">{t('home.intro')}</p>
      <Link className="home-link" to={`/${lang}/works`}>{t('home.cta')} <span aria-hidden="true">→</span></Link>
    </div>
  </section>
}
