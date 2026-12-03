// Selected Work shown on the home, in display order.
// Only these four projects are featured. GU-QI and A+ Hardwood keep their
// case study pages (src/data/caseStudies.js) reachable by URL but are not listed here.
// `upcoming: true` renders a non-linked card marked "In progress" until the
// approved demo, media and case study content are provided.
import { auraProjectsVideo, kokoroProjects, shineProjectsVideo } from './mediaAssets.js'

export const professionalProjects = [
  // Case study: src/content/cases/financial-intelligence.js (media and demo URL pending).
  { slug: 'financial-intelligence', title: 'Financial Intelligence', typeKey: 'types.productDesign', layoutVariant: 'lead', order: 1 },
  // Pending: demo URL and new media without cake customization; case study copy to be rewritten.
  { slug: 'kokoro', title: 'Kokoro Bake Studio', typeKey: 'types.brandEcommerce', layoutVariant: 'support', order: 2, image: kokoroProjects, upcoming: true },
  { slug: 'shine-cleaning', title: 'Shine Cleaning', typeKey: 'types.webDesign', layoutVariant: 'support', order: 3, video: shineProjectsVideo },
  { slug: 'aura-drive', title: 'AURA Drive', typeKey: 'types.automotiveInterface', layoutVariant: 'wide', order: 4, video: auraProjectsVideo },
]
