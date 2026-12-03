import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { siteConfig } from '../config/siteConfig.js'
import { emailHref, validProfileUrl } from '../config/contactLinks.js'
import '../styles/pages.css'

// Contact: direct links only. Instagram shows as pending until its URL is set in siteConfig.
export default function Contact() {
  const { t } = useTranslation()
  const { lang } = useParams()
  useEffect(() => { document.title = `${t('contactPage.title')} | ${siteConfig.brand}` }, [t])
  const { links, contact } = siteConfig
  const cv = lang === 'es' ? links.cv : links.resume
  const ready = (link) => link?.status === 'ready' && validProfileUrl(link.href)

  const rows = [
    { key: 'email', label: t('contactPage.email'), value: contact.email, href: emailHref(contact.email) },
    { key: 'linkedin', label: 'LinkedIn', value: 'Ricardo Guadarrama Plata', href: ready(links.linkedin) ? links.linkedin.href : null, external: true },
    { key: 'instagram', label: 'Instagram', value: ready(links.instagram) ? links.instagram.href.replace(/^https?:\/\/(www\.)?/, '') : t('contactPage.pending'), href: ready(links.instagram) ? links.instagram.href : null, external: true },
    { key: 'cv', label: t('contactPage.cv'), value: t('contactPage.cvValue'), href: cv?.status === 'ready' ? cv.href : null, download: true },
  ]

  return <section className="contact" aria-labelledby="contact-title">
    <header className="page-heading">
      <p className="page-eyebrow">{t('contactPage.eyebrow')}</p>
      <h1 id="contact-title">{t('contact.heading')}</h1>
      <p className="page-lead">{t('contact.availability')}</p>
    </header>
    <ul className="contact-list">
      {rows.map((row) => <li key={row.key}>
        {row.href
          ? <a href={row.href} {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...(row.download ? { download: true } : {})}>
            <span className="contact-label">{row.label}</span>
            <span className="contact-value">{row.value}</span>
            <span className="contact-arrow" aria-hidden="true">{row.download ? '↓' : '↗'}</span>
          </a>
          : <span className="contact-row is-pending">
            <span className="contact-label">{row.label}</span>
            <span className="contact-value">{row.value}</span>
          </span>}
      </li>)}
    </ul>
  </section>
}
