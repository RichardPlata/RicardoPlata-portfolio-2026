import portrait from '../assets/images/About-Picture.png'
import resume from '../assets/files/Ricardo_G_Plata_CV_EN.pdf'
import cv from '../assets/files/Ricardo_G_Plata_CV_ES.pdf'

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
    // English CV on /en pages, Spanish CV on /es pages.
    // Supply approved destinations and set status to ready; missing actions stay hidden.
    resume: { href: resume, status: 'ready' },
    // Spanish CV, offered on the Spanish pages.
    cv: { href: cv, status: 'ready' },
    linkedin: { href: 'https://www.linkedin.com/in/ricardo-guadarrama-plata-976a8b209', status: 'ready' },
  },
  contact: { email: 'g2ricardogplata@gmail.com' },
}
