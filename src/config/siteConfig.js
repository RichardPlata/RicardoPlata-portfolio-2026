import portrait from '../assets/images/About-Picture.png'
import resume from '../assets/files/Resume-RicardoPlata-2026.pdf'
import cv from '../assets/files/CV-RicardoPlata-2026.pdf'

export const siteConfig = {
  name: 'Ricardo Plata',
  // Brand shown in the header, footer and page titles.
  brand: 'Ricardo.G.Plata',
  profile: {
    portrait,
    locationKey: 'hero.location',
    availabilityKey: 'hero.availability',
  },
  links: {
    // Supply approved destinations and set status to ready; missing actions stay hidden.
    resume: { href: resume, status: 'ready' },
    // Spanish CV, offered on the Spanish pages.
    cv: { href: cv, status: 'ready' },
    linkedin: { href: 'https://www.linkedin.com/in/ricardo-guadarrama-plata-976a8b209', status: 'ready' },
    // Add the Instagram URL and set status to 'ready' to show the link.
    instagram: { href: '', status: 'pending' },
  },
  contact: { email: 'g2ricardogplata@gmail.com' },
}
