// Shine Cleaning — case study content (EN/ES). Real, published client project.
// Verified against the live site (shinecleaningnc.com, styles.css, Dec 2026):
//   fonts (DM Sans 400/500/700, Playfair Display 400 + italic, self-hosted), color variables,
//   breakpoints (1000 / 809 / 520 px), section order, form fields and notices.
// Confirmed by Ricardo: circular navy logo with two waves and bubbles (two-wave version chosen
//   by the client); reviews start as pending and need approval; the admin gets an email.
// The admin dashboard is private and was not inspected; its features follow Ricardo's brief.
// Screenshots and walkthrough: src/assets/portfolio-v2/shine-cleaning (captured 2026-12-03 from the
// repository's development branch, checked against the live site; see its manifest).
// Logo files and brand sheet: designed by Ricardo, supplied as files and shown unmodified.
import { shineMedia as sc } from '../../data/portfolioMedia.js'

const live = 'https://shinecleaningnc.com/'

const m = {
  cover: { ratio: '16/9', comp: { kind: 'stack', bg: '#F8F6F0', main: { src: sc.hero, position: 'top center' }, inset: { src: sc.mobile, device: 'phone' } } },
  video: { src: sc.video, poster: sc.poster, type: 'video', controls: true, ratio: '16/9' },
  services: { src: sc.services, ratio: '16/9' },
  beforeAfterA: { src: sc.beforeAfter, ratio: '16/9' },
  estimate: { src: sc.estimate, ratio: '16/9' },
  reviews: { src: sc.reviews, ratio: '16/9' },
  brandSheet: { src: sc.brandSheet, ratio: '16/9' },
  // Not captured, or private (admin): hidden until an asset exists.
  context: { src: null, optional: true, ratio: '16/9' },
  heroResponsive: { src: null, optional: true, ratio: '16/9' },
  beforeAfterB: { src: null, optional: true, ratio: '4/3' },
  reviewForm: { src: null, optional: true, ratio: '4/3' },
  howItWorks: { src: null, optional: true, ratio: '4/3' },
  serviceArea: { src: null, optional: true, ratio: '4/3' },
  sms: { src: null, optional: true, ratio: '4/3' },
  adminDashboard: { src: null, optional: true, ratio: '16/10' },
  moderation: { src: null, optional: true, ratio: '16/10' },
}

// Logo tiles; labels and alt text come per language as [label, alt] pairs.
const logos = (t) => [
  { src: sc.logo, label: t[0][0], alt: t[0][1], bg: '#FFFFFF', wide: true },
  { src: sc.logoVertical, label: t[1][0], alt: t[1][1], bg: '#FFFFFF', height: 'clamp(5.5rem, 10vw, 7.5rem)' },
  { src: sc.logoDark, label: t[2][0], alt: t[2][1], bg: '#0B2D5C', ink: '#A9E0F8', wide: true },
  { src: sc.isotype, label: t[3][0], alt: t[3][1], bg: '#EDF5FD' },
  { src: sc.logoInk, label: t[4][0], alt: t[4][1], bg: '#F8F6F0', wide: true },
  { src: sc.isotypeDark, label: t[5][0], alt: t[5][1], bg: '#0B2D5C', ink: '#A9E0F8' },
]

const palette = [
  { name: 'Blue', value: '#2560B4' },
  { name: 'Blue 2', value: '#567DA9' },
  { name: 'Ink', value: '#17324D' },
  { name: 'Orange', value: '#FFA600' },
  { name: 'Cream', value: '#F8F6F0' },
  { name: 'Pale blue', value: '#EDF5FD' },
]

export default {
  slug: 'shine-cleaning',
  title: 'Shine Cleaning',
  accent: '#2560B4',

  en: {
    cover: {
      label: 'Live client project',
      subtitle: 'A digital presence built around trust, care, and simplicity.',
      intro: 'Shine Cleaning needed a website that could communicate the quality of its services, show real results and make it easier to get in touch. I designed and built it end to end — identity, interface, a moderated review system with its own backend, and a private admin dashboard — and it runs in production today.',
      tags: ['Website Design', 'Frontend Development', 'Backend Integration', 'Brand Identity'],
      cta: { label: 'Visit the live website', href: live },
      meta: [
        { label: 'Client', value: 'Shine Cleaning — Asheville, North Carolina' },
        { label: 'My role', value: 'Identity, UX/UI, visual design, frontend and backend development, deployment' },
        { label: 'Platform', value: 'Responsive website + private admin dashboard' },
        { label: 'Stack', value: 'HTML, CSS, JavaScript, Cloudflare Workers, Cloudflare D1' },
        { label: 'Status', value: 'Live' },
      ],
      media: { ...m.cover, label: 'Shine Cleaning website', alt: 'The Shine Cleaning home page on desktop, with the same page on a phone in front of it.' },
    },
    chapters: [
      {
        id: 'context', nav: 'Context', eyebrow: 'Context — The business',
        title: 'A local cleaning business needs more than a contact page.',
        blocks: [
          { type: 'text', body: [
            'Shine Cleaning offers standard, deep, move-out and vacation rental cleaning across Asheville, Black Mountain, Hendersonville, Woodfin, Swannanoa and nearby areas.',
            'Cleaning is a service people need to trust before they ask for a quote. The website had to answer the important questions on the first visit and work as a sales tool, not a digital business card.',
          ] },
          { type: 'columns', items: [
            { title: 'Questions the site had to answer', list: ['What services does the business offer?', 'Which areas does it serve?', 'What makes its service different?', 'How can I see the quality of the work?', 'How do I request a quote?', 'What do other customers say?'] },
            { title: 'The design problem', ordered: true, list: ['Organize several services without overwhelming visitors', 'Build trust through information and visual evidence', 'Make contact easy, without unnecessary steps', 'Work properly on mobile devices', 'Let the business manage reviews on its own'] },
          ] },
          { type: 'media', item: { ...m.context, label: 'Services, coverage and contact — content structure' } },
        ],
      },
      {
        id: 'challenge', nav: 'Challenge', eyebrow: 'Design challenge',
        title: 'Turning a service into an experience customers can trust.',
        blocks: [
          { type: 'text', body: ['The challenge was to connect three things in one experience. Each one shaped a different part of the project:'] },
          { type: 'cards', items: [
            { title: 'Communication', body: 'Explain the services, where the business works and how to ask for a quote. → Site structure and estimate request.' },
            { title: 'Trust', body: 'Use real results, business information and other customers’ words. → Before & After and the review system.' },
            { title: 'Functionality', body: 'Make contact easy and let the business manage what is published. → Backend, database and admin dashboard.' },
          ] },
        ],
      },
      {
        id: 'identity', nav: 'Identity', eyebrow: 'Brand identity — Visual direction',
        title: 'A visual identity that feels clean, approachable and professional.',
        blocks: [
          { type: 'text', body: [
            'I designed the logo in Figma: an SC monogram inside an arc, with two waves, bubbles and a star on the I of SHINE. I explored more than one version, and the client chose the two-wave mark.',
            'The identity carries into the website as a system. The full logo appears in the header on larger screens, and the circular mark replaces it on mobile. The same blues, a warm orange accent and two typefaces repeat from the hero to the estimate form.',
          ] },
          { type: 'swatches', caption: 'Website color variables, taken from the live site’s stylesheet.', items: palette },
          { type: 'specs', items: [
            { label: 'Playfair Display', value: 'Serif for the highlighted text in the hero and for section headings (Regular and Italic)' },
            { label: 'DM Sans', value: 'Interface and body text (Regular, Medium and Bold)' },
            { label: 'Fonts', value: 'Self-hosted WOFF2 files' },
            { label: 'Montserrat', value: 'Logo wordmark, as specified in the brand sheet' },
          ] },
          { type: 'logos', items: logos([
            ['Horizontal · color', 'Shine Cleaning horizontal logo in color'],
            ['Vertical', 'Shine Cleaning vertical logo in color'],
            ['On dark', 'Shine Cleaning horizontal logo in white on navy'],
            ['Isotype', 'Shine Cleaning isotype: SC monogram, arc, waves and bubbles'],
            ['One ink', 'Shine Cleaning horizontal logo in one ink'],
            ['Isotype · on dark', 'Shine Cleaning isotype in white on navy'],
          ]), caption: 'The logo files delivered to the client: horizontal and vertical versions, the isotype used on mobile, and versions for dark backgrounds and one-ink printing.' },
          { type: 'media', item: { ...m.brandSheet, label: 'Brand sheet', alt: 'Shine Cleaning brand sheet: final logo, vertical version, isotype, color variations, typography, palette, concept elements and application examples.' }, caption: 'The brand sheet presented to the client, in Spanish: logo versions, typography, the logo palette, concept elements and application examples.' },
        ],
      },
      {
        id: 'structure', nav: 'Structure', eyebrow: 'UX — Information architecture',
        title: 'Making every service and every next step easy to find.',
        blocks: [
          { type: 'text', body: ['The page follows the order in which a visitor builds confidence: who the business is, what it offers, proof of the work, what others say, how it works, where it operates, and how to ask for an estimate. The navigation mirrors that order, and the estimate button stays in the header.'] },
          { type: 'definitions', items: [
            { term: 'Hero', body: '“A cleaner home. More time for you.” — what the business does and where, with a video and direct calls to action.' },
            { term: 'About', body: 'The people and care behind the service.' },
            { term: 'Services', body: 'The four cleaning types, explored one at a time.' },
            { term: 'Before & After', body: 'Real results as visual evidence.' },
            { term: 'Reviews', body: 'Other customers’ words, and a form to add your own.' },
            { term: 'How it works', body: 'The request process, before anyone commits.' },
            { term: 'Service area', body: 'Whether the business covers the visitor’s location.' },
            { term: 'Request a free estimate', body: 'The details needed to prepare a quote.' },
            { term: 'Closing call to action & footer', body: 'The main action again, and the essential contact information.' },
          ] },
          { type: 'media', item: { ...m.video, label: 'Shine Cleaning website walkthrough video' }, caption: 'A walk through the page in that order, about 45 seconds: hero, services, Before & After, reviews, how it works, service area and the estimate form’s validation. No sound.' },
        ],
      },
      {
        id: 'experience', nav: 'Website', eyebrow: 'Visual design — Website experience',
        title: 'Designing a website that feels as considered as the service itself.',
        blocks: [
          { type: 'subhead', index: '01', title: 'Hero and first impression', body: 'The headline pairs bold DM Sans with Playfair Display italic. A looping video, a card with the business’s experience and a location line answer “who” and “where” before the visitor scrolls.' },
          { type: 'media', item: { ...m.heroResponsive, label: 'Hero — desktop and mobile' } },
          { type: 'subhead', index: '02', title: 'Service exploration', body: 'An interactive selector organizes Standard, Deep, Move-out and Vacation Rental Cleaning. Choosing a service changes its image and description, and offers a direct link to request it.' },
          { type: 'media', item: { ...m.services, label: 'Service selector', alt: 'Services section: a large image next to the four cleaning services, with Standard cleaning selected and its Request this service link.' } },
          { type: 'subhead', index: '03', title: 'Before & After', body: 'Comparison sliders let visitors drag between before and after photos of real jobs — the most direct evidence of the quality of the work. A subtle hint suggests the handle can move, and it stops when the visitor prefers reduced motion.' },
          { type: 'gallery', items: [
            { item: { ...m.beforeAfterA, label: 'Before & After', alt: 'Before & After section with two comparison sliders: a pendant lamp and a living room.' } },
            { item: { ...m.beforeAfterB, label: 'Before & After — comparison' } },
          ] },
          { type: 'subhead', index: '04', title: 'How it works and service area', body: 'Three short steps explain the request process, and a dedicated section shows which areas the business covers.' },
          { type: 'gallery', items: [
            { item: { ...m.howItWorks, label: 'How it works' } },
            { item: { ...m.serviceArea, label: 'Service area' } },
          ] },
          { type: 'subhead', index: '05', title: 'Estimate request', body: 'Visitors share their full name, service type, ZIP code or area, and a description of the job. “Continue by text message” prepares the request as a message to send by SMS, which can also be copied.' },
          { type: 'split', title: 'A request, not a false booking', body: 'The form says it plainly: “This is a request. Shine Cleaning will reply to discuss the estimate, day and time.” Nothing is confirmed until the business replies.', item: { ...m.estimate, label: 'Estimate request form', alt: 'Estimate form with Deep cleaning preselected after choosing Request this service.' }, caption: '“Request this service” preselects the service in the form.' },
          { type: 'media', item: { ...m.sms, label: 'Prepared SMS message (personal data hidden)' } },
        ],
      },
      {
        id: 'reviews', nav: 'Review system', eyebrow: 'The review system',
        title: 'Reviews that build trust, without publishing blindly.',
        blocks: [
          { type: 'text', body: [
            'Reviews are one of the strongest trust signals for a local service. But publishing whatever is submitted would put the business’s reputation in strangers’ hands. The decision was to accept reviews openly and publish them only after approval.',
          ] },
          { type: 'columns', items: [
            { title: 'On the public site', list: ['Approved reviews load into the page', 'A form asks for name, a 1–5 star rating and the experience', 'The form says the review will be checked before it appears publicly', 'A hidden field helps filter automated spam'] },
            { title: 'Behind it', list: ['Every review is stored with the state “pending”', 'The administrator receives an email for each new review', 'Only approved reviews are returned to the public site'] },
          ] },
          { type: 'flow', wide: true, items: [
            { title: 'Visitor submits a review' }, { title: 'Stored as pending in D1' }, { title: 'Admin receives an email' }, { title: 'Admin reviews it' }, { title: 'Approved review is published' },
          ], caption: 'The life of a review, from submission to publication.' },
          { type: 'flow', wide: true, items: [
            { title: 'Public site', list: ['Review form', 'Published reviews'] },
            { title: 'Cloudflare Worker', list: ['API', 'Email notification', 'Admin operations'] },
            { title: 'Cloudflare D1', list: ['Reviews and their states'] },
            { title: 'Admin dashboard', list: ['Sign-in', 'Moderation'] },
          ], caption: 'Architecture: the public site and the admin dashboard both talk to the Worker, which reads and writes the D1 database.' },
          { type: 'gallery', items: [
            { item: { ...m.reviews, label: 'Public reviews', alt: 'Customer reviews section: two approved five-star reviews and the Leave a review form.' }, caption: 'The public side: approved reviews and the form, which warns that reviews are checked first.' },
            { item: { ...m.reviewForm, label: 'Review form' } },
          ] },
        ],
      },
      {
        id: 'admin', nav: 'Admin', eyebrow: 'Admin dashboard — Moderation',
        title: 'Giving the business control beyond the public website.',
        blocks: [
          { type: 'text', body: ['A private dashboard lets Shine Cleaning decide what appears on its site without asking anyone for help. It is an operational tool, designed for the person who runs the business rather than for visitors.'] },
          { type: 'cards', items: [
            { title: 'Authentication', list: ['Sign-in', 'Protected admin area'] },
            { title: 'Dashboard', list: ['Pending, approved and rejected counts', 'Recent reviews'] },
            { title: 'Moderation', list: ['Approve or reject', 'Move to the trash', 'Restore from the trash'] },
          ] },
          { type: 'flow', wide: true, items: [
            { title: 'Pending', list: ['Every new review'] },
            { title: 'Approved', list: ['Visible on the site'] },
            { title: 'Rejected', list: ['Never published'] },
            { title: 'Trash', list: ['Can be restored'] },
          ], caption: 'Review states managed from the dashboard.' },
          { type: 'gallery', items: [
            { item: { ...m.adminDashboard, label: 'Admin dashboard' } },
            { item: { ...m.moderation, label: 'Review moderation' } },
          ] },
          { type: 'note', body: 'The dashboard is private and holds customer data, so it is described here rather than shown.' },
        ],
      },
      {
        id: 'responsive', nav: 'Responsive', eyebrow: 'Responsive design',
        title: 'A consistent experience, from desktop to mobile.',
        blocks: [
          { type: 'text', body: ['Many visitors check services and ask for an estimate from their phone. The layout adapts at three widths — 1000, 809 and 520 px — and each component changes for a reason:'] },
          { type: 'specs', items: [
            { label: 'Header', value: 'The full logo and the navigation give way to the circular mark and a Menu button. The header stays visible and gets more compact on scroll.' },
            { label: 'Services', value: 'The side image panel disappears; each service opens like an accordion with its own image inside.' },
            { label: 'Before & After', value: 'Two comparisons per row become one, and the slider can be dragged without blocking the page’s vertical scroll.' },
            { label: 'Reviews', value: 'Published reviews and the form stack in a single column.' },
            { label: 'Forms', value: 'Fields move to a single column and buttons span the full width on small phones.' },
            { label: 'Process & area', value: 'Steps become a vertical list; the service area text appears before its image.' },
            { label: 'Motion', value: 'Smooth scrolling, reveals and the services ticker turn off with reduced motion.' },
          ] },
          { type: 'pair', items: [
            { src: sc.hero, ratio: '1920/1080', alt: 'The Shine Cleaning home page on desktop.' },
            { src: sc.mobile, ratio: '390/844', alt: 'The same page on a phone: circular mark, Menu button and stacked hero.' },
          ], caption: 'The same hero at 1920 px and on a 390 px phone: the circular mark and the Menu button replace the full logo and the navigation, and the headline stacks.' },
        ],
      },
      {
        id: 'development', nav: 'Development', eyebrow: 'Development & production',
        title: 'From interface design to a working product.',
        blocks: [
          { type: 'text', body: ['I built the public site with HTML, CSS and JavaScript. The review system runs on a Cloudflare Worker with a D1 database, and the whole project — static assets, Worker, database, public and admin routes — is deployed on Cloudflare.'] },
          { type: 'columns', items: [
            { title: 'Implemented', ordered: true, list: ['Responsive navigation', 'Interactive service selector', 'Before & After sliders', 'Estimate request prepared as an SMS', 'Review submission and storage in D1', 'Email notification to the administrator', 'Admin authentication and moderation'] },
            { title: 'Presentation and discovery', list: ['Title and meta description', 'Open Graph preview', 'Canonical URL', 'Favicon', 'English by default; browsers can offer Spanish through Google Translate'] },
          ] },
        ],
      },
      {
        id: 'result', nav: 'Result', eyebrow: 'Final result',
        title: 'A complete digital experience for a real local business.',
        blocks: [
          { type: 'text', body: ['Visitors can understand the services, see real results, read other customers’ experiences and ask for an estimate from any device. Behind the scenes, the business decides which reviews appear — without touching code.'] },
          { type: 'cta', body: 'The website is live at shinecleaningnc.com.', label: 'Visit shinecleaningnc.com', href: live },
        ],
      },
      {
        id: 'reflection', nav: 'Reflection', eyebrow: 'Reflection — Learnings',
        title: 'What I learned from building beyond the interface.',
        blocks: [
          { type: 'lessons', items: [
            { title: 'Design for a real business', body: 'Every section exists because a customer needs it before getting in touch. Working with an actual client made that the test for each decision.' },
            { title: 'Interaction should explain', body: 'The service selector and the Before & After sliders earn their place because they show the service, not because they move.' },
            { title: 'Frontend, backend and data', body: 'Building the review system taught me how the interface, the Worker and the database depend on each other, and what a moderation flow needs to be reliable.' },
            { title: 'Tools for the people behind the site', body: 'Designing the admin dashboard, and publishing and maintaining a live product, showed me that a digital product also serves the team that runs it.' },
          ] },
          { type: 'note', body: 'No conversion, growth or satisfaction metrics have been measured, so none are claimed here.' },
        ],
      },
    ],
  },

  es: {
    cover: {
      label: 'Proyecto real publicado',
      subtitle: 'Una presencia digital construida alrededor de la confianza, el cuidado y la simplicidad.',
      intro: 'Shine Cleaning necesitaba un sitio que comunicara la calidad de sus servicios, mostrara resultados reales y facilitara el contacto. Lo diseñé y desarrollé de principio a fin —identidad, interfaz, un sistema de reseñas moderadas con su propio backend y un panel administrativo privado— y hoy funciona en producción.',
      tags: ['Diseño web', 'Desarrollo frontend', 'Integración backend', 'Identidad de marca'],
      cta: { label: 'Visitar el sitio publicado', href: live },
      meta: [
        { label: 'Cliente', value: 'Shine Cleaning — Asheville, Carolina del Norte' },
        { label: 'Mi rol', value: 'Identidad, UX/UI, diseño visual, desarrollo frontend y backend, despliegue' },
        { label: 'Plataforma', value: 'Sitio web responsivo + panel administrativo privado' },
        { label: 'Tecnología', value: 'HTML, CSS, JavaScript, Cloudflare Workers, Cloudflare D1' },
        { label: 'Estado', value: 'Publicado' },
      ],
      media: { ...m.cover, label: 'Sitio de Shine Cleaning', alt: 'La página principal de Shine Cleaning en escritorio, con la misma página en un teléfono al frente.' },
    },
    chapters: [
      {
        id: 'context', nav: 'Contexto', eyebrow: 'Contexto — El negocio',
        title: 'Un negocio local de limpieza necesita más que una página de contacto.',
        blocks: [
          { type: 'text', body: [
            'Shine Cleaning ofrece limpieza estándar, profunda, de salida y de propiedades vacacionales en Asheville, Black Mountain, Hendersonville, Woodfin, Swannanoa y alrededores.',
            'La limpieza es un servicio en el que hay que confiar antes de pedir una cotización. El sitio tenía que responder las preguntas importantes desde la primera visita y funcionar como herramienta comercial, no como una tarjeta de presentación digital.',
          ] },
          { type: 'columns', items: [
            { title: 'Preguntas que el sitio debía responder', list: ['¿Qué servicios ofrece el negocio?', '¿Qué zonas atiende?', '¿Qué diferencia a su servicio?', '¿Cómo puedo ver la calidad del trabajo?', '¿Cómo solicito una cotización?', '¿Qué opinan otros clientes?'] },
            { title: 'El problema de diseño', ordered: true, list: ['Organizar varios servicios sin abrumar al visitante', 'Transmitir confianza con información y evidencia visual', 'Facilitar el contacto sin pasos innecesarios', 'Funcionar bien en dispositivos móviles', 'Permitir que el negocio administre sus reseñas'] },
          ] },
          { type: 'media', item: { ...m.context, label: 'Servicios, cobertura y contacto — estructura de contenido' } },
        ],
      },
      {
        id: 'challenge', nav: 'Reto', eyebrow: 'Reto de diseño',
        title: 'Convertir un servicio en una experiencia en la que los clientes confíen.',
        blocks: [
          { type: 'text', body: ['El reto era conectar tres aspectos en una sola experiencia. Cada uno dio forma a una parte distinta del proyecto:'] },
          { type: 'cards', items: [
            { title: 'Comunicación', body: 'Explicar los servicios, dónde trabaja el negocio y cómo pedir una cotización. → Estructura del sitio y solicitud de cotización.' },
            { title: 'Confianza', body: 'Usar resultados reales, información del negocio y las palabras de otros clientes. → Before & After y sistema de reseñas.' },
            { title: 'Funcionalidad', body: 'Facilitar el contacto y permitir que el negocio controle lo que se publica. → Backend, base de datos y panel administrativo.' },
          ] },
        ],
      },
      {
        id: 'identity', nav: 'Identidad', eyebrow: 'Identidad de marca — Dirección visual',
        title: 'Una identidad visual limpia, cercana y profesional.',
        blocks: [
          { type: 'text', body: [
            'Diseñé el logotipo en Figma: un monograma SC dentro de un arco, con dos ondas, burbujas y una estrella en la I de SHINE. Exploré más de una versión, y el cliente eligió la de dos ondas.',
            'La identidad se traslada al sitio como un sistema. El logotipo completo aparece en el encabezado en pantallas grandes, y el isotipo circular lo reemplaza en móvil. Los mismos azules, un acento naranja cálido y dos tipografías se repiten del hero al formulario de cotización.',
          ] },
          { type: 'swatches', caption: 'Variables de color del sitio, tomadas de la hoja de estilos publicada.', items: palette },
          { type: 'specs', items: [
            { label: 'Playfair Display', value: 'Serif para el texto destacado del hero y los títulos de sección (Regular e Italic)' },
            { label: 'DM Sans', value: 'Texto de interfaz y de lectura (Regular, Medium y Bold)' },
            { label: 'Fuentes', value: 'Archivos WOFF2 alojados en el propio sitio' },
            { label: 'Montserrat', value: 'Texto del logotipo, según la lámina de marca' },
          ] },
          { type: 'logos', items: logos([
            ['Horizontal · color', 'Logotipo horizontal de Shine Cleaning a color'],
            ['Vertical', 'Logotipo vertical de Shine Cleaning a color'],
            ['Fondo oscuro', 'Logotipo horizontal de Shine Cleaning en blanco sobre azul marino'],
            ['Isotipo', 'Isotipo de Shine Cleaning: monograma SC, arco, ondas y burbujas'],
            ['Una tinta', 'Logotipo horizontal de Shine Cleaning a una tinta'],
            ['Isotipo · fondo oscuro', 'Isotipo de Shine Cleaning en blanco sobre azul marino'],
          ]), caption: 'Los archivos de logotipo entregados al cliente: versiones horizontal y vertical, el isotipo que se usa en móvil y versiones para fondos oscuros e impresión a una tinta.' },
          { type: 'media', item: { ...m.brandSheet, label: 'Lámina de marca', alt: 'Lámina de marca de Shine Cleaning: logotipo final, versión vertical, isotipo, variaciones de color, tipografía, paleta, elementos del concepto y ejemplos de aplicación.' }, caption: 'La lámina de marca presentada al cliente: versiones del logotipo, tipografía, la paleta del logotipo, elementos del concepto y ejemplos de aplicación.' },
        ],
      },
      {
        id: 'structure', nav: 'Estructura', eyebrow: 'UX — Arquitectura de información',
        title: 'Que cada servicio y cada siguiente paso sean fáciles de encontrar.',
        blocks: [
          { type: 'text', body: ['La página sigue el orden en que un visitante gana confianza: quién es el negocio, qué ofrece, pruebas del trabajo, qué opinan otros, cómo funciona, dónde trabaja y cómo pedir una cotización. La navegación repite ese orden, y el botón de cotización se mantiene en el encabezado.'] },
          { type: 'definitions', items: [
            { term: 'Hero', body: '“A cleaner home. More time for you.” — qué hace el negocio y dónde, con un video y llamadas a la acción directas.' },
            { term: 'About', body: 'Las personas y el cuidado detrás del servicio.' },
            { term: 'Services', body: 'Los cuatro tipos de limpieza, uno a la vez.' },
            { term: 'Before & After', body: 'Resultados reales como evidencia visual.' },
            { term: 'Reviews', body: 'Las palabras de otros clientes y un formulario para dejar la propia.' },
            { term: 'How it works', body: 'El proceso de solicitud, antes de comprometerse.' },
            { term: 'Service area', body: 'Si el negocio cubre la ubicación del visitante.' },
            { term: 'Request a free estimate', body: 'Los datos necesarios para preparar una cotización.' },
            { term: 'Cierre y footer', body: 'La acción principal de nuevo y la información de contacto esencial.' },
          ] },
          { type: 'media', item: { ...m.video, label: 'Video del recorrido del sitio de Shine Cleaning' }, caption: 'Un recorrido por la página en ese orden, unos 45 segundos: hero, servicios, Before & After, reseñas, cómo funciona, zona de servicio y la validación del formulario de cotización. Sin sonido.' },
        ],
      },
      {
        id: 'experience', nav: 'Sitio web', eyebrow: 'Diseño visual — Experiencia del sitio',
        title: 'Un sitio tan cuidado como el servicio que ofrece.',
        blocks: [
          { type: 'subhead', index: '01', title: 'Hero y primera impresión', body: 'El titular combina DM Sans en negritas con Playfair Display en itálica. Un video en bucle, una tarjeta con la experiencia del negocio y una línea de ubicación responden “quién” y “dónde” antes de hacer scroll.' },
          { type: 'media', item: { ...m.heroResponsive, label: 'Hero — escritorio y móvil' } },
          { type: 'subhead', index: '02', title: 'Exploración de servicios', body: 'Un selector interactivo organiza Standard, Deep, Move-out y Vacation Rental Cleaning. Al elegir un servicio cambian su imagen y su descripción, y aparece un enlace directo para solicitarlo.' },
          { type: 'media', item: { ...m.services, label: 'Selector de servicios', alt: 'Sección de servicios: una imagen grande junto a los cuatro servicios de limpieza, con Standard cleaning seleccionado y su enlace Request this service.' } },
          { type: 'subhead', index: '03', title: 'Before & After', body: 'Comparadores deslizables permiten arrastrar entre fotos de antes y después de trabajos reales: la evidencia más directa de la calidad del trabajo. Una pista sutil sugiere que el control se mueve, y se detiene si el visitante prefiere reducir el movimiento.' },
          { type: 'gallery', items: [
            { item: { ...m.beforeAfterA, label: 'Before & After', alt: 'Sección Before & After con dos comparadores: una lámpara colgante y una sala.' } },
            { item: { ...m.beforeAfterB, label: 'Before & After — comparación' } },
          ] },
          { type: 'subhead', index: '04', title: 'Cómo funciona y zona de servicio', body: 'Tres pasos breves explican el proceso de solicitud, y una sección dedicada muestra qué zonas cubre el negocio.' },
          { type: 'gallery', items: [
            { item: { ...m.howItWorks, label: 'Cómo funciona' } },
            { item: { ...m.serviceArea, label: 'Zona de servicio' } },
          ] },
          { type: 'subhead', index: '05', title: 'Solicitud de cotización', body: 'El visitante indica su nombre completo, el tipo de servicio, su código postal o zona y una descripción del trabajo. “Continue by text message” prepara la solicitud como un mensaje para enviar por SMS, que también se puede copiar.' },
          { type: 'split', title: 'Una solicitud, no una reserva falsa', body: 'El formulario lo dice claramente: “This is a request. Shine Cleaning will reply to discuss the estimate, day and time.” Nada se confirma hasta que el negocio responde.', item: { ...m.estimate, label: 'Formulario de solicitud de cotización', alt: 'Formulario de cotización con Deep cleaning preseleccionado después de elegir Request this service.' }, caption: '“Request this service” preselecciona el servicio en el formulario.' },
          { type: 'media', item: { ...m.sms, label: 'Mensaje SMS preparado (datos personales ocultos)' } },
        ],
      },
      {
        id: 'reviews', nav: 'Reseñas', eyebrow: 'El sistema de reseñas',
        title: 'Reseñas que generan confianza, sin publicar a ciegas.',
        blocks: [
          { type: 'text', body: [
            'Las reseñas son una de las señales de confianza más fuertes para un servicio local. Pero publicar todo lo que se envía pondría la reputación del negocio en manos de desconocidos. La decisión fue aceptar reseñas abiertamente y publicarlas solo después de aprobarlas.',
          ] },
          { type: 'columns', items: [
            { title: 'En el sitio público', list: ['Las reseñas aprobadas se cargan en la página', 'Un formulario pide nombre, una valoración de 1 a 5 estrellas y la experiencia', 'El formulario avisa que la reseña se revisará antes de aparecer', 'Un campo oculto ayuda a filtrar spam automatizado'] },
            { title: 'Detrás', list: ['Cada reseña se guarda con el estado “pending”', 'El administrador recibe un correo por cada reseña nueva', 'Solo las reseñas aprobadas regresan al sitio público'] },
          ] },
          { type: 'flow', wide: true, items: [
            { title: 'El visitante envía una reseña' }, { title: 'Se guarda como pending en D1' }, { title: 'El administrador recibe un correo' }, { title: 'El administrador la revisa' }, { title: 'La reseña aprobada se publica' },
          ], caption: 'La vida de una reseña, del envío a la publicación.' },
          { type: 'flow', wide: true, items: [
            { title: 'Sitio público', list: ['Formulario de reseñas', 'Reseñas publicadas'] },
            { title: 'Cloudflare Worker', list: ['API', 'Aviso por correo', 'Operaciones administrativas'] },
            { title: 'Cloudflare D1', list: ['Reseñas y sus estados'] },
            { title: 'Panel administrativo', list: ['Inicio de sesión', 'Moderación'] },
          ], caption: 'Arquitectura: el sitio público y el panel administrativo se comunican con el Worker, que lee y escribe en la base de datos D1.' },
          { type: 'gallery', items: [
            { item: { ...m.reviews, label: 'Reseñas públicas', alt: 'Sección de reseñas: dos reseñas aprobadas de cinco estrellas y el formulario Leave a review.' }, caption: 'El lado público: reseñas aprobadas y el formulario, que avisa que las reseñas se revisan antes.' },
            { item: { ...m.reviewForm, label: 'Formulario de reseñas' } },
          ] },
        ],
      },
      {
        id: 'admin', nav: 'Panel', eyebrow: 'Panel administrativo — Moderación',
        title: 'Darle al negocio control más allá del sitio público.',
        blocks: [
          { type: 'text', body: ['Un panel privado permite a Shine Cleaning decidir qué aparece en su sitio sin pedir ayuda a nadie. Es una herramienta operativa, diseñada para quien dirige el negocio y no para los visitantes.'] },
          { type: 'cards', items: [
            { title: 'Autenticación', list: ['Inicio de sesión', 'Área administrativa protegida'] },
            { title: 'Panel principal', list: ['Contadores de pendientes, aprobadas y rechazadas', 'Reseñas recientes'] },
            { title: 'Moderación', list: ['Aprobar o rechazar', 'Enviar a la papelera', 'Restaurar desde la papelera'] },
          ] },
          { type: 'flow', wide: true, items: [
            { title: 'Pendiente', list: ['Toda reseña nueva'] },
            { title: 'Aprobada', list: ['Visible en el sitio'] },
            { title: 'Rechazada', list: ['Nunca se publica'] },
            { title: 'Papelera', list: ['Se puede restaurar'] },
          ], caption: 'Estados de las reseñas que se administran desde el panel.' },
          { type: 'gallery', items: [
            { item: { ...m.adminDashboard, label: 'Panel administrativo' } },
            { item: { ...m.moderation, label: 'Moderación de reseñas' } },
          ] },
          { type: 'note', body: 'El panel es privado y contiene datos de clientes, por eso aquí se describe en lugar de mostrarse.' },
        ],
      },
      {
        id: 'responsive', nav: 'Responsivo', eyebrow: 'Diseño responsivo',
        title: 'Una experiencia consistente, del escritorio al móvil.',
        blocks: [
          { type: 'text', body: ['Muchas personas consultan servicios y piden cotización desde el teléfono. El diseño se adapta en tres anchos —1000, 809 y 520 px— y cada componente cambia por una razón:'] },
          { type: 'specs', items: [
            { label: 'Encabezado', value: 'El logotipo completo y la navegación dan paso al isotipo circular y un botón Menu. El encabezado sigue visible y se compacta al hacer scroll.' },
            { label: 'Servicios', value: 'El panel lateral de imagen desaparece; cada servicio se abre como acordeón con su propia imagen dentro.' },
            { label: 'Before & After', value: 'Dos comparadores por fila pasan a uno, y el control se arrastra sin bloquear el scroll vertical de la página.' },
            { label: 'Reseñas', value: 'Las reseñas publicadas y el formulario se apilan en una sola columna.' },
            { label: 'Formularios', value: 'Los campos pasan a una columna y los botones ocupan todo el ancho en teléfonos pequeños.' },
            { label: 'Proceso y zona', value: 'Los pasos se vuelven una lista vertical; el texto de la zona de servicio aparece antes de su imagen.' },
            { label: 'Movimiento', value: 'El scroll suave, las apariciones y la cinta de servicios se desactivan con movimiento reducido.' },
          ] },
          { type: 'pair', items: [
            { src: sc.hero, ratio: '1920/1080', alt: 'La página principal de Shine Cleaning en escritorio.' },
            { src: sc.mobile, ratio: '390/844', alt: 'La misma página en un teléfono: isotipo circular, botón Menu y hero apilado.' },
          ], caption: 'El mismo hero a 1920 px y en un teléfono de 390 px: el isotipo circular y el botón Menu reemplazan al logotipo completo y a la navegación, y el titular se apila.' },
        ],
      },
      {
        id: 'development', nav: 'Desarrollo', eyebrow: 'Desarrollo y producción',
        title: 'Del diseño de interfaz a un producto que funciona.',
        blocks: [
          { type: 'text', body: ['Desarrollé el sitio público con HTML, CSS y JavaScript. El sistema de reseñas funciona sobre un Cloudflare Worker con una base de datos D1, y todo el proyecto —archivos estáticos, Worker, base de datos, rutas públicas y administrativas— está desplegado en Cloudflare.'] },
          { type: 'columns', items: [
            { title: 'Implementado', ordered: true, list: ['Navegación responsiva', 'Selector interactivo de servicios', 'Comparadores Before & After', 'Solicitud de cotización preparada como SMS', 'Envío y almacenamiento de reseñas en D1', 'Aviso por correo al administrador', 'Autenticación y moderación en el panel'] },
            { title: 'Presentación y descubrimiento', list: ['Título y meta description', 'Vista previa Open Graph', 'URL canónica', 'Favicon', 'Inglés por defecto; el navegador puede ofrecer español con Google Translate'] },
          ] },
        ],
      },
      {
        id: 'result', nav: 'Resultado', eyebrow: 'Resultado final',
        title: 'Una experiencia digital completa para un negocio local real.',
        blocks: [
          { type: 'text', body: ['Los visitantes pueden entender los servicios, ver resultados reales, leer experiencias de otros clientes y pedir una cotización desde cualquier dispositivo. Detrás, el negocio decide qué reseñas aparecen, sin tocar código.'] },
          { type: 'cta', body: 'El sitio está publicado en shinecleaningnc.com.', label: 'Visitar shinecleaningnc.com', href: live },
        ],
      },
      {
        id: 'reflection', nav: 'Reflexión', eyebrow: 'Reflexión — Aprendizajes',
        title: 'Lo que aprendí al construir más allá de la interfaz.',
        blocks: [
          { type: 'lessons', items: [
            { title: 'Diseñar para un negocio real', body: 'Cada sección existe porque un cliente la necesita antes de contactar. Trabajar con un cliente real convirtió eso en la prueba de cada decisión.' },
            { title: 'La interacción debe explicar', body: 'El selector de servicios y los comparadores Before & After se justifican porque muestran el servicio, no porque se muevan.' },
            { title: 'Frontend, backend y datos', body: 'Construir el sistema de reseñas me enseñó cómo dependen entre sí la interfaz, el Worker y la base de datos, y qué necesita un flujo de moderación para ser confiable.' },
            { title: 'Herramientas para quien opera el sitio', body: 'Diseñar el panel administrativo, y publicar y mantener un producto real, me mostró que un producto digital también sirve al equipo que lo opera.' },
          ] },
          { type: 'note', body: 'No se han medido métricas de conversión, crecimiento ni satisfacción, así que aquí no se afirma ninguna.' },
        ],
      },
    ],
  },
}
