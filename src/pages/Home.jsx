import { Component, lazy, Suspense, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../config/siteConfig.js'
import '../styles/pages.css'

// The 3D scene loads in its own chunk, so the rest of the site stays light.
const KeychainScene = lazy(() => import('../components/three/KeychainScene.jsx'))

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')))
  } catch {
    return false
  }
}

// If the 3D scene fails for any reason, the static placeholder stays on screen.
class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}

function StaticObject() {
  return <>
    <span className="home-object-ring" aria-hidden="true" />
    <span className="home-object-tag" aria-hidden="true"><span className="home-object-kicker">3D</span></span>
  </>
}

// Stage for the identity object. Currently a base keychain; the Carnotaurus replaces it later.
function HeroObject() {
  const { t } = useTranslation()
  const [canRender] = useState(supportsWebGL)
  const [animate] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  return <figure className="home-object" role="img" aria-label={t('home.objectLabel')}>
    {canRender
      ? <SceneBoundary fallback={<StaticObject />}>
        <Suspense fallback={<StaticObject />}><KeychainScene animate={animate} /></Suspense>
      </SceneBoundary>
      : <StaticObject />}
    <figcaption className="home-object-caption" aria-hidden="true">{t('home.objectStatus')}</figcaption>
  </figure>
}

export default function Home() {
  const { t } = useTranslation()
  const { lang } = useParams()
  return <section className="home" aria-labelledby="home-title">
    <div className="home-aurora" aria-hidden="true"><span /><span /></div>
    <HeroObject />
    <div className="home-intro">
      <p className="home-eyebrow">{t('hero.location')} · {t('hero.availability')}</p>
      <h1 id="home-title">{siteConfig.brand}</h1>
      <p className="home-role">{t('home.role')}</p>
      <p className="home-text">{t('home.intro')}</p>
      <Link className="home-link" to={`/${lang}/works`}>{t('home.cta')} <span aria-hidden="true">→</span></Link>
    </div>
  </section>
}
