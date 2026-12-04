// The four featured projects, in display order. Used by the Works page and by
// "Up next" in case studies. Case study content lives in src/content/cases/.
// GU-QI and A+ Hardwood are not listed here; their legacy pages stay reachable by URL.
import { auraMedia, financialMedia, kokoroMedia, shineMedia } from './portfolioMedia.js'

// Card visuals are compositions of real screenshots (see components/media/Composition.jsx).
// Cards never load a 3D app or a video.

export const professionalProjects = [
  {
    slug: 'financial-intelligence', title: 'Financial Intelligence', typeKey: 'types.productDesign', order: 1,
    disciplines: {
      en: ['Product Design', 'Dashboard / Financial UX', 'Design System'],
      es: ['Diseño de producto', 'Dashboard / UX financiera', 'Sistema de diseño'],
    },
    summary: {
      en: 'Designing a clearer financial experience for small businesses.',
      es: 'Diseñar una experiencia financiera más clara para pequeños negocios.',
    },
    media: { type: 'composition', comp: { kind: 'stack', bg: '#F8F8FA',
      main: { src: financialMedia.overviewTop, position: 'top left' },
      inset: { src: financialMedia.cashFlowDarkTop, device: 'screen' } } },
  },
  {
    slug: 'kokoro', title: 'Kokoro Cakes & Desserts', typeKey: 'types.brandEcommerce', order: 2,
    disciplines: {
      en: ['Brand Identity', 'UX/UI Design', 'E-commerce / Ordering'],
      es: ['Identidad de marca', 'Diseño UX/UI', 'E-commerce / Pedidos'],
    },
    summary: {
      en: 'A digital bakery experience exploring Mexican and Japanese pastry.',
      es: 'Una experiencia digital de pastelería entre México y Japón.',
    },
    media: { type: 'composition', comp: { kind: 'phones', bg: '#FBE6E3',
      phones: [{ src: kokoroMedia.home }, { src: kokoroMedia.product }, { src: kokoroMedia.seasonal }] } },
  },
  {
    slug: 'shine-cleaning', title: 'Shine Cleaning', typeKey: 'types.webDesign', order: 3,
    disciplines: {
      en: ['Website Design', 'UX/UI', 'Brand Identity'],
      es: ['Diseño web', 'UX/UI', 'Identidad de marca'],
    },
    summary: {
      en: 'A live website built around trust, care and simplicity.',
      es: 'Un sitio publicado construido sobre confianza, cuidado y simplicidad.',
    },
    media: { type: 'composition', comp: { kind: 'stack', bg: '#F8F6F0',
      main: { src: shineMedia.hero, position: 'top center' },
      inset: { src: shineMedia.mobile, device: 'phone' } } },
  },
  {
    slug: 'aura-drive', title: 'AURA Drive', typeKey: 'types.automotiveInterface', order: 4,
    disciplines: {
      en: ['Automotive UX', 'HMI', '3D / Interactive'],
      es: ['UX automotriz', 'HMI', '3D / Interactivo'],
    },
    summary: {
      en: 'An interactive 3D concept connecting a car with its digital cockpit.',
      es: 'Un concepto 3D interactivo que conecta un auto con su cabina digital.',
    },
    media: { type: 'composition', comp: { kind: 'stack', bg: '#0B0E16',
      main: { src: auraMedia.exteriorClose, position: 'center' },
      inset: { src: auraMedia.cockpit, device: 'screen' } } },
  },
]
