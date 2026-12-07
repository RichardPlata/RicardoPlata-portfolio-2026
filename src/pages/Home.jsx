import { Component, lazy, Suspense, useCallback, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../config/siteConfig.js'
import WorksDesk from '../components/works/WorksDesk.jsx'
import DinoActions from '../components/three/DinoActions.jsx'
import { HOME_WORKS_ID, homeWorksPath, scrollToSection } from '../config/sections.js'
import '../styles/pages.css'

// The 3D scene loads in its own chunk, so the rest of the site stays light.
const DinoScene = lazy(() => import('../components/three/DinoScene.jsx'))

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

// Stage for the Carnotaurus (components/three/Carnotaurus.jsx) and its action buttons.
// The buttons appear once the model has loaded; without WebGL the static placeholder stays.
function HeroObject() {
  const { t } = useTranslation()
  const [canRender] = useState(supportsWebGL)
  const [animate] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [status, setStatus] = useState(null) // null until loaded, then 'idle' | 'busy' | 'resting'
  const [command, setCommand] = useState(null)
  const send = useCallback((name) => setCommand((prev) => ({ name, id: (prev?.id || 0) + 1 })), [])
  const pet = useCallback(() => send('pet'), [send])
  return <figure className="home-object">
    <div className="home-object-stage" role="img" aria-label={t('home.objectLabel')}>
      {canRender
        ? <SceneBoundary fallback={<StaticObject />}>
          <Suspense fallback={<StaticObject />}><DinoScene command={command} animate={animate} onStatus={setStatus} onPet={pet} /></Suspense>
        </SceneBoundary>
        : <StaticObject />}
    </div>
    {canRender && status && <DinoActions status={status} onAction={send} />}
  </figure>
}

export default function Home() {
  const { t } = useTranslation()
  const { lang } = useParams()
  return <>
    <section className="home" aria-labelledby="home-title">
      <div className="home-aurora" aria-hidden="true"><span /><span /><span /><span /></div>
      <div className="home-intro">
        <p className="home-eyebrow">{t('hero.location')} · {t('hero.availability')}</p>
        <h1 id="home-title">{siteConfig.brand}</h1>
        <p className="home-role">{t('home.role')}</p>
        <p className="home-text">{t('home.intro')}</p>
        <Link className="home-link" to={homeWorksPath(lang)} onClick={(event) => { if (scrollToSection(HOME_WORKS_ID)) event.preventDefault() }}>{t('home.cta')} <span aria-hidden="true">→</span></Link>
      </div>
      <HeroObject />
    </section>

    <section id={HOME_WORKS_ID} className="home-works" aria-labelledby="home-works-title">
      <header className="home-works-heading">
        <p className="page-eyebrow">{t('works.eyebrow')}</p>
        <h2 id="home-works-title">{t('works.lead')}</h2>
      </header>
      <WorksDesk />
    </section>
  </>
}
