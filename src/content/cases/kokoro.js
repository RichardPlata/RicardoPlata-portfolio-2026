// Kokoro Cakes & Desserts — case study content (EN/ES). Project in development.
// Structure first: research, wireframes, UI, brand assets and the demo will be added later.
// Do not use the previous Kokoro Bake Studio images: they show the discontinued
// cake customization flow. Custom cake design is out of scope.

const p = (ratio = '16/9') => ({ src: null, ratio })

export default {
  slug: 'kokoro',
  title: 'Kokoro Cakes & Desserts',
  accent: '#C94F55',

  en: {
    cover: {
      label: 'Product design in development',
      subtitle: 'A digital bakery experience exploring the intersection of Mexican and Japanese pastry, built around creative flavors, seasonal collections and meaningful moments.',
      intro: 'Kokoro Cakes & Desserts is a bakery-focused digital product concept designed to make discovering and ordering creative desserts easier and more engaging. The redesign expands the original mobile concept into a complete Product Design initiative.',
      tags: ['Product Design', 'UX/UI', 'Brand Identity', 'E-commerce'],
      meta: [
        { label: 'Category', value: 'Product Design · UX/UI' },
        { label: 'Role', value: 'Product Designer' },
        { label: 'Scope', value: 'Research, UX/UI, Design System and Prototyping' },
        { label: 'Status', value: 'In development' },
      ],
      media: { ...p('16/9'), label: 'Hero image — coming soon' },
    },
    chapters: [
      {
        id: 'overview', nav: 'Overview', eyebrow: 'Project overview',
        title: 'A bakery app with its own culinary point of view.',
        blocks: [
          { type: 'text', body: [
            'The project explores how a bakery can combine Mexican and Japanese culinary inspiration through a permanent menu and seasonal collections, while giving customers a clear and convenient ordering experience.',
            'The redesign covers product strategy, research, information architecture, UX/UI, a design system and functional prototyping.',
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
            'Kokoro takes its name from the Japanese word for heart and explores the relationship between Mexican culinary heritage and Japanese pastry influences.',
            'The earlier identity exploration combined Japanese minimalism with Mexican references, particularly Talavera, and set a warm, curious and contemporary personality. The new digital product builds on that foundation and translates it into a practical shopping experience.',
          ] },
          { type: 'tags', label: 'Brand personality', items: ['Warm', 'Curious', 'Nostalgic', 'Contemporary', 'Creative', 'Experimental'] },
          { type: 'media', item: { ...p('16/9'), label: 'Brand identity — to be added' } },
        ],
      },
      {
        id: 'opportunity', nav: 'Opportunity', eyebrow: 'The product opportunity',
        title: 'From one ordering flow to a complete product.',
        blocks: [
          { type: 'text', body: ['The previous concept focused on a limited five-screen ordering flow, centered on cake customization. That feature is no longer part of the scope. The new project expands the experience into these areas:'] },
          { type: 'tags', label: 'Opportunity areas being explored', items: ['Product discovery', 'Permanent and seasonal catalog', 'Cross-cultural pastry differentiation', 'Advance ordering', 'Delivery', 'Customer accounts', 'Product information', 'Customer loyalty', 'Post-purchase experience'] },
          { type: 'note', body: 'These are areas to explore, not validated user problems.' },
          { type: 'media', item: { ...p('16/9'), label: 'Product opportunity diagram' } },
        ],
      },
      {
        id: 'research', nav: 'Research', eyebrow: 'Research & discovery',
        title: 'Research in progress.',
        blocks: [
          { type: 'text', body: ['Research will look at real bakeries, pastry brands and creators working with Mexican-Japanese and related cross-cultural flavors, to understand how flavors, ingredients, textures and presentation can be combined.'] },
          { type: 'cards', items: [
            { title: 'Brand and business research' }, { title: 'Culinary research' }, { title: 'Competitor benchmarking' },
            { title: 'Target audience' }, { title: 'User needs' }, { title: 'Market opportunities' },
          ] },
          { type: 'gallery', items: [
            { item: { ...p('4/3'), label: 'Culinary research — to be added' } },
            { item: { ...p('4/3'), label: 'Competitor benchmarking — to be added' } },
          ] },
          { type: 'note', body: 'Initial audience hypothesis: Latino and multicultural families in Michigan (primary), and people interested in creative pastry, seasonal products and gifts (secondary). These are hypotheses, not validated personas.' },
        ],
      },
      {
        id: 'problem', nav: 'Problem', eyebrow: 'Problem definition',
        title: 'Defined after research.',
        blocks: [
          { type: 'text', body: ['This section will hold the validated user problems, business challenges, pain points, the problem statement, How Might We questions and the product goals.'] },
          { type: 'media', item: { ...p('21/9'), label: 'Problem definition — pending research' } },
        ],
      },
      {
        id: 'strategy', nav: 'Strategy', eyebrow: 'Product strategy',
        title: 'Two product lines, one clear experience.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Core menu', body: 'Experimental but accessible. A permanent menu of recognizable flavors in unexpected combinations.' },
            { title: 'Seasonal collections', body: 'Creative, limited-time and more experimental: collections for Halloween, Thanksgiving, Christmas and other celebrations. They complement the core menu, never replace it.' },
          ] },
          { type: 'tags', label: 'Intended digital experience', items: ['Editorial product discovery', 'Simple catalog navigation', 'Detailed product information', 'Advance ordering', 'Delivery', 'Customer accounts', 'Personalized recommendations', 'Loyalty'] },
          { type: 'note', body: 'Initial operational assumption: most orders are placed 48–72 hours before delivery. It is not yet a verified business policy.' },
          { type: 'media', item: { ...p('16/9'), label: 'Product strategy / feature prioritization' } },
        ],
      },
      {
        id: 'architecture', nav: 'Architecture', eyebrow: 'Information architecture',
        title: 'How the catalog and the order fit together.',
        blocks: [
          { type: 'text', body: ['Space for the sitemap, navigation structure, catalog hierarchy and the checkout, account and order tracking flows.'] },
          { type: 'flow', wide: true, items: [
            { title: 'Order confirmed' }, { title: 'Preparing' }, { title: 'Ready for delivery' }, { title: 'Out for delivery' }, { title: 'Delivered' },
          ], caption: 'Order tracking states defined for the product.' },
          { type: 'gallery', items: [
            { item: { ...p('4/3'), label: 'Sitemap — to be added' } },
            { item: { ...p('4/3'), label: 'User flows — to be added' } },
          ] },
        ],
      },
      {
        id: 'ux', nav: 'UX', eyebrow: 'UX design',
        title: 'Turning requirements into usable journeys.',
        blocks: [
          { type: 'text', body: ['UX design will translate the product requirements into journeys for discovery, product details, search and filters, cart, checkout, order tracking and account management.'] },
          { type: 'media', item: { ...p('16/9'), label: 'Wireframes — to be added' } },
        ],
      },
      {
        id: 'design-system', nav: 'Design system', eyebrow: 'Design system',
        title: 'A reusable foundation for the app.',
        blocks: [
          { type: 'text', body: ['A design system will be developed for the application, covering foundations, design tokens, color, typography, spacing, components, variants, interaction states and accessibility.'] },
          { type: 'gallery', items: [
            { item: { ...p('4/3'), label: 'Design system foundations' } },
            { item: { ...p('4/3'), label: 'Component library' } },
          ] },
        ],
      },
      {
        id: 'ui', nav: 'UI', eyebrow: 'UI design',
        title: 'Final screens.',
        blocks: [
          { type: 'tags', label: 'Planned screen groups', items: ['Home & Discover', 'Catalog & Categories', 'Product Details', 'Seasonal Collections', 'Wishlist', 'Shopping Cart', 'Checkout', 'Account', 'Order Tracking', 'Loyalty & Rewards'] },
          { type: 'media', item: { ...p('16/9'), label: 'High-fidelity UI — to be added' } },
        ],
      },
      {
        id: 'prototype', nav: 'Prototype', eyebrow: 'Prototype & development',
        title: 'From design documentation to a working prototype.',
        blocks: [
          { type: 'text', body: ['The application will be prototyped with support from Claude Code, following the approved design documentation and product requirements.'] },
          { type: 'media', item: { ...p('16/9'), label: 'Interactive prototype — to be added' } },
        ],
      },
      {
        id: 'testing', nav: 'Testing', eyebrow: 'Testing & validation',
        title: 'Pending.',
        blocks: [
          { type: 'text', body: ['This section will document usability testing, functional testing, accessibility, visual consistency, iterations and findings once testing has actually been carried out.'] },
        ],
      },
      {
        id: 'reflection', nav: 'Reflection', eyebrow: 'Outcome & reflection',
        title: 'In development.',
        blocks: [
          { type: 'text', body: ['Kokoro Cakes & Desserts is in development. This section will explain what was designed, which problems it addresses, how the experience evolved, and what I learned, once there is evidence to support it.'] },
        ],
      },
    ],
  },

  es: {
    cover: {
      label: 'Diseño de producto en desarrollo',
      subtitle: 'Una experiencia digital de repostería que explora el cruce entre la pastelería mexicana y japonesa, construida alrededor de sabores creativos, colecciones de temporada y momentos significativos.',
      intro: 'Kokoro Cakes & Desserts es un concepto de producto digital para una pastelería, pensado para que descubrir y pedir postres creativos sea más fácil y atractivo. El rediseño amplía el concepto móvil original hacia una iniciativa completa de Product Design.',
      tags: ['Product Design', 'UX/UI', 'Identidad de marca', 'E-commerce'],
      meta: [
        { label: 'Categoría', value: 'Product Design · UX/UI' },
        { label: 'Rol', value: 'Product Designer' },
        { label: 'Alcance', value: 'Investigación, UX/UI, sistema de diseño y prototipado' },
        { label: 'Estado', value: 'En desarrollo' },
      ],
      media: { ...p('16/9'), label: 'Imagen principal — próximamente' },
    },
    chapters: [
      {
        id: 'overview', nav: 'Resumen', eyebrow: 'Resumen del proyecto',
        title: 'Una app de pastelería con un punto de vista culinario propio.',
        blocks: [
          { type: 'text', body: [
            'El proyecto explora cómo una pastelería puede combinar inspiración culinaria mexicana y japonesa a través de un menú permanente y colecciones de temporada, ofreciendo una experiencia de pedido clara y cómoda.',
            'El rediseño abarca estrategia de producto, investigación, arquitectura de información, UX/UI, sistema de diseño y prototipado funcional.',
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
            'Kokoro toma su nombre de la palabra japonesa para corazón y explora la relación entre la herencia culinaria mexicana y las influencias de la pastelería japonesa.',
            'La exploración de identidad anterior combinó el minimalismo japonés con referencias mexicanas, en particular la Talavera, y definió una personalidad cálida, curiosa y contemporánea. El nuevo producto digital parte de esa base y la traduce en una experiencia de compra práctica.',
          ] },
          { type: 'tags', label: 'Personalidad de marca', items: ['Cálida', 'Curiosa', 'Nostálgica', 'Contemporánea', 'Creativa', 'Experimental'] },
          { type: 'media', item: { ...p('16/9'), label: 'Identidad de marca — pendiente' } },
        ],
      },
      {
        id: 'opportunity', nav: 'Oportunidad', eyebrow: 'La oportunidad de producto',
        title: 'De un flujo de pedido a un producto completo.',
        blocks: [
          { type: 'text', body: ['El concepto anterior se centraba en un flujo de pedido limitado a cinco pantallas, con la personalización de pasteles como eje. Esa función ya no forma parte del alcance. El nuevo proyecto amplía la experiencia hacia estas áreas:'] },
          { type: 'tags', label: 'Áreas de oportunidad que se exploran', items: ['Descubrimiento de productos', 'Catálogo permanente y de temporada', 'Diferenciación culinaria intercultural', 'Pedidos anticipados', 'Entrega a domicilio', 'Cuentas de cliente', 'Información de producto', 'Lealtad', 'Experiencia posterior a la compra'] },
          { type: 'note', body: 'Son áreas por explorar, no problemas de usuario validados.' },
          { type: 'media', item: { ...p('16/9'), label: 'Diagrama de oportunidad de producto' } },
        ],
      },
      {
        id: 'research', nav: 'Investigación', eyebrow: 'Investigación y descubrimiento',
        title: 'Investigación en curso.',
        blocks: [
          { type: 'text', body: ['La investigación revisará pastelerías, marcas y creadores reales que trabajan con sabores México-Japón u otras combinaciones interculturales, para entender cómo pueden combinarse sabores, ingredientes, texturas y presentación.'] },
          { type: 'cards', items: [
            { title: 'Investigación de marca y negocio' }, { title: 'Investigación culinaria' }, { title: 'Benchmarking de competidores' },
            { title: 'Público objetivo' }, { title: 'Necesidades de usuario' }, { title: 'Oportunidades de mercado' },
          ] },
          { type: 'gallery', items: [
            { item: { ...p('4/3'), label: 'Investigación culinaria — pendiente' } },
            { item: { ...p('4/3'), label: 'Benchmarking de competidores — pendiente' } },
          ] },
          { type: 'note', body: 'Hipótesis inicial de público: familias latinas y multiculturales en Michigan (principal) y personas interesadas en repostería creativa, productos de temporada y regalos (secundario). Son hipótesis, no personas validadas.' },
        ],
      },
      {
        id: 'problem', nav: 'Problema', eyebrow: 'Definición del problema',
        title: 'Se definirá después de la investigación.',
        blocks: [
          { type: 'text', body: ['Esta sección recogerá los problemas de usuario validados, los retos de negocio, los puntos de dolor, el planteamiento del problema, las preguntas "¿Cómo podríamos…?" y los objetivos del producto.'] },
          { type: 'media', item: { ...p('21/9'), label: 'Definición del problema — pendiente de investigación' } },
        ],
      },
      {
        id: 'strategy', nav: 'Estrategia', eyebrow: 'Estrategia de producto',
        title: 'Dos líneas de producto, una experiencia clara.',
        blocks: [
          { type: 'cards', items: [
            { title: 'Menú permanente', body: 'Experimental pero accesible. Sabores reconocibles en combinaciones inesperadas.' },
            { title: 'Colecciones de temporada', body: 'Creativas, por tiempo limitado y más experimentales: para Halloween, Thanksgiving, Navidad y otras celebraciones. Complementan el menú permanente, nunca lo reemplazan.' },
          ] },
          { type: 'tags', label: 'Experiencia digital prevista', items: ['Descubrimiento editorial', 'Navegación sencilla del catálogo', 'Información detallada de producto', 'Pedidos anticipados', 'Entrega a domicilio', 'Cuentas de cliente', 'Recomendaciones personalizadas', 'Lealtad'] },
          { type: 'note', body: 'Supuesto operativo inicial: la mayoría de los pedidos se hace entre 48 y 72 horas antes de la entrega. Todavía no es una política verificada del negocio.' },
          { type: 'media', item: { ...p('16/9'), label: 'Estrategia de producto / priorización de funciones' } },
        ],
      },
      {
        id: 'architecture', nav: 'Arquitectura', eyebrow: 'Arquitectura de información',
        title: 'Cómo encajan el catálogo y el pedido.',
        blocks: [
          { type: 'text', body: ['Espacio para el sitemap, la estructura de navegación, la jerarquía del catálogo y los flujos de checkout, cuenta y seguimiento del pedido.'] },
          { type: 'flow', wide: true, items: [
            { title: 'Pedido confirmado' }, { title: 'En preparación' }, { title: 'Listo para entrega' }, { title: 'En camino' }, { title: 'Entregado' },
          ], caption: 'Estados de seguimiento del pedido definidos para el producto.' },
          { type: 'gallery', items: [
            { item: { ...p('4/3'), label: 'Sitemap — pendiente' } },
            { item: { ...p('4/3'), label: 'Flujos de usuario — pendiente' } },
          ] },
        ],
      },
      {
        id: 'ux', nav: 'UX', eyebrow: 'Diseño UX',
        title: 'Convertir requisitos en recorridos usables.',
        blocks: [
          { type: 'text', body: ['El diseño UX traducirá los requisitos del producto en recorridos para descubrimiento, detalle de producto, búsqueda y filtros, carrito, checkout, seguimiento del pedido y administración de la cuenta.'] },
          { type: 'media', item: { ...p('16/9'), label: 'Wireframes — pendiente' } },
        ],
      },
      {
        id: 'design-system', nav: 'Sistema de diseño', eyebrow: 'Sistema de diseño',
        title: 'Una base reutilizable para la app.',
        blocks: [
          { type: 'text', body: ['Se desarrollará un sistema de diseño para la aplicación: fundamentos, tokens, color, tipografía, espaciado, componentes, variantes, estados de interacción y accesibilidad.'] },
          { type: 'gallery', items: [
            { item: { ...p('4/3'), label: 'Fundamentos del sistema de diseño' } },
            { item: { ...p('4/3'), label: 'Biblioteca de componentes' } },
          ] },
        ],
      },
      {
        id: 'ui', nav: 'UI', eyebrow: 'Diseño UI',
        title: 'Pantallas finales.',
        blocks: [
          { type: 'tags', label: 'Grupos de pantallas previstos', items: ['Home y descubrimiento', 'Catálogo y categorías', 'Detalle de producto', 'Colecciones de temporada', 'Favoritos', 'Carrito', 'Checkout', 'Cuenta', 'Seguimiento del pedido', 'Lealtad y recompensas'] },
          { type: 'media', item: { ...p('16/9'), label: 'UI de alta fidelidad — pendiente' } },
        ],
      },
      {
        id: 'prototype', nav: 'Prototipo', eyebrow: 'Prototipo y desarrollo',
        title: 'De la documentación de diseño a un prototipo funcional.',
        blocks: [
          { type: 'text', body: ['La aplicación se prototipará con apoyo de Claude Code, siguiendo la documentación de diseño y los requisitos de producto aprobados.'] },
          { type: 'media', item: { ...p('16/9'), label: 'Prototipo interactivo — pendiente' } },
        ],
      },
      {
        id: 'testing', nav: 'Pruebas', eyebrow: 'Pruebas y validación',
        title: 'Pendiente.',
        blocks: [
          { type: 'text', body: ['Esta sección documentará pruebas de usabilidad, pruebas funcionales, accesibilidad, consistencia visual, iteraciones y hallazgos cuando las pruebas se hayan realizado.'] },
        ],
      },
      {
        id: 'reflection', nav: 'Reflexión', eyebrow: 'Resultado y reflexión',
        title: 'En desarrollo.',
        blocks: [
          { type: 'text', body: ['Kokoro Cakes & Desserts está en desarrollo. Esta sección explicará qué se diseñó, qué problemas resuelve, cómo evolucionó la experiencia y qué aprendí, cuando exista evidencia que lo respalde.'] },
        ],
      },
    ],
  },
}
