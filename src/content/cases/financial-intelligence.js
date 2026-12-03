// Financial Intelligence — case study content (EN/ES).
// Source of truth: the current demo (RichardPlata/financial-intelligence) and Ricardo's brief.
// - Insights has no screen of its own: it is integrated into Overview.
// - There is no dark theme in the current demo.
// - Simulated data; no interviews or user tests.
// Token values in chapter 06 come from the product code (src/index.css, light theme).
//
// Replacing placeholders: give a media entry a `src` (imported image/video URL) and,
// for video, `type: 'video'`. Demo: set `demo.url` to embed it and show the "open" link.

const media = {
  cover: { src: null, type: 'video', poster: null, ratio: '16/9' },
  overview: { src: null, ratio: '16/10' },
  incomeExpenses: { src: null, ratio: '4/3' },
  insights: { src: null, ratio: '4/3' },
  cashFlow: { src: null, ratio: '16/10' },
  transactions: { src: null, ratio: '4/3' },
  architecture: { src: null, ratio: '16/9', optional: true },
  nexusTokens: { src: null, ratio: '4/3' },
  nexusComponents: { src: null, ratio: '4/3' },
  // Dark mode slots stay hidden until screenshots exist (the current demo has no dark theme).
  overviewDark: { src: null, ratio: '4/3', optional: true },
  cashFlowDark: { src: null, ratio: '4/3', optional: true },
}

const demo = { url: null }

const tokens = [
  { name: 'Canvas', value: '#F8F8FA' },
  { name: 'Surface', value: '#FFFFFF' },
  { name: 'Text', value: '#1B1B24' },
  { name: 'Text secondary', value: '#444452' },
  { name: 'Accent', value: '#7542E8' },
  { name: 'Accent soft', value: '#F5F1FF' },
  { name: 'Success', value: '#159570' },
  { name: 'Warning', value: '#C98719' },
  { name: 'Danger', value: '#DC4855' },
]

export default {
  slug: 'financial-intelligence',
  title: 'Financial Intelligence',
  accent: '#7542E8',

  en: {
    cover: {
      label: 'Interactive product concept',
      subtitle: 'Designing a clearer financial experience for small businesses.',
      intro: 'A financial analysis dashboard for small business owners and independent professionals who need to understand their finances without an accounting background. I designed the product and Nexus, the design system behind it.',
      tags: ['SaaS', 'Financial Dashboard', 'Design System'],
      meta: [
        { label: 'Role', value: 'Product Designer' },
        { label: 'Focus', value: 'Product Design, UX/UI, Information Architecture, Interaction Design, Design Systems' },
        { label: 'Design system', value: 'Nexus' },
        { label: 'Data', value: 'Simulated — portfolio concept' },
      ],
      media: { ...media.cover, label: 'Product walkthrough video' },
    },
    chapters: [
      {
        id: 'overview', nav: 'Overview', eyebrow: 'Overview & Context',
        title: 'More data doesn’t make decisions easier.',
        blocks: [
          { type: 'text', body: [
            'Financial tools can offer extensive information and dozens of features. But having access to more data does not necessarily make financial decisions easier.',
            'Small business owners and independent professionals need to understand what is happening in their business without interpreting complex financial reports by hand.',
            'The starting point was to organize financial information around practical questions, and to make the most relevant information the easiest to understand.',
          ] },
          { type: 'note', body: 'Financial Intelligence is a portfolio concept that runs on simulated financial data. It is not a real accounting or banking platform.' },
        ],
      },
      {
        id: 'research', nav: 'Research', eyebrow: 'Research & Discovery',
        title: 'Learning from the tools people already use.',
        blocks: [
          { type: 'text', body: ['I reviewed four established accounting platforms to understand where they help, and where they create friction for people who are not financial specialists.'] },
          { type: 'comparison', groups: ['Strengths', 'Frictions'], items: [
            { title: 'QuickBooks Online', values: [['Automation', 'Integrations', 'Comprehensive reporting'], ['Learning curve', 'Navigation complexity', 'Pricing']] },
            { title: 'Xero', values: [['Clean interface', 'Reconciliation', 'Daily financial tasks'], ['Finding advanced functionality', 'Bank synchronization', 'Support']] },
            { title: 'FreshBooks', values: [['Accessible invoicing', 'Simplicity', 'Usable for non-accountants'], ['Less depth in reporting', 'Less customization']] },
            { title: 'Zoho Books', values: [['Intuitive interface', 'Automation', 'Broad functionality'], ['Finding advanced features', 'Configuration complexity']] },
          ] },
          { type: 'note', body: 'These are observations from a competitive review. No interviews, surveys or usability tests were part of this project.' },
          { type: 'subhead', title: 'What it meant for the product', body: 'The same pattern appeared across the four tools: the more a product covers, the harder its features become to find. Simpler tools are easier to use but explain less. I turned those frictions into three directions:' },
          { type: 'cards', items: [
            { title: 'Fewer, clearer places', body: 'Learning curves and navigation complexity → a small number of areas, each with one purpose.' },
            { title: 'Depth on demand', body: 'Hard-to-find advanced features → detail sits one step behind every summary, never on top of it.' },
            { title: 'Explain, don’t just report', body: 'Reports that need interpretation → observations that say what changed and point to the evidence.' },
          ] },
          { type: 'callout', label: 'The opportunity', body: 'Create a financial experience that prioritizes clarity, and makes deeper information available when it is needed.' },
        ],
      },
      {
        id: 'strategy', nav: 'Strategy', eyebrow: 'Problem & Strategy',
        title: 'Deciding what has to be understood first.',
        blocks: [
          { type: 'callout', label: 'Problem statement', body: 'Small business owners and independent professionals need to understand their financial performance, but complex interfaces and excessive information can make it difficult to identify what matters.' },
          { type: 'callout', label: 'Design challenge', tone: 'question', body: 'How might we organize financial information so users can understand their current situation, recognize relevant changes and anticipate possible cash flow issues, without overwhelming them?' },
          { type: 'principle', label: 'Design principle', body: 'Clarity first, depth when needed.' },
          { type: 'text', body: ['The principle shaped every objective. Each one is answered by a specific area of the product:'] },
          { type: 'definitions', items: [
            { term: 'Make the financial overview easy to understand', body: 'Overview' },
            { term: 'Organize transactions and financial activity', body: 'Transactions' },
            { term: 'Compare income and expenses', body: 'Income & Expenses' },
            { term: 'Visualize historical and projected cash flow', body: 'Cash Flow' },
            { term: 'Explain relevant insights and why they matter', body: 'Insights, inside Overview' },
          ] },
          { type: 'columns', items: [
            { title: 'Who it is for', list: ['Small business owners', 'Independent professionals', 'People who manage their business finances but are not financial specialists'] },
          ] },
        ],
      },
      {
        id: 'architecture', nav: 'Architecture', eyebrow: 'Information Architecture & UX',
        title: 'Five areas of information, each answering one question.',
        blocks: [
          { type: 'text', body: ['Instead of exposing every feature at once, I organized the product into five areas. Each answers a practical question, and each links to the detail behind it, so people move from a summary to the evidence without searching.'] },
          { type: 'definitions', items: [
            { term: 'Overview', body: 'Where do I stand right now? A high-level summary of the current financial situation.' },
            { term: 'Transactions', body: 'What exactly happened? A searchable and filterable record of financial movements.' },
            { term: 'Income & Expenses', body: 'Where does money come from and where does it go? Income, expenses and net balance, with category breakdowns.' },
            { term: 'Cash Flow', body: 'What is likely to happen next? Historical balance and a 30-day projection, with estimates clearly separated from actual figures.' },
            { term: 'Insights', body: 'What changed, and why does it matter? Observations with their evidence. In the current demo, Insights is integrated into Overview rather than being a separate screen.' },
          ] },
          { type: 'callout', label: 'Architecture and scope decision', body: 'A Reports section was considered during product definition. I kept the product to five main areas instead of adding a sixth, independent section that would make navigation more complex; the information people need is distributed across the existing areas. PDF and CSV downloads are not part of the current scope.' },
          { type: 'media', item: { ...media.architecture, label: 'Information architecture — diagram' } },
        ],
      },
      {
        id: 'design-system', nav: 'Nexus', eyebrow: 'Visual Design & Design System',
        title: 'Nexus: the same meaning, everywhere.',
        blocks: [
          { type: 'text', body: [
            'I developed Nexus as the design foundation of Financial Intelligence. It defines the tokens, components and data visualization rules that keep the five areas consistent.',
            'The visual direction is a clean, structured financial interface with balanced information density and clear hierarchy. Three decisions do most of the work:',
          ] },
          { type: 'cards', items: [
            { title: 'Violet marks what you can act on', body: 'The accent is reserved for actions, navigation and highlights, so it never competes with the data.' },
            { title: 'Status colors keep one meaning', body: 'Success, warning and danger mean the same thing on every screen and in every chart.' },
            { title: 'Estimates always say so', body: 'Projected values carry an “Estimate” badge, in Cash Flow and in insight cards alike.' },
          ] },
          { type: 'swatches', caption: 'Color tokens. Values taken from the product code.', items: tokens },
          { type: 'specs', items: [
            { label: 'Typeface', value: 'Inter — Regular, Medium and Semi Bold' },
            { label: 'Radii', value: '8 and 10 px for cards and controls, pill shapes for rounded elements' },
            { label: 'Elevation', value: 'Two soft shadows: raised elements and overlays' },
          ] },
          { type: 'tags', label: 'What Nexus covers', items: ['Color tokens', 'Typography', 'Spacing & layout', 'Borders & radii', 'Shadows', 'Reusable components', 'Data visualization'] },
          { type: 'gallery', items: [
            { item: { ...media.nexusTokens, label: 'Nexus — tokens' } },
            { item: { ...media.nexusComponents, label: 'Nexus — components' } },
          ] },
        ],
      },
      {
        id: 'final-experience', nav: 'Final experience', eyebrow: 'Final Experience',
        title: 'From the summary to the evidence behind it.',
        blocks: [
          { type: 'media', item: { ...media.overview, label: 'Overview — light mode' }, caption: 'Overview — the current financial situation at a glance, with insights in the same view.' },
          { type: 'gallery', items: [
            { item: { ...media.insights, label: 'Insights — Overview section' }, caption: 'Insights — each observation shows its impact and links to the area that supports it, such as “View cash flow estimate”.' },
            { item: { ...media.incomeExpenses, label: 'Income & Expenses — light mode' }, caption: 'Income & Expenses — income, expenses and net balance compared, with category breakdowns.' },
          ] },
          { type: 'media', item: { ...media.cashFlow, label: 'Cash Flow — light mode' }, caption: 'Cash Flow — historical balance and a 30-day projection, with every estimate labeled.' },
          { type: 'gallery', items: [
            { item: { ...media.overviewDark, label: 'Overview — dark mode' } },
            { item: { ...media.cashFlowDark, label: 'Cash Flow — dark mode' } },
          ] },
          { type: 'split', title: 'Estimates are never presented as facts', body: 'The projection is marked as an estimate and lists the assumptions it is based on. These are the assumptions shown in the product:', list: [
            'Recurring income and expenses repeat on their usual dates.',
            'Other items continue at the average daily amount of the month so far.',
            'No new clients, price changes or one-off costs.',
          ], item: { ...media.transactions, label: 'Transactions — light mode' }, caption: 'Transactions — a searchable, filterable record of every movement.' },
          { type: 'demo', label: 'Interactive demo', action: 'Open the demo in a new tab', demo },
        ],
      },
      {
        id: 'reflection', nav: 'Reflection', eyebrow: 'Reflection',
        title: 'What this project taught me.',
        blocks: [
          { type: 'lessons', items: [
            { title: 'Organize around questions, not features', body: 'Starting from the questions people ask — where do I stand, what changed, what comes next — made it easier to decide what each area should contain and what to leave out.' },
            { title: 'A system keeps meaning consistent', body: 'Building Nexus alongside the screens meant color, status and chart decisions were made once and reused, so the same meaning looks the same everywhere.' },
            { title: 'An estimate has to look like one', body: 'A projection is only useful if people know it is a projection. Labeling estimates and listing their assumptions became as important as the chart itself.' },
            { title: 'What I would do next', body: 'Give Insights its own space as observations grow, and test the five-area structure with small business owners.' },
          ] },
          { type: 'callout', label: 'Limitations', body: 'The product runs on simulated data and has not been tested with users. Further steps would be usability testing with small business owners, connecting real data sources, and revisiting whether reports or exports are needed.' },
        ],
      },
    ],
  },

  es: {
    cover: {
      label: 'Concepto de producto interactivo',
      subtitle: 'Diseñar una experiencia financiera más clara para pequeños negocios.',
      intro: 'Un dashboard de análisis financiero para dueños de pequeños negocios y profesionales independientes que necesitan entender sus finanzas sin conocimientos de contabilidad. Diseñé el producto y Nexus, el sistema de diseño que lo sostiene.',
      tags: ['SaaS', 'Dashboard financiero', 'Sistema de diseño'],
      meta: [
        { label: 'Rol', value: 'Product Designer' },
        { label: 'Enfoque', value: 'Product Design, UX/UI, arquitectura de información, diseño de interacción, sistemas de diseño' },
        { label: 'Sistema de diseño', value: 'Nexus' },
        { label: 'Datos', value: 'Simulados — concepto de portafolio' },
      ],
      media: { ...media.cover, label: 'Video del recorrido del producto' },
    },
    chapters: [
      {
        id: 'overview', nav: 'Contexto', eyebrow: 'Contexto',
        title: 'Más datos no facilitan las decisiones.',
        blocks: [
          { type: 'text', body: [
            'Las herramientas financieras pueden ofrecer muchísima información y decenas de funciones. Pero tener acceso a más datos no hace necesariamente más fáciles las decisiones financieras.',
            'Los dueños de pequeños negocios y los profesionales independientes necesitan entender qué está pasando en su negocio sin interpretar a mano reportes financieros complejos.',
            'El punto de partida fue organizar la información financiera alrededor de preguntas prácticas y hacer que lo más relevante fuera lo más fácil de entender.',
          ] },
          { type: 'note', body: 'Financial Intelligence es un concepto de portafolio que funciona con datos financieros simulados. No es una plataforma real de contabilidad ni de banca.' },
        ],
      },
      {
        id: 'research', nav: 'Investigación', eyebrow: 'Investigación y descubrimiento',
        title: 'Aprender de las herramientas que la gente ya usa.',
        blocks: [
          { type: 'text', body: ['Revisé cuatro plataformas contables consolidadas para entender en qué ayudan y dónde generan fricción para personas que no son especialistas en finanzas.'] },
          { type: 'comparison', groups: ['Fortalezas', 'Fricciones'], items: [
            { title: 'QuickBooks Online', values: [['Automatización', 'Integraciones', 'Reportes completos'], ['Curva de aprendizaje', 'Navegación compleja', 'Precio']] },
            { title: 'Xero', values: [['Interfaz limpia', 'Conciliación', 'Tareas financieras diarias'], ['Encontrar funciones avanzadas', 'Sincronización bancaria', 'Soporte']] },
            { title: 'FreshBooks', values: [['Facturación accesible', 'Simplicidad', 'Fácil para no contadores'], ['Menos profundidad en reportes', 'Menos personalización']] },
            { title: 'Zoho Books', values: [['Interfaz intuitiva', 'Automatización', 'Funcionalidad amplia'], ['Encontrar funciones avanzadas', 'Configuración compleja']] },
          ] },
          { type: 'note', body: 'Son observaciones de un análisis competitivo. En este proyecto no hubo entrevistas, encuestas ni pruebas de usabilidad.' },
          { type: 'subhead', title: 'Qué significó para el producto', body: 'El mismo patrón apareció en las cuatro herramientas: mientras más cubre un producto, más difícil es encontrar sus funciones. Las herramientas sencillas son fáciles de usar, pero explican menos. Convertí esas fricciones en tres direcciones:' },
          { type: 'cards', items: [
            { title: 'Menos lugares, más claros', body: 'Curva de aprendizaje y navegación compleja → pocas áreas, cada una con un propósito.' },
            { title: 'Profundidad a demanda', body: 'Funciones avanzadas difíciles de encontrar → el detalle está a un paso de cada resumen, nunca encima de él.' },
            { title: 'Explicar, no solo reportar', body: 'Reportes que hay que interpretar → observaciones que dicen qué cambió y señalan la evidencia.' },
          ] },
          { type: 'callout', label: 'La oportunidad', body: 'Crear una experiencia financiera que priorice la claridad y deje la información más profunda disponible cuando se necesite.' },
        ],
      },
      {
        id: 'strategy', nav: 'Estrategia', eyebrow: 'Problema y estrategia',
        title: 'Decidir qué hay que entender primero.',
        blocks: [
          { type: 'callout', label: 'Planteamiento del problema', body: 'Los dueños de pequeños negocios y los profesionales independientes necesitan entender su desempeño financiero, pero las interfaces complejas y el exceso de información pueden dificultar identificar lo que importa.' },
          { type: 'callout', label: 'Reto de diseño', tone: 'question', body: '¿Cómo podríamos organizar la información financiera para que las personas entiendan su situación actual, reconozcan cambios relevantes y anticipen posibles problemas de flujo de efectivo, sin abrumarlas?' },
          { type: 'principle', label: 'Principio de diseño', body: 'Primero claridad, profundidad cuando se necesite.' },
          { type: 'text', body: ['El principio guió cada objetivo. Cada uno se resuelve en un área concreta del producto:'] },
          { type: 'definitions', items: [
            { term: 'Hacer fácil de entender el resumen financiero', body: 'Overview' },
            { term: 'Organizar las transacciones y la actividad financiera', body: 'Transactions' },
            { term: 'Comparar ingresos y gastos', body: 'Income & Expenses' },
            { term: 'Visualizar el flujo de efectivo histórico y proyectado', body: 'Cash Flow' },
            { term: 'Explicar los insights relevantes y por qué importan', body: 'Insights, dentro de Overview' },
          ] },
          { type: 'columns', items: [
            { title: 'Para quién es', list: ['Dueños de pequeños negocios', 'Profesionales independientes', 'Personas que administran las finanzas de su negocio sin ser especialistas'] },
          ] },
        ],
      },
      {
        id: 'architecture', nav: 'Arquitectura', eyebrow: 'Arquitectura de información y UX',
        title: 'Cinco áreas de información, cada una responde una pregunta.',
        blocks: [
          { type: 'text', body: ['En lugar de mostrar todas las funciones a la vez, organicé el producto en cinco áreas. Cada una responde una pregunta práctica y enlaza con el detalle que la respalda, para pasar de un resumen a la evidencia sin buscar.'] },
          { type: 'definitions', items: [
            { term: 'Overview', body: '¿Cómo estoy ahora? Un resumen general de la situación financiera actual.' },
            { term: 'Transactions', body: '¿Qué pasó exactamente? Un registro de movimientos financieros con búsqueda y filtros.' },
            { term: 'Income & Expenses', body: '¿De dónde viene el dinero y a dónde va? Ingresos, gastos y balance neto, con desglose por categorías.' },
            { term: 'Cash Flow', body: '¿Qué es probable que pase? Balance histórico y una proyección a 30 días, con las estimaciones separadas de las cifras reales.' },
            { term: 'Insights', body: '¿Qué cambió y por qué importa? Observaciones con su evidencia. En el demo actual, Insights está integrado en Overview y no es una pantalla independiente.' },
          ] },
          { type: 'callout', label: 'Decisión de arquitectura y alcance', body: 'Durante la definición del producto se consideró una sección de reportes. Mantuve el producto en cinco áreas principales en lugar de agregar una sexta sección independiente que aumentara la complejidad de la navegación; la información necesaria se distribuye entre las áreas existentes. Las descargas en PDF o CSV no forman parte del alcance actual.' },
          { type: 'media', item: { ...media.architecture, label: 'Arquitectura de información — diagrama' } },
        ],
      },
      {
        id: 'design-system', nav: 'Nexus', eyebrow: 'Diseño visual y sistema de diseño',
        title: 'Nexus: el mismo significado en todas partes.',
        blocks: [
          { type: 'text', body: [
            'Desarrollé Nexus como la base de diseño de Financial Intelligence. Define los tokens, componentes y reglas de visualización de datos que mantienen consistentes las cinco áreas.',
            'La dirección visual es una interfaz financiera limpia y estructurada, con densidad de información equilibrada y jerarquía clara. Tres decisiones hacen la mayor parte del trabajo:',
          ] },
          { type: 'cards', items: [
            { title: 'El violeta marca lo accionable', body: 'El acento se reserva para acciones, navegación y elementos destacados, así nunca compite con los datos.' },
            { title: 'Los colores de estado no cambian de significado', body: 'Éxito, advertencia y peligro significan lo mismo en cada pantalla y en cada gráfica.' },
            { title: 'Las estimaciones siempre lo dicen', body: 'Los valores proyectados llevan la etiqueta “Estimate”, tanto en Cash Flow como en las tarjetas de insights.' },
          ] },
          { type: 'swatches', caption: 'Tokens de color. Valores tomados del código del producto.', items: tokens },
          { type: 'specs', items: [
            { label: 'Tipografía', value: 'Inter — Regular, Medium y Semi Bold' },
            { label: 'Radios', value: '8 y 10 px para tarjetas y controles, formas de píldora para elementos redondeados' },
            { label: 'Elevación', value: 'Dos sombras suaves: elementos elevados y capas superpuestas' },
          ] },
          { type: 'tags', label: 'Qué cubre Nexus', items: ['Tokens de color', 'Tipografía', 'Espaciado y layout', 'Bordes y radios', 'Sombras', 'Componentes reutilizables', 'Visualización de datos'] },
          { type: 'gallery', items: [
            { item: { ...media.nexusTokens, label: 'Nexus — tokens' } },
            { item: { ...media.nexusComponents, label: 'Nexus — componentes' } },
          ] },
        ],
      },
      {
        id: 'final-experience', nav: 'Resultado', eyebrow: 'Experiencia final',
        title: 'Del resumen a la evidencia que lo respalda.',
        blocks: [
          { type: 'media', item: { ...media.overview, label: 'Overview — modo claro' }, caption: 'Overview — la situación financiera actual de un vistazo, con los insights en la misma vista.' },
          { type: 'gallery', items: [
            { item: { ...media.insights, label: 'Insights — sección de Overview' }, caption: 'Insights — cada observación muestra su impacto y enlaza con el área que la respalda, como “View cash flow estimate”.' },
            { item: { ...media.incomeExpenses, label: 'Income & Expenses — modo claro' }, caption: 'Income & Expenses — ingresos, gastos y balance neto comparados, con desglose por categorías.' },
          ] },
          { type: 'media', item: { ...media.cashFlow, label: 'Cash Flow — modo claro' }, caption: 'Cash Flow — balance histórico y proyección a 30 días, con cada estimación señalada.' },
          { type: 'gallery', items: [
            { item: { ...media.overviewDark, label: 'Overview — modo oscuro' } },
            { item: { ...media.cashFlowDark, label: 'Cash Flow — modo oscuro' } },
          ] },
          { type: 'split', title: 'Una estimación nunca se presenta como un hecho', body: 'La proyección está marcada como estimación y enumera los supuestos en los que se basa. Estos son los supuestos que muestra el producto:', list: [
            'Los ingresos y gastos recurrentes se repiten en sus fechas habituales.',
            'Los demás movimientos continúan al promedio diario del mes hasta la fecha.',
            'Sin clientes nuevos, cambios de precio ni gastos únicos.',
          ], item: { ...media.transactions, label: 'Transactions — modo claro' }, caption: 'Transactions — un registro de cada movimiento con búsqueda y filtros.' },
          { type: 'demo', label: 'Demo interactivo', action: 'Abrir el demo en una pestaña nueva', demo },
        ],
      },
      {
        id: 'reflection', nav: 'Reflexión', eyebrow: 'Reflexión',
        title: 'Lo que me enseñó este proyecto.',
        blocks: [
          { type: 'lessons', items: [
            { title: 'Organizar alrededor de preguntas, no de funciones', body: 'Partir de las preguntas que la gente se hace —cómo estoy, qué cambió, qué viene— facilitó decidir qué debía contener cada área y qué dejar fuera.' },
            { title: 'Un sistema mantiene el significado', body: 'Construir Nexus junto con las pantallas hizo que las decisiones de color, estado y gráficas se tomaran una vez y se reutilizaran: el mismo significado se ve igual en todas partes.' },
            { title: 'Una estimación debe verse como tal', body: 'Una proyección solo sirve si las personas saben que es una proyección. Señalar las estimaciones y mostrar sus supuestos fue tan importante como la gráfica misma.' },
            { title: 'Lo que haría después', body: 'Darle a Insights su propio espacio a medida que crezcan las observaciones, y probar la estructura de cinco áreas con dueños de pequeños negocios.' },
          ] },
          { type: 'callout', label: 'Limitaciones', body: 'El producto funciona con datos simulados y no se ha probado con usuarios. Los siguientes pasos serían pruebas de usabilidad con dueños de pequeños negocios, conectar fuentes de datos reales y revisar si hacen falta reportes o exportaciones.' },
        ],
      },
    ],
  },
}
