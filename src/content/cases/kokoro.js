// Kokoro Cakes & Desserts — case study content (EN/ES). Product design concept with a defined
// brand direction, product strategy and requirements, and an interactive front-end prototype
// (RichardPlata/kokoro-app: React + Vite, mock data, no backend).
// Research and user testing are not done yet, and the copy says so.
// Chapter `status`: 'defined' (decision taken) · 'hypothesis' (to be validated) · 'in-progress'.
// Implemented / simulated / planned follows KOKORO_ASSET_MANIFEST.md. Custom cake design and
// marketplaces are out of scope. Do not use the previous Kokoro Bake Studio images.
// Colors and typefaces come from the prototype's tokens.css; the logo files from its public/brand.
import { kokoroMedia as k } from '../../data/portfolioMedia.js'

// Optional slot: hidden until an asset is supplied.
const o = (ratio = '16/9') => ({ src: null, ratio, optional: true })
const demoUrl = 'https://kokoro-app-2026.vercel.app/'

const cover = { ratio: '16/9', comp: { kind: 'phones', bg: '#FBE6E3', phoneWidth: '22%', phones: [{ src: k.home }, { src: k.product }, { src: k.seasonal }] } }
const video = { src: k.video, poster: k.poster, type: 'video', controls: true, ratio: '16/9' }

const swatches = [
  { name: 'Cherry 700 — action, logo', value: '#A83F48' },
  { name: 'Cocoa 900 — text', value: '#382522' },
  { name: 'Cocoa 50 — canvas', value: '#FFF8F0' },
  { name: 'Cherry 100 — tint', value: '#FBE6E3' },
  { name: 'Talavera 700 — links', value: '#315C72' },
  { name: 'Sakura 400 — seasonal', value: '#E9A3B4' },
]
const swatchesEs = [
  { name: 'Cherry 700 — acción, logo', value: '#A83F48' },
  { name: 'Cocoa 900 — texto', value: '#382522' },
  { name: 'Cocoa 50 — fondo', value: '#FFF8F0' },
  { name: 'Cherry 100 — tinte', value: '#FBE6E3' },
  { name: 'Talavera 700 — enlaces', value: '#315C72' },
  { name: 'Sakura 400 — temporada', value: '#E9A3B4' },
]

export default {
  slug: 'kokoro',
  title: 'Kokoro Cakes & Desserts',
  accent: '#C94F55',

  en: {
    cover: {
      label: 'Product design concept',
      subtitle: 'A digital bakery experience exploring the intersection of Mexican and Japanese pastry, built around creative flavors, seasonal collections and meaningful moments.',
      intro: 'Kokoro Cakes & Desserts is a digital product concept for a single bakery: a place to discover creative desserts and order them in advance. It turns an earlier five-screen ordering concept into a complete product proposal, with a defined brand direction, product strategy and requirements.',
      tags: ['Product Design', 'UX/UI', 'Brand Identity', 'E-commerce'],
      meta: [
        { label: 'Category', value: 'Product Design · UX/UI' },
        { label: 'Role', value: 'Product Designer' },
        { label: 'Scope', value: 'Research, UX/UI, Design System and Prototyping' },
        { label: 'Status', value: 'Product direction defined · interactive prototype' },
      ],
      cta: { label: 'Open the prototype', href: demoUrl },
      media: { ...cover, label: 'Kokoro prototype', alt: 'Three screens of the Kokoro prototype: Home with the spring collection, the Matcha Tres Leches product page and the Sakura × Fresas con Crema collection.' },
    },
    chapters: [
      {
        id: 'overview', nav: 'Overview', eyebrow: 'Project overview',
        title: 'A bakery app with its own culinary point of view.',
        blocks: [
          { type: 'text', body: [
            'Kokoro explores how a bakery can combine Mexican and Japanese culinary inspiration through a permanent menu and seasonal collections, while giving customers a clear and convenient way to order.',
            'Where it helps, chapters are marked as a decision already taken, a hypothesis to validate, or the next stage of the project.',
          ] },
          { type: 'specs', items: [
            { label: 'Product', value: 'Mobile bakery ordering experience' },
            { label: 'Audience', value: 'Latino and multicultural families, plus dessert enthusiasts' },
            { label: 'Market', value: 'Michigan, USA' },
            { label: 'Languages', value: 'English and Spanish' },
            { label: 'Business model', value: 'Single bakery with delivery' },
            { label: 'Culinary direction', value: 'Mexican × Japanese fusion' },
          ] },
        ],
      },
      {
        id: 'brand', nav: 'Brand', eyebrow: 'Brand & business context',
        title: 'Kokoro means heart.',
        blocks: [
          { type: 'text', body: [
            'Kokoro takes its name from the Japanese word for heart and explores the relationship between Mexican culinary heritage and Japanese pastry influences — between heritage, curiosity, celebration and care.',
            'An earlier identity exploration combined Japanese minimalism with Mexican references, particularly Talavera, and set a warm, curious and contemporary personality. The digital product builds on that foundation and translates it into a practical shopping experience.',
          ] },
          { type: 'tags', label: 'Brand personality', items: ['Warm', 'Curious', 'Nostalgic', 'Contemporary', 'Creative', 'Experimental'] },
          { type: 'logos', items: [
            { src: k.logoLight, alt: 'Kokoro Cakes & Desserts logo in cherry', label: 'Primary · on light', bg: '#FFF8F0' },
            { src: k.logoDark, alt: 'Kokoro Cakes & Desserts logo in white', label: 'On dark', bg: '#A83F48', ink: '#FBE6E3' },
            { src: k.logoInk, alt: 'Kokoro Cakes & Desserts logo in cocoa', label: 'Ink', bg: '#FBF1E7' },
          ], caption: 'The Kokoro wordmark draws the second “o” as a heart. Three color versions, as used in the app.' },
        ],
      },
      {
        id: 'opportunity', nav: 'Opportunity', eyebrow: 'The product opportunity',
        title: 'From one ordering flow to a complete product.',
        blocks: [
          { type: 'text', body: [
            'The first version of Kokoro was a five-screen mobile concept built around customizing a cake. It showed an ordering flow, but not a product: there was no catalog strategy, no account, no delivery, no reason to come back.',
            'The redesign removes cake customization and widens the question: what does a bakery with its own culinary point of view need in order to be discovered, ordered from and returned to?',
          ] },
          { type: 'tags', label: 'Areas the redesign explores', items: ['Product discovery', 'Permanent and seasonal catalog', 'Cross-cultural pastry differentiation', 'Advance ordering', 'Delivery', 'Customer accounts', 'Product information', 'Loyalty', 'Post-purchase experience'] },
          { type: 'note', body: 'These are areas to explore, not validated user problems.' },
          { type: 'media', item: { ...o('16/9'), label: 'Product opportunity — diagram' } },
        ],
      },
      {
        id: 'research', nav: 'Research', eyebrow: 'Research & discovery', status: 'in-progress',
        title: 'What the research needs to answer.',
        blocks: [
          { type: 'text', body: ['Research will look at real bakeries, pastry brands and creators working with Mexican-Japanese and related cross-cultural flavors. It is planned around the questions the product depends on:'] },
          { type: 'cards', items: [
            { title: 'Culinary', body: 'How can flavors, ingredients, textures and presentation be combined so the fusion feels both familiar and new?' },
            { title: 'Competitors', body: 'How do bakeries and dessert brands present catalogs, seasonal products and ordering today?' },
            { title: 'Audience', body: 'What do families need to choose desserts for gatherings and celebrations with confidence?' },
            { title: 'Ordering', body: 'What information — ingredients, allergens, preparation time, delivery — has to be clear before someone pays?' },
            { title: 'Business', body: 'Which parts of the catalog should be permanent, and which belong to seasonal collections?' },
            { title: 'Market', body: 'Where are the opportunities for a single bakery with a cross-cultural menu?' },
          ] },
          { type: 'gallery', items: [
            { item: { ...o('4/3'), label: 'Culinary research — board' } },
            { item: { ...o('4/3'), label: 'Competitor benchmarking — board' } },
          ] },
        ],
      },
      {
        id: 'problem', nav: 'Problem', eyebrow: 'Problem definition', status: 'hypothesis',
        title: 'Starting hypotheses, not conclusions.',
        blocks: [
          { type: 'text', body: ['The problem statement will be written once research is done. Until then, the project works from hypotheses that the research is meant to confirm or reject:'] },
          { type: 'columns', items: [
            { title: 'Audience hypotheses', list: ['Primary: Latino and multicultural families in Michigan', 'Secondary: people interested in creative pastry, seasonal products and gifts'] },
            { title: 'Needs to investigate', list: ['Discover products with familiar and new flavors', 'Find desserts for family gatherings and celebrations', 'Order conveniently', 'Understand ingredients and allergens', 'Know clearly when and how an order arrives'] },
          ] },
          { type: 'note', body: 'These audiences and needs are hypotheses, not validated personas or research findings.' },
          { type: 'media', item: { ...o('21/9'), label: 'Problem definition — needs, pain points and How Might We' } },
        ],
      },
      {
        id: 'strategy', nav: 'Strategy', eyebrow: 'Product strategy', status: 'defined',
        title: 'Two product lines, one clear experience.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Core menu', body: 'Experimental but accessible. A permanent menu of recognizable flavors in unexpected combinations.' },
            { title: 'Seasonal collections', body: 'Creative, limited-time and more experimental — for Halloween, Thanksgiving, Christmas and other celebrations. They complement the core menu and never replace it.' },
          ] },
          { type: 'columns', items: [
            { title: 'Decisions taken', list: ['A single bakery with its own catalog', 'Delivery as the fulfillment model', 'A bilingual experience, English and Spanish', 'Browsing is open; an account is required to order'] },
            { title: 'Out of scope', list: ['Marketplace or multi-vendor platform', 'A platform for independent bakers', 'Custom cake design or configuration'] },
          ] },
          { type: 'media', item: { ...o('16/9'), label: 'Product strategy — feature prioritization' } },
        ],
      },
      {
        id: 'scope', nav: 'Scope', eyebrow: 'Product scope', status: 'defined',
        title: 'What the product will include.',
        blocks: [
          { type: 'text', body: ['These are the requirements defined for the product. The interactive prototype covers most of them with mock data; the Prototype chapter lists what works today, what is simulated and what is still planned.'] },
          { type: 'cards', items: [
            { title: 'Catalog & discovery', list: ['Permanent menu and seasonal collections', 'Cakes, cupcakes, cookies, brownies & bars, Japanese- and Mexican-inspired desserts', 'Editorial home: featured, best sellers, new, seasonal favorites, staff picks'] },
            { title: 'Product details', list: ['Photos, description and price', 'Ingredients and allergens', 'Sizes, verified dietary labels and availability'] },
            { title: 'Search & filters', list: ['By name or ingredient', 'By category, availability and dietary preference', 'Combined filters'] },
            { title: 'Accounts', list: ['Email and password, Google or Apple sign-in', 'Wishlist', 'Cart that persists after closing the app'] },
            { title: 'Ordering & payment', list: ['Advance ordering with dates and deadlines', 'Delivery', 'Cards, Apple Pay, Google Pay or payment on delivery'] },
            { title: 'After the purchase', list: ['Tracking: confirmed, preparing, ready, out for delivery, delivered', 'Product reviews with 1–5 stars', 'Recommendations, automatic seasonal promotions, loyalty points'] },
          ] },
          { type: 'legend', items: [
            { status: 'Hypothesis', body: 'Most orders placed 48–72 hours before delivery — an initial operational assumption, not a validated business policy.' },
            { status: 'Hypothesis', body: 'Delivery to several nearby locations — part of the experimental product, with no defined service area or fees.' },
          ] },
          { type: 'note', body: 'No coupon codes in the initial scope; promotions apply automatically.' },
        ],
      },
      {
        id: 'architecture', nav: 'Architecture', eyebrow: 'Information architecture',
        title: 'How the catalog and the order fit together.',
        blocks: [
          { type: 'text', body: ['The prototype is organized in five tabs — Home, Menu, Cart, Orders and Account. A delivery plan, a ZIP code and a date, sits on top of the catalog and decides what can be ordered. After checkout, an order moves through the tracking states defined in the requirements:'] },
          { type: 'flow', wide: true, items: [
            { title: 'Order confirmed' }, { title: 'Preparing' }, { title: 'Ready for delivery' }, { title: 'Out for delivery' }, { title: 'Delivered' },
          ], caption: 'Order tracking states. In the prototype, the status advances with a visible demo control, not in real time.' },
          { type: 'gallery', items: [
            { item: { ...o('4/3'), label: 'Information architecture' } },
            { item: { ...o('4/3'), label: 'User flow' } },
          ] },
        ],
      },
      {
        id: 'ux', nav: 'UX', eyebrow: 'UX design',
        title: 'Turning requirements into usable journeys.',
        blocks: [
          { type: 'text', body: ['The requirements became the journeys the prototype covers: discovery, product details, search and filters, cart, checkout, order tracking and account. Four decisions shape most of them:'] },
          { type: 'cards', items: [
            { title: 'The date comes first', body: 'The delivery plan stays at the top of Home and the Menu, and the catalog can show only what arrives on that date.' },
            { title: 'Lead time in plain words', body: 'Each product says when it arrives, how long it needs to be prepared and the order-by deadline.' },
            { title: 'A flavor bridge', body: 'Every dessert names both sides of the fusion, such as tres leches ↔ Uji matcha.' },
            { title: 'A cart that checks again', body: 'If an item sells out for the chosen date, the cart says so and offers the next available day.' },
          ] },
          { type: 'media', item: { ...o('16/9'), label: 'Wireframes — key journeys' } },
        ],
      },
      {
        id: 'design-system', nav: 'Design system', eyebrow: 'Design system',
        title: 'A reusable foundation for the app.',
        blocks: [
          { type: 'text', body: ['Kokoro DS, the design system in Figma, holds the foundations — color, typography and spacing — and the components of the app. The prototype uses the same tokens in code, so the brand stays consistent from the catalog to checkout.'] },
          { type: 'swatches', caption: 'Color tokens, taken from the prototype (tokens.css).', items: swatches },
          { type: 'specs', items: [
            { label: 'Fraunces', value: 'Serif for display text and headings — warm and editorial' },
            { label: 'DM Sans', value: 'Interface, body text, labels and prices' },
            { label: 'Seasonal', value: 'Sakura tones mark limited-time collections, apart from the permanent menu' },
          ] },
          { type: 'gallery', items: [
            { item: { ...o('4/3'), label: 'Design system — foundations' } },
            { item: { ...o('4/3'), label: 'Design system — components' } },
          ] },
        ],
      },
      {
        id: 'ui', nav: 'UI', eyebrow: 'UI design',
        title: 'The screens, group by group.',
        blocks: [
          { type: 'note', body: 'Screens from the interactive prototype, with mock data — not a released application.' },
          { type: 'subhead', index: '01', title: 'Discover', body: 'Home opens with the delivery plan and the current seasonal collection. The Menu filters by category and by the chosen date, and every product page leads with timing and sizes.' },
          { type: 'screens', items: [
            { src: k.home, alt: 'Home screen: delivery plan, “What are we celebrating?”, the spring collection and categories.', caption: 'Home' },
            { src: k.catalog, alt: 'Menu screen: search, category chips, date filter and product grid with availability.', caption: 'Menu' },
            { src: k.categories, alt: 'Menu filtered to cakes.', caption: 'Category: Cakes' },
            { src: k.seasonal, alt: 'Spring collection Sakura × Fresas con Crema with its products.', caption: 'Seasonal collection' },
            { src: k.product, alt: 'Matcha Tres Leches product page with arrival time, preparation notice and sizes.', caption: 'Product details' },
          ] },
          { type: 'subhead', index: '02', title: 'Decide and order', body: 'Filters cover allergens, dietary labels and how Mexican or Japanese a dessert leans. The cart checks the date again, checkout takes three steps and tracking shows where the order is.' },
          { type: 'screens', items: [
            { src: k.filters, alt: 'Filters sheet with availability, allergens, dietary labels, flavor lean and category.', caption: 'Search & filters' },
            { src: k.wishlist, alt: 'Wishlist with four saved desserts.', caption: 'Wishlist' },
            { src: k.cart, alt: 'Cart with a sold-out item for the chosen date and the next available day.', caption: 'Cart' },
            { src: k.checkout, alt: 'Checkout step 2 of 3: payment options and order totals.', caption: 'Checkout' },
            { src: k.tracking, alt: 'Order tracking with the delivery window and the status timeline at Preparing.', caption: 'Order tracking' },
          ] },
        ],
      },
      {
        id: 'prototype', nav: 'Prototype', eyebrow: 'Prototype & development',
        title: 'From design documentation to a working prototype.',
        blocks: [
          { type: 'text', body: ['The app was prototyped with support from Claude Code, following the design documentation and the product requirements. It is a front-end prototype built with React and Vite, with mock data and no backend. Its calendar is fixed to Tuesday, March 10, 2026, with delivery planned for Saturday, March 14.'] },
          { type: 'media', item: { ...video, label: 'Kokoro prototype walkthrough video' }, caption: 'Walkthrough of the prototype, about 50 seconds: Home, the Menu and its categories, a product page, the spring collection, the cart, sign-in, checkout and the order confirmation. No sound.' },
          { type: 'columns', items: [
            { title: 'Works in the prototype (mock data)', list: ['English and Spanish', 'Delivery plan: ZIP code, date and window', 'Home, Menu, search and filters', 'Product details, wishlist and cart with date checks', '3-step checkout, confirmation and order tracking', 'Orders history, account and rewards balance'] },
            { title: 'Simulated', list: ['Sign-in is a single tap and creates no account', 'Payments are not processed', 'Tracking advances with a demo control', 'Ratings and review counts are illustrative'] },
          ] },
          { type: 'columns', items: [
            { title: 'Planned, not in the prototype', list: ['Product photography (illustrations for now)', 'New arrivals and staff picks on Home', 'Writing reviews and redeeming points', 'Email sign-up, saved addresses and payment methods', 'Backend, notifications and real delivery tracking'] },
          ] },
          { type: 'cta', body: 'The prototype opens in the browser and works best at phone size.', label: 'Open the Kokoro prototype', href: demoUrl },
        ],
      },
      {
        id: 'testing', nav: 'Testing', eyebrow: 'Testing & validation', status: 'in-progress',
        title: 'How the experience will be validated.',
        blocks: [
          { type: 'text', body: ['Validation will cover usability testing, functional testing, accessibility and visual consistency, and the iterations that come out of them.'] },
          { type: 'note', body: 'Testing has not been carried out yet. Findings will be added here once it has.' },
        ],
      },
      {
        id: 'reflection', nav: 'Reflection', eyebrow: 'Outcome & reflection',
        title: 'A defined product direction.',
        blocks: [
          { type: 'text', body: ['Kokoro brings together a brand foundation, a product strategy — a single bakery, a permanent menu and seasonal collections, delivery, a bilingual experience — a complete set of requirements, and an interactive prototype that covers discovering, ordering and tracking with mock data.', 'What it is not yet: research has not been carried out, the experience has not been tested with users, and the prototype has no backend, real payments or product photography. Outcomes and learnings will be added here once there is evidence to support them.'] },
        ],
      },
    ],
  },

  es: {
    cover: {
      label: 'Concepto de diseño de producto',
      subtitle: 'Una experiencia digital de repostería que explora el cruce entre la pastelería mexicana y japonesa, construida alrededor de sabores creativos, colecciones de temporada y momentos significativos.',
      intro: 'Kokoro Cakes & Desserts es un concepto de producto digital para una sola pastelería: un lugar para descubrir postres creativos y pedirlos con anticipación. Convierte un concepto anterior de pedido en cinco pantallas en una propuesta de producto completa, con dirección de marca, estrategia de producto y requisitos definidos.',
      tags: ['Diseño de producto', 'UX/UI', 'Identidad de marca', 'E-commerce'],
      meta: [
        { label: 'Categoría', value: 'Diseño de producto · UX/UI' },
        { label: 'Rol', value: 'Product Designer' },
        { label: 'Alcance', value: 'Investigación, UX/UI, sistema de diseño y prototipado' },
        { label: 'Estado', value: 'Dirección de producto definida · prototipo interactivo' },
      ],
      cta: { label: 'Abrir el prototipo', href: demoUrl },
      media: { ...cover, label: 'Prototipo de Kokoro', alt: 'Tres pantallas del prototipo de Kokoro: Home con la colección de primavera, la página del Matcha Tres Leches y la colección Sakura × Fresas con Crema.' },
    },
    chapters: [
      {
        id: 'overview', nav: 'Resumen', eyebrow: 'Resumen del proyecto',
        title: 'Una app de pastelería con un punto de vista culinario propio.',
        blocks: [
          { type: 'text', body: [
            'Kokoro explora cómo una pastelería puede combinar inspiración culinaria mexicana y japonesa a través de un menú permanente y colecciones de temporada, ofreciendo una forma clara y cómoda de hacer pedidos.',
            'Donde aporta contexto, los capítulos se marcan como decisión tomada, hipótesis por validar o siguiente etapa del proyecto.',
          ] },
          { type: 'specs', items: [
            { label: 'Producto', value: 'Experiencia móvil de pedidos de pastelería' },
            { label: 'Público', value: 'Familias latinas y multiculturales, y amantes de los postres' },
            { label: 'Mercado', value: 'Michigan, EE. UU.' },
            { label: 'Idiomas', value: 'Inglés y español' },
            { label: 'Modelo de negocio', value: 'Una sola pastelería con entrega a domicilio' },
            { label: 'Dirección culinaria', value: 'Fusión México × Japón' },
          ] },
        ],
      },
      {
        id: 'brand', nav: 'Marca', eyebrow: 'Marca y contexto del negocio',
        title: 'Kokoro significa corazón.',
        blocks: [
          { type: 'text', body: [
            'Kokoro toma su nombre de la palabra japonesa para corazón y explora la relación entre la herencia culinaria mexicana y las influencias de la pastelería japonesa: entre herencia, curiosidad, celebración y cuidado.',
            'Una exploración de identidad anterior combinó el minimalismo japonés con referencias mexicanas, en particular la Talavera, y definió una personalidad cálida, curiosa y contemporánea. El producto digital parte de esa base y la traduce en una experiencia de compra práctica.',
          ] },
          { type: 'tags', label: 'Personalidad de marca', items: ['Cálida', 'Curiosa', 'Nostálgica', 'Contemporánea', 'Creativa', 'Experimental'] },
          { type: 'logos', items: [
            { src: k.logoLight, alt: 'Logo de Kokoro Cakes & Desserts en cereza', label: 'Principal · fondo claro', bg: '#FFF8F0' },
            { src: k.logoDark, alt: 'Logo de Kokoro Cakes & Desserts en blanco', label: 'Fondo oscuro', bg: '#A83F48', ink: '#FBE6E3' },
            { src: k.logoInk, alt: 'Logo de Kokoro Cakes & Desserts en cacao', label: 'Tinta', bg: '#FBF1E7' },
          ], caption: 'El logotipo de Kokoro dibuja la segunda “o” como un corazón. Tres versiones de color, como se usan en la app.' },
        ],
      },
      {
        id: 'opportunity', nav: 'Oportunidad', eyebrow: 'La oportunidad de producto',
        title: 'De un flujo de pedido a un producto completo.',
        blocks: [
          { type: 'text', body: [
            'La primera versión de Kokoro era un concepto móvil de cinco pantallas centrado en personalizar un pastel. Mostraba un flujo de pedido, pero no un producto: no había estrategia de catálogo, ni cuenta, ni entrega, ni motivo para volver.',
            'El rediseño elimina la personalización de pasteles y amplía la pregunta: ¿qué necesita una pastelería con un punto de vista culinario propio para que la descubran, le pidan y regresen?',
          ] },
          { type: 'tags', label: 'Áreas que explora el rediseño', items: ['Descubrimiento de productos', 'Catálogo permanente y de temporada', 'Diferenciación culinaria intercultural', 'Pedidos anticipados', 'Entrega a domicilio', 'Cuentas de cliente', 'Información de producto', 'Lealtad', 'Experiencia posterior a la compra'] },
          { type: 'note', body: 'Son áreas por explorar, no problemas de usuario validados.' },
          { type: 'media', item: { ...o('16/9'), label: 'Oportunidad de producto — diagrama' } },
        ],
      },
      {
        id: 'research', nav: 'Investigación', eyebrow: 'Investigación y descubrimiento', status: 'in-progress',
        title: 'Lo que la investigación debe responder.',
        blocks: [
          { type: 'text', body: ['La investigación revisará pastelerías, marcas y creadores reales que trabajan con sabores México-Japón u otras combinaciones interculturales. Está planteada alrededor de las preguntas de las que depende el producto:'] },
          { type: 'cards', items: [
            { title: 'Culinaria', body: '¿Cómo combinar sabores, ingredientes, texturas y presentación para que la fusión se sienta familiar y nueva a la vez?' },
            { title: 'Competidores', body: '¿Cómo presentan hoy las pastelerías y marcas de postres sus catálogos, productos de temporada y pedidos?' },
            { title: 'Público', body: '¿Qué necesitan las familias para elegir con confianza postres para reuniones y celebraciones?' },
            { title: 'Pedido', body: '¿Qué información —ingredientes, alérgenos, tiempo de preparación, entrega— debe quedar clara antes de pagar?' },
            { title: 'Negocio', body: '¿Qué parte del catálogo debe ser permanente y cuál pertenece a las colecciones de temporada?' },
            { title: 'Mercado', body: '¿Dónde están las oportunidades para una sola pastelería con un menú intercultural?' },
          ] },
          { type: 'gallery', items: [
            { item: { ...o('4/3'), label: 'Investigación culinaria — tablero' } },
            { item: { ...o('4/3'), label: 'Benchmarking de competidores — tablero' } },
          ] },
        ],
      },
      {
        id: 'problem', nav: 'Problema', eyebrow: 'Definición del problema', status: 'hypothesis',
        title: 'Hipótesis de partida, no conclusiones.',
        blocks: [
          { type: 'text', body: ['El planteamiento del problema se escribirá cuando termine la investigación. Mientras tanto, el proyecto trabaja con hipótesis que la investigación debe confirmar o descartar:'] },
          { type: 'columns', items: [
            { title: 'Hipótesis de público', list: ['Principal: familias latinas y multiculturales en Michigan', 'Secundario: personas interesadas en repostería creativa, productos de temporada y regalos'] },
            { title: 'Necesidades por investigar', list: ['Descubrir productos con sabores conocidos y nuevos', 'Encontrar postres para reuniones familiares y celebraciones', 'Pedir de forma cómoda', 'Entender ingredientes y alérgenos', 'Saber con claridad cuándo y cómo llega un pedido'] },
          ] },
          { type: 'note', body: 'Estos públicos y necesidades son hipótesis, no personas validadas ni hallazgos de investigación.' },
          { type: 'media', item: { ...o('21/9'), label: 'Definición del problema — necesidades, puntos de dolor y “¿Cómo podríamos…?”' } },
        ],
      },
      {
        id: 'strategy', nav: 'Estrategia', eyebrow: 'Estrategia de producto', status: 'defined',
        title: 'Dos líneas de producto, una experiencia clara.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Menú permanente', body: 'Experimental pero accesible. Sabores reconocibles en combinaciones inesperadas.' },
            { title: 'Colecciones de temporada', body: 'Creativas, por tiempo limitado y más experimentales: para Halloween, Thanksgiving, Navidad y otras celebraciones. Complementan el menú permanente y nunca lo reemplazan.' },
          ] },
          { type: 'columns', items: [
            { title: 'Decisiones tomadas', list: ['Una sola pastelería con su propio catálogo', 'La entrega a domicilio como modelo de distribución', 'Experiencia bilingüe, inglés y español', 'Navegar es libre; se necesita una cuenta para pedir'] },
            { title: 'Fuera de alcance', list: ['Marketplace o plataforma multivendedor', 'Plataforma para reposteros independientes', 'Diseño o configuración de pasteles personalizados'] },
          ] },
          { type: 'media', item: { ...o('16/9'), label: 'Estrategia de producto — priorización de funciones' } },
        ],
      },
      {
        id: 'scope', nav: 'Alcance', eyebrow: 'Alcance del producto', status: 'defined',
        title: 'Lo que incluirá el producto.',
        blocks: [
          { type: 'text', body: ['Estos son los requisitos definidos para el producto. El prototipo interactivo cubre la mayoría con datos de ejemplo; el capítulo Prototipo detalla qué funciona hoy, qué está simulado y qué sigue planeado.'] },
          { type: 'cards', items: [
            { title: 'Catálogo y descubrimiento', list: ['Menú permanente y colecciones de temporada', 'Pasteles, cupcakes, galletas, brownies y barras, postres de inspiración japonesa y mexicana', 'Home editorial: destacados, más vendidos, novedades, favoritos de temporada, recomendaciones del equipo'] },
            { title: 'Detalle de producto', list: ['Fotos, descripción y precio', 'Ingredientes y alérgenos', 'Tamaños, etiquetas dietéticas verificadas y disponibilidad'] },
            { title: 'Búsqueda y filtros', list: ['Por nombre o ingrediente', 'Por categoría, disponibilidad y preferencia dietética', 'Filtros combinados'] },
            { title: 'Cuentas', list: ['Correo y contraseña, Google o Apple', 'Favoritos', 'Carrito que se conserva al cerrar la app'] },
            { title: 'Pedido y pago', list: ['Pedidos anticipados con fechas y límites', 'Entrega a domicilio', 'Tarjetas, Apple Pay, Google Pay o pago contra entrega'] },
            { title: 'Después de la compra', list: ['Seguimiento: confirmado, en preparación, listo, en camino, entregado', 'Reseñas de producto de 1 a 5 estrellas', 'Recomendaciones, promociones de temporada automáticas, puntos de lealtad'] },
          ] },
          { type: 'legend', items: [
            { status: 'Hipótesis', body: 'La mayoría de los pedidos se hace entre 48 y 72 horas antes de la entrega: un supuesto operativo inicial, no una política comercial validada.' },
            { status: 'Hipótesis', body: 'Entrega en varias ubicaciones cercanas: parte del producto experimental, sin zona de servicio ni tarifas definidas.' },
          ] },
          { type: 'note', body: 'Sin códigos de cupón en el alcance inicial; las promociones se aplican automáticamente.' },
        ],
      },
      {
        id: 'architecture', nav: 'Arquitectura', eyebrow: 'Arquitectura de información',
        title: 'Cómo encajan el catálogo y el pedido.',
        blocks: [
          { type: 'text', body: ['El prototipo se organiza en cinco pestañas: Home, Menu, Cart, Orders y Account. Un plan de entrega, con código postal y fecha, está encima del catálogo y decide qué se puede pedir. Después del checkout, el pedido avanza por los estados de seguimiento definidos en los requisitos:'] },
          { type: 'flow', wide: true, items: [
            { title: 'Pedido confirmado' }, { title: 'En preparación' }, { title: 'Listo para entrega' }, { title: 'En camino' }, { title: 'Entregado' },
          ], caption: 'Estados de seguimiento del pedido. En el prototipo, el estado avanza con un control de demo visible, no en tiempo real.' },
          { type: 'gallery', items: [
            { item: { ...o('4/3'), label: 'Arquitectura de información' } },
            { item: { ...o('4/3'), label: 'Flujo de usuario' } },
          ] },
        ],
      },
      {
        id: 'ux', nav: 'UX', eyebrow: 'Diseño UX',
        title: 'Convertir requisitos en recorridos usables.',
        blocks: [
          { type: 'text', body: ['Los requisitos se convirtieron en los recorridos que cubre el prototipo: descubrimiento, detalle de producto, búsqueda y filtros, carrito, checkout, seguimiento del pedido y cuenta. Cuatro decisiones dan forma a la mayoría:'] },
          { type: 'cards', items: [
            { title: 'Primero, la fecha', body: 'El plan de entrega se mantiene arriba en Home y en el Menu, y el catálogo puede mostrar solo lo que llega en esa fecha.' },
            { title: 'Tiempos en palabras claras', body: 'Cada producto dice cuándo llega, cuánto necesita de preparación y la fecha límite para pedirlo.' },
            { title: 'Un puente de sabores', body: 'Cada postre nombra los dos lados de la fusión, como tres leches ↔ matcha de Uji.' },
            { title: 'Un carrito que vuelve a revisar', body: 'Si un producto se agota para la fecha elegida, el carrito lo dice y ofrece el siguiente día disponible.' },
          ] },
          { type: 'media', item: { ...o('16/9'), label: 'Wireframes — recorridos clave' } },
        ],
      },
      {
        id: 'design-system', nav: 'Sistema de diseño', eyebrow: 'Sistema de diseño',
        title: 'Una base reutilizable para la app.',
        blocks: [
          { type: 'text', body: ['Kokoro DS, el sistema de diseño en Figma, reúne los fundamentos —color, tipografía y espaciado— y los componentes de la app. El prototipo usa los mismos tokens en código, para que la marca se mantenga consistente del catálogo al checkout.'] },
          { type: 'swatches', caption: 'Tokens de color, tomados del prototipo (tokens.css).', items: swatchesEs },
          { type: 'specs', items: [
            { label: 'Fraunces', value: 'Serif para textos destacados y títulos: cálida y editorial' },
            { label: 'DM Sans', value: 'Interfaz, texto, etiquetas y precios' },
            { label: 'Temporada', value: 'Los tonos sakura señalan las colecciones por tiempo limitado, separadas del menú permanente' },
          ] },
          { type: 'gallery', items: [
            { item: { ...o('4/3'), label: 'Sistema de diseño — fundamentos' } },
            { item: { ...o('4/3'), label: 'Sistema de diseño — componentes' } },
          ] },
        ],
      },
      {
        id: 'ui', nav: 'UI', eyebrow: 'Diseño UI',
        title: 'Las pantallas, grupo por grupo.',
        blocks: [
          { type: 'note', body: 'Pantallas del prototipo interactivo, con datos de ejemplo; no de una aplicación publicada.' },
          { type: 'subhead', index: '01', title: 'Descubrir', body: 'Home abre con el plan de entrega y la colección de temporada vigente. El Menu filtra por categoría y por la fecha elegida, y cada página de producto empieza por los tiempos y los tamaños.' },
          { type: 'screens', items: [
            { src: k.home, alt: 'Pantalla Home: plan de entrega, “What are we celebrating?”, la colección de primavera y las categorías.', caption: 'Home' },
            { src: k.catalog, alt: 'Pantalla Menu: búsqueda, categorías, filtro de fecha y cuadrícula de productos con disponibilidad.', caption: 'Menu' },
            { src: k.categories, alt: 'Menu filtrado por pasteles.', caption: 'Categoría: pasteles' },
            { src: k.seasonal, alt: 'Colección de primavera Sakura × Fresas con Crema con sus productos.', caption: 'Colección de temporada' },
            { src: k.product, alt: 'Página del Matcha Tres Leches con hora de llegada, aviso de preparación y tamaños.', caption: 'Detalle de producto' },
          ] },
          { type: 'subhead', index: '02', title: 'Decidir y pedir', body: 'Los filtros cubren alérgenos, etiquetas dietéticas y qué tan mexicano o japonés es un postre. El carrito vuelve a revisar la fecha, el checkout tiene tres pasos y el seguimiento muestra dónde está el pedido.' },
          { type: 'screens', items: [
            { src: k.filters, alt: 'Hoja de filtros con disponibilidad, alérgenos, etiquetas dietéticas, inclinación de sabor y categoría.', caption: 'Búsqueda y filtros' },
            { src: k.wishlist, alt: 'Favoritos con cuatro postres guardados.', caption: 'Favoritos' },
            { src: k.cart, alt: 'Carrito con un producto agotado para la fecha elegida y el siguiente día disponible.', caption: 'Carrito' },
            { src: k.checkout, alt: 'Checkout, paso 2 de 3: opciones de pago y totales del pedido.', caption: 'Checkout' },
            { src: k.tracking, alt: 'Seguimiento del pedido con la ventana de entrega y la línea de estados en En preparación.', caption: 'Seguimiento del pedido' },
          ] },
        ],
      },
      {
        id: 'prototype', nav: 'Prototipo', eyebrow: 'Prototipo y desarrollo',
        title: 'De la documentación de diseño a un prototipo funcional.',
        blocks: [
          { type: 'text', body: ['La app se prototipó con apoyo de Claude Code, siguiendo la documentación de diseño y los requisitos de producto. Es un prototipo front-end hecho con React y Vite, con datos de ejemplo y sin backend. Su calendario está fijo en el martes 10 de marzo de 2026, con entrega planeada para el sábado 14 de marzo.'] },
          { type: 'media', item: { ...video, label: 'Video del recorrido del prototipo de Kokoro' }, caption: 'Recorrido del prototipo, unos 50 segundos: Home, el Menu y sus categorías, una página de producto, la colección de primavera, el carrito, el inicio de sesión, el checkout y la confirmación del pedido. Sin sonido.' },
          { type: 'columns', items: [
            { title: 'Funciona en el prototipo (datos de ejemplo)', list: ['Inglés y español', 'Plan de entrega: código postal, fecha y horario', 'Home, Menu, búsqueda y filtros', 'Detalle de producto, favoritos y carrito con revisión de fecha', 'Checkout en 3 pasos, confirmación y seguimiento', 'Historial de pedidos, cuenta y saldo de recompensas'] },
            { title: 'Simulado', list: ['Iniciar sesión es un solo toque y no crea una cuenta', 'Los pagos no se procesan', 'El seguimiento avanza con un control de demo', 'Las calificaciones y el número de reseñas son ilustrativos'] },
          ] },
          { type: 'columns', items: [
            { title: 'Planeado, fuera del prototipo', list: ['Fotografía de producto (por ahora, ilustraciones)', 'Novedades y recomendaciones del equipo en Home', 'Escribir reseñas y canjear puntos', 'Registro con correo, direcciones y métodos de pago guardados', 'Backend, notificaciones y seguimiento real de entregas'] },
          ] },
          { type: 'cta', body: 'El prototipo se abre en el navegador y funciona mejor en tamaño de teléfono.', label: 'Abrir el prototipo de Kokoro', href: demoUrl },
        ],
      },
      {
        id: 'testing', nav: 'Pruebas', eyebrow: 'Pruebas y validación', status: 'in-progress',
        title: 'Cómo se validará la experiencia.',
        blocks: [
          { type: 'text', body: ['La validación cubrirá pruebas de usabilidad, pruebas funcionales, accesibilidad y consistencia visual, y las iteraciones que salgan de ellas.'] },
          { type: 'note', body: 'Las pruebas aún no se realizan. Los hallazgos se agregarán aquí cuando existan.' },
        ],
      },
      {
        id: 'reflection', nav: 'Reflexión', eyebrow: 'Resultado y reflexión',
        title: 'Una dirección de producto definida.',
        blocks: [
          { type: 'text', body: ['Kokoro reúne una base de marca, una estrategia de producto —una sola pastelería, un menú permanente y colecciones de temporada, entrega a domicilio, una experiencia bilingüe—, un conjunto completo de requisitos y un prototipo interactivo que cubre descubrir, pedir y dar seguimiento con datos de ejemplo.', 'Lo que todavía no es: la investigación no se ha realizado, la experiencia no se ha probado con usuarios y el prototipo no tiene backend, pagos reales ni fotografía de producto. Los resultados y aprendizajes se agregarán aquí cuando exista evidencia que los respalde.'] },
        ],
      },
    ],
  },
}
