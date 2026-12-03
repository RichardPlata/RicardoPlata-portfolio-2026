// Ids shared between pages and the Dock (scroll-aware active state).
export const HOME_WORKS_ID = 'selected-work'

// Path to the Works section of the Home, e.g. /es#selected-work
export const homeWorksPath = (lang) => `/${lang}#${HOME_WORKS_ID}`

// Smooth scroll to a section (instant when the visitor prefers reduced motion).
export function scrollToSection(id) {
  const element = document.getElementById(id)
  if (!element) return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  return true
}
