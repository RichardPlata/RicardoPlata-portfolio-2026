// Case studies built with the shared block-based template (src/components/case).
// A slug listed here takes over its route /{lang}/work/{slug}; other slugs (GU-QI,
// A+ Hardwood) keep rendering the legacy template from src/data/caseStudies.js.
import financialIntelligence from './financial-intelligence.js'
import kokoro from './kokoro.js'
import shineCleaning from './shine-cleaning.js'
import auraDrive from './aura-drive.js'

export const cases = Object.fromEntries(
  [financialIntelligence, kokoro, shineCleaning, auraDrive].map((study) => [study.slug, study]),
)
