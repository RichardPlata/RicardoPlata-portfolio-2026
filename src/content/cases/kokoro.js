// Kokoro Cakes & Desserts — case study content (EN/ES). Product design concept with a defined
// brand direction, product strategy and requirements. Research, user testing and the app
// implementation are not done yet, and the copy says so.
// Chapter `status`: 'defined' (decision taken) · 'hypothesis' (to be validated) · 'in-progress'.
// Planned features are requirements, not implemented features. No research results,
// validation or outcomes exist yet. Custom cake design is out of scope.
// Do not use the previous Kokoro Bake Studio images (they show the discontinued customization flow).

const p = (ratio = '16/9') => ({ src: null, ratio })
// Optional slot: hidden until an asset is supplied.
const o = (ratio = '16/9') => ({ src: null, ratio, optional: true })
// Interactive prototype: the block appears only when `url` is set.
const prototype = { url: null }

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
        { label: 'Status', value: 'Product direction defined' },
      ],
      media: { src: null, type: 'video', poster: null, ratio: '16/9', label: 'Product walkthrough video' },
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
          { type: 'gallery', items: [
            { item: { ...p('4/3'), label: 'Brand identity — primary logo' } },
            { item: { ...p('4/3'), label: 'Brand identity — visual applications' } },
          ] },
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
          { type: 'text', body: ['These are the requirements defined for the product. They describe what will be designed and prototyped — none of them is implemented yet.'] },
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
        id: 'architecture', nav: 'Architecture', eyebrow: 'Information architecture', status: 'in-progress',
        title: 'How the catalog and the order fit together.',
        blocks: [
          { type: 'text', body: ['The information architecture will organize the catalog hierarchy and the checkout, account and order tracking flows. The tracking states are already defined:'] },
          { type: 'flow', wide: true, items: [
            { title: 'Order confirmed' }, { title: 'Preparing' }, { title: 'Ready for delivery' }, { title: 'Out for delivery' }, { title: 'Delivered' },
          ], caption: 'Order tracking states defined for the product.' },
          { type: 'gallery', items: [
            { item: { ...p('4/3'), label: 'Information architecture' } },
            { item: { ...p('4/3'), label: 'User flow' } },
          ] },
        ],
      },
      {
        id: 'ux', nav: 'UX', eyebrow: 'UX design',
        title: 'Turning requirements into usable journeys.',
        blocks: [
          { type: 'text', body: ['UX design will translate the requirements into journeys for discovery, product details, search and filters, cart, checkout, order tracking and account management.'] },
          { type: 'media', item: { ...o('16/9'), label: 'Wireframes — key journeys' } },
        ],
      },
      {
        id: 'design-system', nav: 'Design system', eyebrow: 'Design system',
        title: 'A reusable foundation for the app.',
        blocks: [
          { type: 'text', body: ['A design system will give the app its foundations — tokens, color, typography and spacing — and its components, variants, interaction states and accessibility rules, so the brand stays consistent from the catalog to checkout.'] },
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
          { type: 'tags', label: 'Planned screen groups', items: ['Home & Discover', 'Catalog & Categories', 'Product Details', 'Seasonal Collections', 'Wishlist', 'Shopping Cart', 'Checkout', 'Account', 'Order Tracking', 'Loyalty & Rewards'] },
          { type: 'note', body: 'Concept screens from the design and prototype — not a released application.' },
          { type: 'gallery', items: [
            { item: { ...p('4/5'), label: 'Home / discovery' } },
            { item: { ...p('4/5'), label: 'Catalog' } },
            { item: { ...p('4/5'), label: 'Categories' } },
            { item: { ...p('4/5'), label: 'Product details' } },
            { item: { ...p('4/5'), label: 'Seasonal collections' } },
            { item: { ...p('4/5'), label: 'Wishlist' } },
            { item: { ...p('4/5'), label: 'Shopping cart' } },
            { item: { ...o('4/5'), label: 'Checkout' } },
          ] },
        ],
      },
      {
        id: 'prototype', nav: 'Prototype', eyebrow: 'Prototype & development',
        title: 'From design documentation to a working prototype.',
        blocks: [
          { type: 'text', body: ['The application will be prototyped with support from Claude Code, following the approved design documentation and product requirements.'] },
          { type: 'demo', optional: true, label: 'Interactive prototype', action: 'Open the prototype in a new tab', demo: prototype },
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
          { type: 'text', body: ['Kokoro brings together a brand foundation, a product strategy — a single bakery, a permanent menu and seasonal collections, delivery, a bilingual experience — and a complete set of requirements for discovering, ordering and coming back.', 'What it is not yet: research has not been carried out, the experience has not been tested with users, and the application has not been implemented. Outcomes and learnings will be added here once there is evidence to support them.'] },
        ],
      },
    ],
  },

  es: {
    cover: {
      label: 'Concepto de diseño de producto',
      subtitle: 'Una experiencia digital de repostería que explora el cruce entre la pastelería mexicana y japonesa, construida alrededor de sabores creativos, colecciones de temporada y momentos significativos.',
      intro: 'Kokoro Cakes & Desserts es un concepto de producto digital para una sola pastelería: un lugar para descubrir postres creativos y pedirlos con anticipación. Convierte un concepto anterior de pedido en cinco pantallas en una propuesta de producto completa, con dirección de marca, estrategia de producto y requisitos definidos.',
      tags: ['Product Design', 'UX/UI', 'Identidad de marca', 'E-commerce'],
      meta: [
        { label: 'Categoría', value: 'Product Design · UX/UI' },
        { label: 'Rol', value: 'Product Designer' },
        { label: 'Alcance', value: 'Investigación, UX/UI, sistema de diseño y prototipado' },
        { label: 'Estado', value: 'Dirección de producto definida' },
      ],
      media: { src: null, type: 'video', poster: null, ratio: '16/9', label: 'Video del recorrido del producto' },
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
          { type: 'gallery', items: [
            { item: { ...p('4/3'), label: 'Identidad de marca — logo principal' } },
            { item: { ...p('4/3'), label: 'Identidad de marca — aplicaciones visuales' } },
          ] },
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
            { title: 'Decisiones tomadas', list: ['Una sola pastelería con su propio catálogo', 'Entrega a domicilio como modelo de entrega', 'Experiencia bilingüe, inglés y español', 'Navegar es libre; se necesita una cuenta para pedir'] },
            { title: 'Fuera de alcance', list: ['Marketplace o plataforma multivendedor', 'Plataforma para reposteros independientes', 'Diseño o configuración de pasteles personalizados'] },
          ] },
          { type: 'media', item: { ...o('16/9'), label: 'Estrategia de producto — priorización de funciones' } },
        ],
      },
      {
        id: 'scope', nav: 'Alcance', eyebrow: 'Alcance del producto', status: 'defined',
        title: 'Lo que incluirá el producto.',
        blocks: [
          { type: 'text', body: ['Estos son los requisitos definidos para el producto. Describen lo que se va a diseñar y prototipar; ninguno está implementado todavía.'] },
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
        id: 'architecture', nav: 'Arquitectura', eyebrow: 'Arquitectura de información', status: 'in-progress',
        title: 'Cómo encajan el catálogo y el pedido.',
        blocks: [
          { type: 'text', body: ['La arquitectura de información organizará la jerarquía del catálogo y los flujos de checkout, cuenta y seguimiento del pedido. Los estados de seguimiento ya están definidos:'] },
          { type: 'flow', wide: true, items: [
            { title: 'Pedido confirmado' }, { title: 'En preparación' }, { title: 'Listo para entrega' }, { title: 'En camino' }, { title: 'Entregado' },
          ], caption: 'Estados de seguimiento del pedido definidos para el producto.' },
          { type: 'gallery', items: [
            { item: { ...p('4/3'), label: 'Arquitectura de información' } },
            { item: { ...p('4/3'), label: 'Flujo de usuario' } },
          ] },
        ],
      },
      {
        id: 'ux', nav: 'UX', eyebrow: 'Diseño UX',
        title: 'Convertir requisitos en recorridos usables.',
        blocks: [
          { type: 'text', body: ['El diseño UX traducirá los requisitos en recorridos para descubrimiento, detalle de producto, búsqueda y filtros, carrito, checkout, seguimiento del pedido y administración de la cuenta.'] },
          { type: 'media', item: { ...o('16/9'), label: 'Wireframes — recorridos clave' } },
        ],
      },
      {
        id: 'design-system', nav: 'Sistema de diseño', eyebrow: 'Sistema de diseño',
        title: 'Una base reutilizable para la app.',
        blocks: [
          { type: 'text', body: ['Un sistema de diseño dará a la app sus fundamentos —tokens, color, tipografía y espaciado— y sus componentes, variantes, estados de interacción y reglas de accesibilidad, para que la marca se mantenga consistente del catálogo al checkout.'] },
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
          { type: 'tags', label: 'Grupos de pantallas previstos', items: ['Home y descubrimiento', 'Catálogo y categorías', 'Detalle de producto', 'Colecciones de temporada', 'Favoritos', 'Carrito', 'Checkout', 'Cuenta', 'Seguimiento del pedido', 'Lealtad y recompensas'] },
          { type: 'note', body: 'Pantallas conceptuales del diseño y del prototipo, no de una aplicación publicada.' },
          { type: 'gallery', items: [
            { item: { ...p('4/5'), label: 'Home / descubrimiento' } },
            { item: { ...p('4/5'), label: 'Catálogo' } },
            { item: { ...p('4/5'), label: 'Categorías' } },
            { item: { ...p('4/5'), label: 'Detalle de producto' } },
            { item: { ...p('4/5'), label: 'Colecciones de temporada' } },
            { item: { ...p('4/5'), label: 'Favoritos' } },
            { item: { ...p('4/5'), label: 'Carrito' } },
            { item: { ...o('4/5'), label: 'Checkout' } },
          ] },
        ],
      },
      {
        id: 'prototype', nav: 'Prototipo', eyebrow: 'Prototipo y desarrollo',
        title: 'De la documentación de diseño a un prototipo funcional.',
        blocks: [
          { type: 'text', body: ['La aplicación se prototipará con apoyo de Claude Code, siguiendo la documentación de diseño y los requisitos de producto aprobados.'] },
          { type: 'demo', optional: true, label: 'Prototipo interactivo', action: 'Abrir el prototipo en una pestaña nueva', demo: prototype },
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
          { type: 'text', body: ['Kokoro reúne una base de marca, una estrategia de producto —una sola pastelería, un menú permanente y colecciones de temporada, entrega a domicilio, una experiencia bilingüe— y un conjunto completo de requisitos para descubrir, pedir y volver.', 'Lo que todavía no es: la investigación no se ha realizado, la experiencia no se ha probado con usuarios y la aplicación no se ha implementado. Los resultados y aprendizajes se agregarán aquí cuando exista evidencia que los respalde.'] },
        ],
      },
    ],
  },
}
