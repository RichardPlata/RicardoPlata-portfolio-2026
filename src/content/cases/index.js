// Case studies built with the shared block-based template (src/components/case).
// A slug listed here takes over its route /{lang}/work/{slug}; other slugs keep
// rendering the legacy template from src/data/caseStudies.js.
import financialIntelligence from './financial-intelligence.js'

export const cases = {
  [financialIntelligence.slug]: financialIntelligence,
}
