// Shine Cleaning — case study content (EN/ES). Real, published client project.
// Existing media is reused; every missing image is a labeled placeholder named after
// the image list in the project brief (Image 01–28). See docs/CASE_STUDY_TEMPLATE.md.
import { shine1, shine2, shine3, shineProjectsVideo } from '../../data/mediaAssets.js'

const live = 'https://shinecleaningnc.com/'

const m = {
  hero: { src: shine1, ratio: '16/10', fit: 'contain', alt: 'Shine Cleaning home page on a laptop' },
  services: { src: shine2, ratio: '4/3', fit: 'contain', alt: 'Shine Cleaning interactive service selector on a desktop display' },
  estimate: { src: shine3, ratio: '4/3', fit: 'contain', alt: 'Shine Cleaning estimate request form on a tablet' },
  overview: { src: shineProjectsVideo, type: 'video', ratio: '16/9' },
  context: { src: null, ratio: '16/9' },
  logo: { src: null, ratio: '4/3' },
  identity: { src: null, ratio: '4/3' },
  heroResponsive: { src: null, ratio: '16/9' },
  beforeAfterA: { src: null, ratio: '4/3' },
  beforeAfterB: { src: null, ratio: '4/3' },
  reviews: { src: null, ratio: '4/3' },
  reviewForm: { src: null, ratio: '4/3' },
  howItWorks: { src: null, ratio: '4/3' },
  serviceArea: { src: null, ratio: '4/3' },
  sms: { src: null, ratio: '4/3' },
  responsive: { src: null, ratio: '16/9' },
  adminDashboard: { src: null, ratio: '16/10' },
  moderation: { src: null, ratio: '16/10' },
  publishedReview: { src: null, ratio: '16/10' },
  final: { src: null, ratio: '16/9' },
}

export default {
  slug: 'shine-cleaning',
  title: 'Shine Cleaning',
  accent: '#2F5FB3',

  en: {
    cover: {
      label: 'Live client project',
      subtitle: 'A digital presence built around trust, care, and simplicity.',
      intro: 'Shine Cleaning needed a digital presence that could communicate the quality of its cleaning services, show real results, and make it easier for potential customers to get in touch. I designed and developed the complete website: visual identity, responsive interfaces, interactive features, and a custom review management system.',
      tags: ['Website Design', 'Frontend Development', 'Backend Integration', 'Brand Identity'],
      cta: { label: 'Visit the live website', href: live },
      meta: [
        { label: 'Project', value: 'Shine Cleaning — Asheville, North Carolina' },
        { label: 'My role', value: 'Identity, UX/UI, visual design, frontend and backend integration, deployment' },
        { label: 'Platform', value: 'Responsive website + private admin dashboard' },
        { label: 'Stack', value: 'HTML, CSS, JavaScript, Cloudflare Workers, Cloudflare D1' },
        { label: 'Status', value: 'Live' },
      ],
      media: { ...m.hero, label: 'Image 01 — Website hero presentation' },
    },
    chapters: [
      {
        id: 'context', nav: 'Context', eyebrow: 'Context — The business',
        title: 'A local cleaning business needs more than a contact page.',
        blocks: [
          { type: 'text', body: [
            'Shine Cleaning offers standard, deep, vacation rental and move-out cleaning across Asheville, Black Mountain, Hendersonville, Woodfin, Swannanoa and nearby areas.',
            'Cleaning is a service people need to trust before they ask for a quote. The website had to answer the important questions from the first visit, and work as a sales tool rather than a digital business card.',
          ] },
          { type: 'columns', items: [
            { title: 'Questions the site had to answer', list: ['What services does the business offer?', 'Which areas does it serve?', 'What makes its service different?', 'How can I see the quality of the work?', 'How do I request a quote?', 'What do other customers say?'] },
            { title: 'The design problem', ordered: true, list: ['Organize several services without overwhelming visitors', 'Build trust through information and visual evidence', 'Make contact easy, without unnecessary steps', 'Work properly on mobile devices', 'Let the business manage reviews on its own'] },
          ] },
          { type: 'media', item: { ...m.context, label: 'Image 02 — Context and content structure' } },
        ],
      },
      {
        id: 'challenge', nav: 'Challenge', eyebrow: 'Design challenge',
        title: 'Turning a service into an experience customers can trust.',
        blocks: [
          { type: 'text', body: ['The challenge was to connect three things in one experience:'] },
          { type: 'cards', items: [
            { title: 'Communication', body: 'Explain the services, where the business works, and how to request a quote.' },
            { title: 'Trust', body: 'Use photos, real cleaning results, business information and reviews to build confidence.' },
            { title: 'Functionality', body: 'Make contact easy, and let the business manage the reviews it receives.' },
          ] },
        ],
      },
      {
        id: 'identity', nav: 'Identity', eyebrow: 'Brand identity — Visual direction',
        title: 'A visual identity that feels clean, approachable and professional.',
        blocks: [
          { type: 'text', body: [
            'I designed the Shine Cleaning logo in Figma and built the website around it. The identity works as part of the site’s visual system: its colors, typography and graphic elements carry through every section, so the business is recognizable from the first screen to the estimate form.',
          ] },
          { type: 'gallery', items: [
            { item: { ...m.logo, label: 'Image 04 — Logo presentation' }, caption: 'Primary logo, alternative versions and use on light and dark backgrounds.' },
            { item: { ...m.identity, label: 'Image 05 — Visual identity system' }, caption: 'Color palette, typography and applications on the website.' },
          ] },
        ],
      },
      {
        id: 'structure', nav: 'Structure', eyebrow: 'UX — Information architecture',
        title: 'Making every service and every next step easy to find.',
        blocks: [
          { type: 'text', body: ['The page follows the order in which a visitor builds confidence: who the business is, what it offers, proof of the work, what others say, how it works, where it operates, and how to ask for an estimate.'] },
          { type: 'definitions', items: [
            { term: 'Hero', body: 'States what the business does and where, with direct calls to action.' },
            { term: 'About', body: 'Introduces the people and experience behind the service.' },
            { term: 'Services', body: 'Lets visitors compare the four cleaning types.' },
            { term: 'Before & After', body: 'Shows real results as visual evidence.' },
            { term: 'Customer Reviews', body: 'Shares other customers’ experiences and lets visitors leave their own.' },
            { term: 'How it Works', body: 'Explains the request process before anyone commits.' },
            { term: 'Service Area', body: 'Answers whether the business covers the visitor’s location.' },
            { term: 'Request a Free Estimate', body: 'Collects the details needed to prepare a quote.' },
            { term: 'Closing CTA & Footer', body: 'Repeats the main action and the essential contact information.' },
          ] },
          { type: 'note', body: 'Navigation stays simple, and the main actions are reachable from several points on the page.' },
          { type: 'media', item: { ...m.overview, label: 'Image 07 — Website overview' }, caption: 'A walkthrough of the published website.' },
        ],
      },
      {
        id: 'experience', nav: 'Website', eyebrow: 'Visual design — Website experience',
        title: 'Designing a website that feels as considered as the service itself.',
        blocks: [
          { type: 'subhead', index: '01', title: 'Hero and first impression', body: 'The first screen presents the main message, photography and video, the business’s experience, its location and service areas, and the calls to action.' },
          { type: 'media', item: { ...m.heroResponsive, label: 'Image 08 — Hero, desktop and mobile' } },
          { type: 'subhead', index: '02', title: 'Service exploration', body: 'An interactive selector organizes Standard, Deep, Move-out and Vacation Rental Cleaning. Visitors explore each service with its own image and description.' },
          { type: 'media', item: { ...m.services, label: 'Image 09 — Service selector' } },
          { type: 'subhead', index: '03', title: 'Before & After', body: 'Interactive comparison sliders let visitors drag between before and after photos of real jobs, the most direct evidence of the quality of the work.' },
          { type: 'gallery', items: [
            { item: { ...m.beforeAfterA, label: 'Image 10 — Comparison, initial state' } },
            { item: { ...m.beforeAfterB, label: 'Image 11 — Comparison, after sliding' } },
          ] },
          { type: 'subhead', index: '04', title: 'Customer reviews', body: 'Visitors can read published reviews and submit their own, with a rating and a comment. New reviews don’t appear right away: they go through moderation first.' },
          { type: 'gallery', items: [
            { item: { ...m.reviews, label: 'Image 12 — Public reviews' } },
            { item: { ...m.reviewForm, label: 'Image 13 — Review form' } },
          ] },
          { type: 'subhead', index: '05', title: 'How it works and service area', body: 'A short step sequence explains the request process, and a dedicated section shows which areas the business covers.' },
          { type: 'gallery', items: [
            { item: { ...m.howItWorks, label: 'Image 14 — Request process' } },
            { item: { ...m.serviceArea, label: 'Image 15 — Service area' } },
          ] },
          { type: 'subhead', index: '06', title: 'Estimate request', body: 'Visitors share their name, service type, ZIP code or area, and a description of the property and the job. The form prepares a request to continue by text message.' },
          { type: 'split', title: 'A request, not a false booking', body: 'Sending the form doesn’t confirm an appointment. Shine Cleaning reviews the details and coordinates the estimate, day and time directly with the customer, and the form says so.', item: { ...m.estimate, label: 'Image 16 — Estimate form' } },
          { type: 'media', item: { ...m.sms, label: 'Image 17 — Prepared SMS (personal data hidden)' } },
        ],
      },
      {
        id: 'responsive', nav: 'Responsive', eyebrow: 'Responsive design',
        title: 'A consistent experience, from desktop to mobile.',
        blocks: [
          { type: 'text', body: ['Many visitors check services and ask for information from their phone, so every part of the site adapts to the screen: navigation, type hierarchy, image composition, the service selector, the Before & After sliders, the forms, the reviews, and spacing.'] },
          { type: 'media', item: { ...m.responsive, label: 'Image 18 — Desktop, tablet and mobile' } },
        ],
      },
      {
        id: 'development', nav: 'Development', eyebrow: 'Development — Technical implementation',
        title: 'From interface design to a working product.',
        blocks: [
          { type: 'text', body: ['I built the public site with HTML, CSS and JavaScript. To extend what it could do, I added a backend with Cloudflare Workers and a D1 database.'] },
          { type: 'flow', wide: true, items: [
            { title: 'Public website', list: ['HTML, CSS, JavaScript', 'Forms and interactions'] },
            { title: 'Cloudflare Worker', list: ['API and request handling', 'Review system', 'Admin operations'] },
            { title: 'Cloudflare D1', list: ['Stored reviews', 'Moderation states'] },
            { title: 'Admin dashboard', list: ['Sign-in', 'Review moderation', 'Content management'] },
          ], caption: 'Image 20 — The public site and the admin dashboard both talk to the Worker, which reads and writes the D1 database.' },
          { type: 'columns', items: [
            { title: 'Implemented features', ordered: true, list: ['Responsive navigation', 'Interactive service selector', 'Before & After sliders', 'Estimate form that prepares an SMS', 'Review submission', 'Review storage in D1'] },
            { title: ' ', ordered: false, list: ['Admin dashboard authentication', 'Review moderation', 'Publishing approved reviews', 'Managing rejected and deleted reviews'] },
          ] },
        ],
      },
      {
        id: 'admin', nav: 'Admin', eyebrow: 'Admin dashboard — Review management',
        title: 'Giving the business control beyond the public website.',
        blocks: [
          { type: 'text', body: ['A private dashboard lets Shine Cleaning manage the reviews it receives. It is an operational tool that complements the public site, and one of the things that sets this project apart from a conventional website.'] },
          { type: 'cards', items: [
            { title: 'Authentication', list: ['Sign-in', 'Protected admin area'] },
            { title: 'Dashboard', list: ['Review summary', 'Pending, approved and rejected counts', 'Recent reviews'] },
            { title: 'Moderation', list: ['Approve or reject', 'Manage deleted reviews', 'Restore from the trash'] },
            { title: 'Public display', list: ['Approved reviews can appear on the site', 'Selected reviews are shown publicly'] },
          ] },
          { type: 'flow', wide: true, items: [
            { title: 'Visitor submits a review' }, { title: 'Database stores it' }, { title: 'Admin is notified' }, { title: 'Admin reviews it' }, { title: 'Approved review goes public' },
          ] },
          { type: 'gallery', items: [
            { item: { ...m.adminDashboard, label: 'Image 22 — Admin dashboard' } },
            { item: { ...m.moderation, label: 'Image 23 — Review moderation' } },
          ] },
          { type: 'note', body: 'Names, phone numbers and any private data are hidden in every screenshot.' },
        ],
      },
      {
        id: 'production', nav: 'Production', eyebrow: 'SEO — Deployment — Production',
        title: 'Built, deployed and ready for real customers.',
        blocks: [
          { type: 'text', body: ['The project runs in production on Cloudflare. I also worked on how the site is presented and discovered in search and when shared.'] },
          { type: 'specs', items: [
            { label: 'Deployment', value: 'Cloudflare Worker, static site assets, D1 database, public and admin routes' },
            { label: 'Discovery', value: 'SEO metadata, meta description, Open Graph, canonical URL, favicon' },
            { label: 'Language', value: 'English by default; browsers can offer Spanish through Google Translate' },
          ] },
        ],
      },
      {
        id: 'result', nav: 'Result', eyebrow: 'Final result',
        title: 'A complete digital experience for a real local business.',
        blocks: [
          { type: 'text', body: ['The result is a published platform where visitors can learn about the services, read other customers’ experiences and contact the business, while the team manages reviews on its own.'] },
          { type: 'tags', label: 'What it brings together', items: ['Visual identity', 'Service presentation', 'Responsive experience', 'Before & After sliders', 'Review system', 'SMS estimate requests', 'Private admin dashboard', 'Database and backend', 'Production deployment'] },
          { type: 'media', item: { ...m.final, label: 'Image 27 — Final composition, desktop and mobile' } },
          { type: 'cta', body: 'The website is live and in use.', label: 'Visit the live website', href: live },
        ],
      },
      {
        id: 'reflection', nav: 'Reflection', eyebrow: 'Reflection — Learnings',
        title: 'What I learned from building beyond the interface.',
        blocks: [
          { type: 'lessons', items: [
            { title: 'Design for a real business', body: 'Working with an actual business meant connecting the information architecture to commercial goals: every section exists because a customer needs it before getting in touch.' },
            { title: 'Interaction should add value', body: 'The service selector and the Before & After sliders earn their place because they explain the service, not because they move.' },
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
      intro: 'Shine Cleaning necesitaba una presencia digital que comunicara la calidad de sus servicios de limpieza, mostrara resultados reales y facilitara el contacto con posibles clientes. Diseñé y desarrollé el sitio completo: identidad visual, interfaces responsivas, funciones interactivas y un sistema propio para administrar reseñas.',
      tags: ['Diseño web', 'Desarrollo frontend', 'Integración backend', 'Identidad de marca'],
      cta: { label: 'Visitar el sitio publicado', href: live },
      meta: [
        { label: 'Proyecto', value: 'Shine Cleaning — Asheville, Carolina del Norte' },
        { label: 'Mi rol', value: 'Identidad, UX/UI, diseño visual, frontend e integración backend, despliegue' },
        { label: 'Plataforma', value: 'Sitio web responsivo + panel administrativo privado' },
        { label: 'Tecnología', value: 'HTML, CSS, JavaScript, Cloudflare Workers, Cloudflare D1' },
        { label: 'Estado', value: 'Publicado' },
      ],
      media: { ...m.hero, label: 'Imagen 01 — Presentación del hero' },
    },
    chapters: [
      {
        id: 'context', nav: 'Contexto', eyebrow: 'Contexto — El negocio',
        title: 'Un negocio local de limpieza necesita más que una página de contacto.',
        blocks: [
          { type: 'text', body: [
            'Shine Cleaning ofrece limpieza estándar, profunda, de propiedades vacacionales y de salida en Asheville, Black Mountain, Hendersonville, Woodfin, Swannanoa y alrededores.',
            'La limpieza es un servicio en el que hay que confiar antes de pedir una cotización. El sitio tenía que responder las preguntas importantes desde la primera visita y funcionar como herramienta comercial, no como una tarjeta de presentación digital.',
          ] },
          { type: 'columns', items: [
            { title: 'Preguntas que el sitio debía responder', list: ['¿Qué servicios ofrece el negocio?', '¿Qué zonas atiende?', '¿Qué diferencia a su servicio?', '¿Cómo puedo ver la calidad del trabajo?', '¿Cómo solicito una cotización?', '¿Qué opinan otros clientes?'] },
            { title: 'El problema de diseño', ordered: true, list: ['Organizar varios servicios sin abrumar al visitante', 'Transmitir confianza con información y evidencia visual', 'Facilitar el contacto sin pasos innecesarios', 'Funcionar bien en dispositivos móviles', 'Permitir que el negocio administre sus reseñas'] },
          ] },
          { type: 'media', item: { ...m.context, label: 'Imagen 02 — Contexto y estructura de contenido' } },
        ],
      },
      {
        id: 'challenge', nav: 'Reto', eyebrow: 'Reto de diseño',
        title: 'Convertir un servicio en una experiencia en la que los clientes confíen.',
        blocks: [
          { type: 'text', body: ['El reto era conectar tres aspectos en una sola experiencia:'] },
          { type: 'cards', items: [
            { title: 'Comunicación', body: 'Explicar los servicios, dónde trabaja el negocio y cómo solicitar una cotización.' },
            { title: 'Confianza', body: 'Usar fotografías, resultados reales, información del negocio y reseñas para generar confianza.' },
            { title: 'Funcionalidad', body: 'Facilitar el contacto y permitir que el negocio administre las reseñas que recibe.' },
          ] },
        ],
      },
      {
        id: 'identity', nav: 'Identidad', eyebrow: 'Identidad de marca — Dirección visual',
        title: 'Una identidad visual limpia, cercana y profesional.',
        blocks: [
          { type: 'text', body: [
            'Diseñé el logo de Shine Cleaning en Figma y construí el sitio a partir de él. La identidad funciona como parte del sistema visual del sitio: sus colores, tipografía y elementos gráficos se mantienen en cada sección, para que el negocio sea reconocible desde la primera pantalla hasta el formulario de cotización.',
          ] },
          { type: 'gallery', items: [
            { item: { ...m.logo, label: 'Imagen 04 — Presentación del logo' }, caption: 'Logo principal, versiones alternativas y uso sobre fondos claros y oscuros.' },
            { item: { ...m.identity, label: 'Imagen 05 — Sistema de identidad visual' }, caption: 'Paleta de color, tipografía y aplicaciones en el sitio.' },
          ] },
        ],
      },
      {
        id: 'structure', nav: 'Estructura', eyebrow: 'UX — Arquitectura de información',
        title: 'Que cada servicio y cada siguiente paso sean fáciles de encontrar.',
        blocks: [
          { type: 'text', body: ['La página sigue el orden en que un visitante gana confianza: quién es el negocio, qué ofrece, pruebas del trabajo, qué opinan otros, cómo funciona, dónde trabaja y cómo pedir una cotización.'] },
          { type: 'definitions', items: [
            { term: 'Hero', body: 'Dice qué hace el negocio y dónde, con llamadas a la acción directas.' },
            { term: 'About', body: 'Presenta a las personas y la experiencia detrás del servicio.' },
            { term: 'Services', body: 'Permite comparar los cuatro tipos de limpieza.' },
            { term: 'Before & After', body: 'Muestra resultados reales como evidencia visual.' },
            { term: 'Customer Reviews', body: 'Comparte experiencias de otros clientes y permite dejar la propia.' },
            { term: 'How it Works', body: 'Explica el proceso de solicitud antes de comprometerse.' },
            { term: 'Service Area', body: 'Responde si el negocio cubre la ubicación del visitante.' },
            { term: 'Request a Free Estimate', body: 'Reúne los datos necesarios para preparar una cotización.' },
            { term: 'Closing CTA y Footer', body: 'Repiten la acción principal y la información de contacto esencial.' },
          ] },
          { type: 'note', body: 'La navegación es sencilla y las acciones principales están disponibles desde varios puntos de la página.' },
          { type: 'media', item: { ...m.overview, label: 'Imagen 07 — Vista general del sitio' }, caption: 'Recorrido por el sitio publicado.' },
        ],
      },
      {
        id: 'experience', nav: 'Sitio web', eyebrow: 'Diseño visual — Experiencia del sitio',
        title: 'Un sitio tan cuidado como el servicio que ofrece.',
        blocks: [
          { type: 'subhead', index: '01', title: 'Hero y primera impresión', body: 'La primera pantalla presenta el mensaje principal, fotografía y video, la experiencia del negocio, su ubicación y zonas de servicio, y las llamadas a la acción.' },
          { type: 'media', item: { ...m.heroResponsive, label: 'Imagen 08 — Hero en escritorio y móvil' } },
          { type: 'subhead', index: '02', title: 'Exploración de servicios', body: 'Un selector interactivo organiza Standard, Deep, Move-out y Vacation Rental Cleaning. Cada servicio se explora con su propia imagen y descripción.' },
          { type: 'media', item: { ...m.services, label: 'Imagen 09 — Selector de servicios' } },
          { type: 'subhead', index: '03', title: 'Before & After', body: 'Comparadores interactivos permiten deslizar entre fotos de antes y después de trabajos reales: la evidencia más directa de la calidad del trabajo.' },
          { type: 'gallery', items: [
            { item: { ...m.beforeAfterA, label: 'Imagen 10 — Comparador, estado inicial' } },
            { item: { ...m.beforeAfterB, label: 'Imagen 11 — Comparador, después de deslizar' } },
          ] },
          { type: 'subhead', index: '04', title: 'Reseñas de clientes', body: 'Los visitantes pueden leer reseñas publicadas y enviar la suya con una valoración y un comentario. Las nuevas no aparecen de inmediato: primero pasan por moderación.' },
          { type: 'gallery', items: [
            { item: { ...m.reviews, label: 'Imagen 12 — Reseñas públicas' } },
            { item: { ...m.reviewForm, label: 'Imagen 13 — Formulario de reseñas' } },
          ] },
          { type: 'subhead', index: '05', title: 'Cómo funciona y zona de servicio', body: 'Una secuencia breve explica el proceso de solicitud, y una sección dedicada muestra qué zonas cubre el negocio.' },
          { type: 'gallery', items: [
            { item: { ...m.howItWorks, label: 'Imagen 14 — Proceso de solicitud' } },
            { item: { ...m.serviceArea, label: 'Imagen 15 — Zona de servicio' } },
          ] },
          { type: 'subhead', index: '06', title: 'Solicitud de cotización', body: 'El visitante indica su nombre, el tipo de servicio, su código postal o zona, y una descripción de la propiedad y del trabajo. El formulario prepara una solicitud para continuar por mensaje de texto.' },
          { type: 'split', title: 'Una solicitud, no una reserva falsa', body: 'Enviar el formulario no confirma una cita. Shine Cleaning revisa la información y coordina directamente con el cliente el presupuesto, el día y el horario, y el formulario lo dice con claridad.', item: { ...m.estimate, label: 'Imagen 16 — Formulario de cotización' } },
          { type: 'media', item: { ...m.sms, label: 'Imagen 17 — SMS preparado (datos personales ocultos)' } },
        ],
      },
      {
        id: 'responsive', nav: 'Responsive', eyebrow: 'Diseño responsivo',
        title: 'Una experiencia consistente, del escritorio al móvil.',
        blocks: [
          { type: 'text', body: ['Muchas personas consultan servicios y piden información desde el teléfono, así que cada parte del sitio se adapta a la pantalla: navegación, jerarquía tipográfica, composición de imágenes, selector de servicios, comparadores Before & After, formularios, reseñas y espaciado.'] },
          { type: 'media', item: { ...m.responsive, label: 'Imagen 18 — Escritorio, tablet y móvil' } },
        ],
      },
      {
        id: 'development', nav: 'Desarrollo', eyebrow: 'Desarrollo — Implementación técnica',
        title: 'Del diseño de interfaz a un producto que funciona.',
        blocks: [
          { type: 'text', body: ['Desarrollé el sitio público con HTML, CSS y JavaScript. Para ampliar sus funciones agregué un backend con Cloudflare Workers y una base de datos D1.'] },
          { type: 'flow', wide: true, items: [
            { title: 'Sitio público', list: ['HTML, CSS, JavaScript', 'Formularios e interacciones'] },
            { title: 'Cloudflare Worker', list: ['API y procesamiento de solicitudes', 'Sistema de reseñas', 'Operaciones administrativas'] },
            { title: 'Cloudflare D1', list: ['Reseñas almacenadas', 'Estados de moderación'] },
            { title: 'Panel administrativo', list: ['Inicio de sesión', 'Moderación de reseñas', 'Administración de contenido'] },
          ], caption: 'Imagen 20 — El sitio público y el panel administrativo se comunican con el Worker, que lee y escribe en la base de datos D1.' },
          { type: 'columns', items: [
            { title: 'Funciones implementadas', ordered: true, list: ['Navegación responsiva', 'Selector interactivo de servicios', 'Comparadores Before & After', 'Formulario de cotización que prepara un SMS', 'Envío de reseñas', 'Almacenamiento de reseñas en D1'] },
            { title: ' ', list: ['Autenticación del panel administrativo', 'Moderación de reseñas', 'Publicación de reseñas aprobadas', 'Administración de reseñas rechazadas y eliminadas'] },
          ] },
        ],
      },
      {
        id: 'admin', nav: 'Panel', eyebrow: 'Panel administrativo — Gestión de reseñas',
        title: 'Darle al negocio control más allá del sitio público.',
        blocks: [
          { type: 'text', body: ['Un panel privado permite a Shine Cleaning administrar las reseñas que recibe. Es una herramienta operativa que complementa el sitio público, y una de las cosas que distinguen este proyecto de un sitio web convencional.'] },
          { type: 'cards', items: [
            { title: 'Autenticación', list: ['Inicio de sesión', 'Área administrativa protegida'] },
            { title: 'Dashboard', list: ['Resumen de reseñas', 'Contadores de pendientes, aprobadas y rechazadas', 'Reseñas recientes'] },
            { title: 'Moderación', list: ['Aprobar o rechazar', 'Administrar reseñas eliminadas', 'Restaurar desde la papelera'] },
            { title: 'Publicación', list: ['Las reseñas aprobadas pueden aparecer en el sitio', 'Se muestran las reseñas seleccionadas'] },
          ] },
          { type: 'flow', wide: true, items: [
            { title: 'El visitante envía una reseña' }, { title: 'La base de datos la guarda' }, { title: 'El administrador recibe un aviso' }, { title: 'El administrador la revisa' }, { title: 'La reseña aprobada se publica' },
          ] },
          { type: 'gallery', items: [
            { item: { ...m.adminDashboard, label: 'Imagen 22 — Panel administrativo' } },
            { item: { ...m.moderation, label: 'Imagen 23 — Moderación de reseñas' } },
          ] },
          { type: 'note', body: 'En todas las capturas se ocultan nombres, teléfonos y cualquier dato privado.' },
        ],
      },
      {
        id: 'production', nav: 'Producción', eyebrow: 'SEO — Despliegue — Producción',
        title: 'Construido, publicado y listo para clientes reales.',
        blocks: [
          { type: 'text', body: ['El proyecto funciona en producción sobre Cloudflare. También trabajé en cómo se presenta el sitio y cómo se descubre en buscadores y al compartirse.'] },
          { type: 'specs', items: [
            { label: 'Despliegue', value: 'Cloudflare Worker, assets estáticos, base de datos D1, rutas públicas y administrativas' },
            { label: 'Descubrimiento', value: 'Metadata SEO, meta description, Open Graph, URL canónica, favicon' },
            { label: 'Idioma', value: 'Inglés por defecto; el navegador puede ofrecer español con Google Translate' },
          ] },
        ],
      },
      {
        id: 'result', nav: 'Resultado', eyebrow: 'Resultado final',
        title: 'Una experiencia digital completa para un negocio local real.',
        blocks: [
          { type: 'text', body: ['El resultado es una plataforma publicada donde los visitantes conocen los servicios, leen experiencias de otros clientes y contactan al negocio, mientras el equipo administra las reseñas por su cuenta.'] },
          { type: 'tags', label: 'Lo que reúne', items: ['Identidad visual', 'Presentación de servicios', 'Experiencia responsiva', 'Comparadores Before & After', 'Sistema de reseñas', 'Cotizaciones por SMS', 'Panel administrativo privado', 'Base de datos y backend', 'Publicación en producción'] },
          { type: 'media', item: { ...m.final, label: 'Imagen 27 — Composición final, escritorio y móvil' } },
          { type: 'cta', body: 'El sitio está publicado y en uso.', label: 'Visitar el sitio publicado', href: live },
        ],
      },
      {
        id: 'reflection', nav: 'Reflexión', eyebrow: 'Reflexión — Aprendizajes',
        title: 'Lo que aprendí al construir más allá de la interfaz.',
        blocks: [
          { type: 'lessons', items: [
            { title: 'Diseñar para un negocio real', body: 'Trabajar con un negocio real implicó conectar la arquitectura de información con objetivos comerciales: cada sección existe porque un cliente la necesita antes de contactar.' },
            { title: 'La interacción debe aportar', body: 'El selector de servicios y los comparadores Before & After se justifican porque explican el servicio, no porque se muevan.' },
            { title: 'Frontend, backend y datos', body: 'Construir el sistema de reseñas me enseñó cómo dependen entre sí la interfaz, el Worker y la base de datos, y qué necesita un flujo de moderación para ser confiable.' },
            { title: 'Herramientas para quien opera el sitio', body: 'Diseñar el panel administrativo, y publicar y mantener un producto real, me mostró que un producto digital también sirve al equipo que lo opera.' },
          ] },
          { type: 'note', body: 'No se han medido métricas de conversión, crecimiento ni satisfacción, así que aquí no se afirma ninguna.' },
        ],
      },
    ],
  },
}
