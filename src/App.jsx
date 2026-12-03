import { Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import LanguageLayout from './components/LanguageLayout.jsx'
import LegacyProjectRedirect from './components/LegacyProjectRedirect.jsx'
import Home from './pages/Home.jsx'
import { homeWorksPath } from './config/sections.js'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import CaseStudy from './pages/CaseStudy.jsx'
import NotFound from './pages/NotFound.jsx'

// Routes: /{lang} Home (projects at #selected-work) · /{lang}/about · /{lang}/contact · /{lang}/work/{slug}
// /{lang}/works is kept as a redirect to the projects section of the Home.
function WorksRedirect() {
  const { lang } = useParams()
  return <Navigate to={homeWorksPath(lang)} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p role="status">Loading…</p>}>
        <Routes>
          <Route path="/" element={<Navigate to="/en" replace />} />
          <Route path="/projects/:slug" element={<LegacyProjectRedirect />} />
          <Route path="/:lang" element={<LanguageLayout />}>
            <Route index element={<Home />} />
            <Route path="works" element={<WorksRedirect />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="work/:slug" element={<CaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
