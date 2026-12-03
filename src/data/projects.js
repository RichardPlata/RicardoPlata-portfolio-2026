// The four featured projects, in display order. Used by the Works page and by
// "Up next" in case studies. Case study content lives in src/content/cases/.
// GU-QI and A+ Hardwood are not listed here; their legacy pages stay reachable by URL.
import { auraProjectsPoster, auraProjectsVideo, shine1 } from './mediaAssets.js'

export const professionalProjects = [
  {
    slug: 'financial-intelligence', title: 'Financial Intelligence', typeKey: 'types.productDesign', order: 1,
    disciplines: ['Product Design', 'Dashboard / Financial UX', 'Design System'],
    summary: {
      en: 'Designing a clearer financial experience for small businesses.',
      es: 'Diseñar una experiencia financiera más clara para pequeños negocios.',
    },
    media: null,
  },
  {
    slug: 'kokoro', title: 'Kokoro Cakes & Desserts', typeKey: 'types.brandEcommerce', order: 2,
    disciplines: ['Brand Identity', 'UX/UI Design', 'E-commerce / Ordering'],
    summary: {
      en: 'A digital bakery experience exploring Mexican and Japanese pastry.',
      es: 'Una experiencia digital de pastelería entre México y Japón.',
    },
    media: null,
  },
  {
    slug: 'shine-cleaning', title: 'Shine Cleaning', typeKey: 'types.webDesign', order: 3,
    disciplines: ['Website Design', 'UX/UI', 'Brand Identity'],
    summary: {
      en: 'A live website built around trust, care and simplicity.',
      es: 'Un sitio publicado construido sobre confianza, cuidado y simplicidad.',
    },
    media: { type: 'image', src: shine1, fit: 'contain' },
  },
  {
    slug: 'aura-drive', title: 'AURA Drive', typeKey: 'types.automotiveInterface', order: 4,
    disciplines: ['Automotive UX', 'HMI', '3D / Interactive'],
    summary: {
      en: 'An interactive 3D concept connecting a car with its digital cockpit.',
      es: 'Un concepto 3D interactivo que conecta un auto con su cabina digital.',
    },
    media: { type: 'video', src: auraProjectsVideo, poster: auraProjectsPoster },
  },
]
