// Financial Intelligence — case study content (EN/ES).
//
// Shared case study structure (same order for every project):
//   cover → 02 Overview & Context → 03 Research & Discovery → 04 Problem & Strategy
//   → 05 Information Architecture & UX → 06 Visual Design & Design System
//   → 07 Final Experience → 08 Reflection
//
// Replacing placeholders: give a media entry a `src` (imported image/video URL) and,
// for video, `type: 'video'`. Entries without `src` render as labeled gray panels.
// Demo: set `demo.url` to embed the published demo and enable the "open in new tab" link.
//
// Token values in chapter 06 come from the product code (financial-intelligence repo,
// src/index.css, light theme). Do not edit them by hand.

const media = {
  overview: { src: null, ratio: '16/10' },
  incomeExpenses: { src: null, ratio: '16/10' },
  cashFlow: { src: null, ratio: '16/10' },
  insights: { src: null, ratio: '16/10' },
  transactions: { src: null, ratio: '4/3' },
  architecture: { src: null, ratio: '16/9' },
  nexus: { src: null, ratio: '16/9' },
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
      intro: 'A financial analysis dashboard for small business owners and independent professionals who need to understand their finances without an accounting background. It is built on Nexus, the design system I created for the product.',
      tags: ['SaaS', 'Financial Dashboard', 'Design System'],
      meta: [
        { label: 'Role', value: 'Product Designer' },
        { label: 'Focus', value: 'Product Design, UX/UI, Information Architecture, Interaction Design, Design Systems' },
        { label: 'Design system', value: 'Nexus' },
        { label: 'Data', value: 'Simulated — portfolio concept' },
      ],
      media: { ...media.overview, label: 'Overview Screenshot' },
    },
    chapters: [
      {
        id: 'overview',
        nav: 'Overview',
        eyebrow: 'Overview & Context',
        title: 'More data doesn’t make decisions easier.',
        blocks: [
          { type: 'text', body: [
            'Financial tools can offer extensive information and dozens of features. But having access to more data does not necessarily make financial decisions easier.',
            'Small business owners and independent professionals need to understand what is happening in their business without interpreting complex financial reports by hand.',
            'The opportunity was to organize financial information around practical questions, and to make the most relevant information the easiest to understand.',
          ] },
          { type: 'note', body: 'Financial Intelligence is a portfolio concept that runs on simulated financial data. It is not a real accounting or banking platform.' },
        ],
      },
      {
        id: 'research',
        nav: 'Research',
        eyebrow: 'Research & Discovery',
        title: 'Learning from the tools people already use.',
        blocks: [
          { type: 'text', body: [
            'I reviewed four established accounting platforms to understand where they help, and where they create friction for people who are not financial specialists.',
          ] },
          { type: 'comparison', groups: ['Strengths', 'Frictions'], items: [
            { title: 'QuickBooks Online', values: [['Automation', 'Integrations', 'Comprehensive reporting'], ['Learning curve', 'Navigation complexity', 'Pricing']] },
            { title: 'Xero', values: [['Clean interface', 'Reconciliation', 'Daily financial tasks'], ['Finding advanced functionality', 'Bank synchronization', 'Support']] },
            { title: 'FreshBooks', values: [['Accessible invoicing', 'Simplicity', 'Usable for non-accountants'], ['Less depth in reporting', 'Less customization']] },
            { title: 'Zoho Books', values: [['Intuitive interface', 'Automation', 'Broad functionality'], ['Finding advanced features', 'Configuration complexity']] },
          ] },
          { type: 'note', body: 'These are observations from a competitive review. No interviews, surveys or usability tests were part of this phase.' },
          { type: 'callout', label: 'The opportunity', body: 'Create a financial experience that prioritizes clarity, and makes deeper information available when it is needed.' },
        ],
      },
      {
        id: 'strategy',
        nav: 'Strategy',
        eyebrow: 'Problem & Strategy',
        title: 'Deciding what has to be understood first.',
        blocks: [
          { type: 'callout', label: 'Problem statement', body: 'Small business owners and independent professionals need to understand their financial performance, but complex interfaces and excessive information can make it difficult to identify what matters.' },
          { type: 'callout', label: 'Design challenge', tone: 'question', body: 'How might we organize financial information so users can understand their current situation, recognize relevant changes and anticipate possible cash flow issues, without overwhelming them?' },
          { type: 'columns', items: [
            { title: 'Who it is for', list: ['Small business owners', 'Independent professionals', 'People who manage their business finances but are not financial specialists'] },
            { title: 'Product objectives', ordered: true, list: ['Make the financial overview easy to understand', 'Organize transactions and financial activity', 'Compare income and expenses', 'Visualize historical and projected cash flow', 'Explain relevant insights and why they matter'] },
          ] },
          { type: 'principle', label: 'Design principle', body: 'Clarity first, depth when needed.' },
        ],
      },
      {
        id: 'architecture',
        nav: 'Architecture',
        eyebrow: 'Information Architecture & UX',
        title: 'Five connected areas, each with one job.',
        blocks: [
          { type: 'text', body: [
            'Instead of exposing every feature at once, I organized the product into five areas. Each one has a clear purpose, and they link to each other so people can move from a summary to the detail behind it.',
          ] },
          { type: 'definitions', items: [
            { term: 'Overview', body: 'A high-level financial summary that helps people understand their current situation.' },
            { term: 'Transactions', body: 'A searchable and filterable record of financial movements.' },
            { term: 'Income & Expenses', body: 'A comparison of income, expenses and net balance, with category breakdowns.' },
            { term: 'Cash Flow', body: 'Historical balance and a 30-day projection. Actual figures and estimates are clearly distinguished, and the projection explains its assumptions.' },
            { term: 'Insights', body: 'Explainable observations based on the financial data, each with its evidence and context.' },
          ] },
          { type: 'callout', label: 'Scope decision', body: 'Reports were considered during product definition. The final product keeps the navigation to these five areas: there is no sixth Reports screen and no PDF or CSV downloads.' },
          { type: 'media', item: { ...media.architecture, label: 'Information Architecture Diagram' } },
        ],
      },
      {
        id: 'design-system',
        nav: 'Nexus',
        eyebrow: 'Visual Design & Design System',
        title: 'Nexus: one system behind every screen.',
        blocks: [
          { type: 'text', body: [
            'I developed Nexus as the design foundation of Financial Intelligence. It defines the tokens, components and data visualization rules that keep the five areas consistent.',
            'The visual direction is a clean, structured financial interface: a violet accent, balanced information density, clear hierarchy, and status and chart colors that mean the same thing everywhere. Light and Dark themes are available from Settings.',
          ] },
          { type: 'tags', label: 'What Nexus covers', items: ['Color tokens', 'Typography', 'Spacing & layout', 'Borders & radii', 'Shadows', 'Reusable components', 'Data visualization', 'Light & Dark themes'] },
          { type: 'swatches', caption: 'Color tokens, light theme. Values taken from the product code.', items: tokens },
          { type: 'specs', items: [
            { label: 'Typeface', value: 'Inter — Regular, Medium and Semi Bold' },
            { label: 'Radii', value: '8 and 10 px for cards and controls, pill shapes for rounded elements' },
            { label: 'Elevation', value: 'Two soft shadows: raised elements and overlays' },
          ] },
          { type: 'media', item: { ...media.nexus, label: 'Nexus Design System' } },
        ],
      },
      {
        id: 'final-experience',
        nav: 'Final experience',
        eyebrow: 'Final Experience',
        title: 'From the overview to the evidence behind it.',
        blocks: [
          { type: 'media', item: { ...media.overview, label: 'Overview Screenshot' }, caption: 'Overview — a high-level summary of the current financial situation.' },
          { type: 'gallery', items: [
            { item: { ...media.incomeExpenses, label: 'Income & Expenses Screenshot' }, caption: 'Income & Expenses — income, expenses and net balance compared, with category breakdowns.' },
            { item: { ...media.insights, label: 'Insights Screenshot' }, caption: 'Insights — observations shown with the evidence behind them.' },
          ] },
          { type: 'media', item: { ...media.cashFlow, label: 'Cash Flow Screenshot' }, caption: 'Cash Flow — historical balance and a 30-day projection, with every estimate labeled.' },
          { type: 'split', title: 'Estimates are never presented as facts', body: 'The projection is marked as an estimate and lists the assumptions it is based on. These are the assumptions shown in the product:', list: [
            'Recurring income and expenses repeat on their usual dates.',
            'Other items continue at the average daily amount of the month so far.',
            'No new clients, price changes or one-off costs.',
          ], item: { ...media.transactions, label: 'Transactions Detail' }, caption: 'Transactions — a searchable, filterable record of every movement.' },
          { type: 'demo', label: 'Interactive Demo', note: 'The interactive demo will be embedded here once it is published.', action: 'Open the demo in a new tab', pending: 'Link coming soon', demo },
        ],
      },
      {
        id: 'reflection',
        nav: 'Reflection',
        eyebrow: 'Reflection',
        title: 'What this project taught me.',
        blocks: [
          { type: 'lessons', items: [
            { title: 'Organize around questions, not features', body: 'Financial Intelligence shows how a dense subject can be organized around a few practical questions instead of every available feature.' },
            { title: 'Five areas, each with one job', body: 'Keeping the product to five connected areas gave every screen a clear purpose, and made it easier to move from a summary to the detail behind it.' },
            { title: 'A system keeps meaning consistent', body: 'Building Nexus alongside the screens kept color, status and chart decisions consistent, so the same meaning looks the same everywhere.' },
            { title: 'An estimate has to look like one', body: 'A projection is only useful if people know it is a projection. Labeling estimates and listing their assumptions became as important as the chart itself.' },
          ] },
          { type: 'callout', label: 'Limitations & next steps', body: 'The product runs on simulated data and has not been tested with users. Next steps would be usability testing with small business owners, connecting real data sources, and revisiting whether reports or exports are needed.' },
        ],
      },
    ],
  },

  es: {
    cover: {
      label: 'Concepto de producto interactivo',
      subtitle: 'Diseñar una experiencia financiera más clara para pequeños negocios.',
      intro: 'Un dashboard de análisis financiero para dueños de pequeños negocios y profesionales independientes que necesitan entender sus finanzas sin conocimientos de contabilidad. Está construido sobre Nexus, el sistema de diseño que creé para el producto.',
      tags: ['SaaS', 'Dashboard financiero', 'Sistema de diseño'],
      meta: [
        { label: 'Rol', value: 'Product Designer' },
        { label: 'Enfoque', value: 'Product Design, UX/UI, arquitectura de información, diseño de interacción, sistemas de diseño' },
        { label: 'Sistema de diseño', value: 'Nexus' },
        { label: 'Datos', value: 'Simulados — concepto de portafolio' },
      ],
      media: { ...media.overview, label: 'Captura de Overview' },
    },
    chapters: [
      {
        id: 'overview',
        nav: 'Contexto',
        eyebrow: 'Contexto',
        title: 'Más datos no facilitan las decisiones.',
        blocks: [
          { type: 'text', body: [
            'Las herramientas financieras pueden ofrecer muchísima información y decenas de funciones. Pero tener acceso a más datos no hace necesariamente más fáciles las decisiones financieras.',
            'Los dueños de pequeños negocios y los profesionales independientes necesitan entender qué está pasando en su negocio sin interpretar a mano reportes financieros complejos.',
            'La oportunidad era organizar la información financiera alrededor de preguntas prácticas y hacer que lo más relevante fuera lo más fácil de entender.',
          ] },
          { type: 'note', body: 'Financial Intelligence es un concepto de portafolio que funciona con datos financieros simulados. No es una plataforma real de contabilidad ni de banca.' },
        ],
      },
      {
        id: 'research',
        nav: 'Investigación',
        eyebrow: 'Investigación y descubrimiento',
        title: 'Aprender de las herramientas que la gente ya usa.',
        blocks: [
          { type: 'text', body: [
            'Revisé cuatro plataformas contables consolidadas para entender en qué ayudan y dónde generan fricción para personas que no son especialistas en finanzas.',
          ] },
          { type: 'comparison', groups: ['Fortalezas', 'Fricciones'], items: [
            { title: 'QuickBooks Online', values: [['Automatización', 'Integraciones', 'Reportes completos'], ['Curva de aprendizaje', 'Navegación compleja', 'Precio']] },
            { title: 'Xero', values: [['Interfaz limpia', 'Conciliación', 'Tareas financieras diarias'], ['Encontrar funciones avanzadas', 'Sincronización bancaria', 'Soporte']] },
            { title: 'FreshBooks', values: [['Facturación accesible', 'Simplicidad', 'Fácil para no contadores'], ['Menos profundidad en reportes', 'Menos personalización']] },
            { title: 'Zoho Books', values: [['Interfaz intuitiva', 'Automatización', 'Funcionalidad amplia'], ['Encontrar funciones avanzadas', 'Configuración compleja']] },
          ] },
          { type: 'note', body: 'Son observaciones de un análisis competitivo. En esta fase no hubo entrevistas, encuestas ni pruebas de usabilidad.' },
          { type: 'callout', label: 'La oportunidad', body: 'Crear una experiencia financiera que priorice la claridad y deje la información más profunda disponible cuando se necesite.' },
        ],
      },
      {
        id: 'strategy',
        nav: 'Estrategia',
        eyebrow: 'Problema y estrategia',
        title: 'Decidir qué hay que entender primero.',
        blocks: [
          { type: 'callout', label: 'Planteamiento del problema', body: 'Los dueños de pequeños negocios y los profesionales independientes necesitan entender su desempeño financiero, pero las interfaces complejas y el exceso de información pueden dificultar identificar lo que importa.' },
          { type: 'callout', label: 'Reto de diseño', tone: 'question', body: '¿Cómo podríamos organizar la información financiera para que las personas entiendan su situación actual, reconozcan cambios relevantes y anticipen posibles problemas de flujo de efectivo, sin abrumarlas?' },
          { type: 'columns', items: [
            { title: 'Para quién es', list: ['Dueños de pequeños negocios', 'Profesionales independientes', 'Personas que administran las finanzas de su negocio sin ser especialistas'] },
            { title: 'Objetivos del producto', ordered: true, list: ['Hacer fácil de entender el resumen financiero', 'Organizar las transacciones y la actividad financiera', 'Comparar ingresos y gastos', 'Visualizar el flujo de efectivo histórico y proyectado', 'Explicar los insights relevantes y por qué importan'] },
          ] },
          { type: 'principle', label: 'Principio de diseño', body: 'Primero claridad, profundidad cuando se necesite.' },
        ],
      },
      {
        id: 'architecture',
        nav: 'Arquitectura',
        eyebrow: 'Arquitectura de información y UX',
        title: 'Cinco áreas conectadas, cada una con una tarea.',
        blocks: [
          { type: 'text', body: [
            'En lugar de mostrar todas las funciones a la vez, organicé el producto en cinco áreas. Cada una tiene un propósito claro y se enlazan entre sí, para pasar de un resumen al detalle que lo respalda.',
          ] },
          { type: 'definitions', items: [
            { term: 'Overview', body: 'Un resumen financiero general que ayuda a entender la situación actual.' },
            { term: 'Transactions', body: 'Un registro de movimientos financieros con búsqueda y filtros.' },
            { term: 'Income & Expenses', body: 'Una comparación de ingresos, gastos y balance neto, con desglose por categorías.' },
            { term: 'Cash Flow', body: 'Balance histórico y una proyección a 30 días. Las cifras reales y las estimaciones se distinguen con claridad, y la proyección explica sus supuestos.' },
            { term: 'Insights', body: 'Observaciones explicables basadas en los datos financieros, cada una con su evidencia y contexto.' },
          ] },
          { type: 'callout', label: 'Decisión de alcance', body: 'Durante la definición del producto se consideraron los reportes. El producto final mantiene la navegación en estas cinco áreas: no hay una sexta pantalla de Reports ni descargas en PDF o CSV.' },
          { type: 'media', item: { ...media.architecture, label: 'Diagrama de arquitectura de información' } },
        ],
      },
      {
        id: 'design-system',
        nav: 'Nexus',
        eyebrow: 'Diseño visual y sistema de diseño',
        title: 'Nexus: un sistema detrás de cada pantalla.',
        blocks: [
          { type: 'text', body: [
            'Desarrollé Nexus como la base de diseño de Financial Intelligence. Define los tokens, componentes y reglas de visualización de datos que mantienen consistentes las cinco áreas.',
            'La dirección visual es una interfaz financiera limpia y estructurada: un acento violeta, densidad de información equilibrada, jerarquía clara y colores de estado y de gráficas que significan lo mismo en todas partes. Los temas claro y oscuro están disponibles desde Settings.',
          ] },
          { type: 'tags', label: 'Qué cubre Nexus', items: ['Tokens de color', 'Tipografía', 'Espaciado y layout', 'Bordes y radios', 'Sombras', 'Componentes reutilizables', 'Visualización de datos', 'Temas claro y oscuro'] },
          { type: 'swatches', caption: 'Tokens de color, tema claro. Valores tomados del código del producto.', items: tokens },
          { type: 'specs', items: [
            { label: 'Tipografía', value: 'Inter — Regular, Medium y Semi Bold' },
            { label: 'Radios', value: '8 y 10 px para tarjetas y controles, formas de píldora para elementos redondeados' },
            { label: 'Elevación', value: 'Dos sombras suaves: elementos elevados y capas superpuestas' },
          ] },
          { type: 'media', item: { ...media.nexus, label: 'Sistema de diseño Nexus' } },
        ],
      },
      {
        id: 'final-experience',
        nav: 'Resultado',
        eyebrow: 'Experiencia final',
        title: 'Del resumen a la evidencia que lo respalda.',
        blocks: [
          { type: 'media', item: { ...media.overview, label: 'Captura de Overview' }, caption: 'Overview — un resumen general de la situación financiera actual.' },
          { type: 'gallery', items: [
            { item: { ...media.incomeExpenses, label: 'Captura de Income & Expenses' }, caption: 'Income & Expenses — ingresos, gastos y balance neto comparados, con desglose por categorías.' },
            { item: { ...media.insights, label: 'Captura de Insights' }, caption: 'Insights — observaciones acompañadas de la evidencia que las respalda.' },
          ] },
          { type: 'media', item: { ...media.cashFlow, label: 'Captura de Cash Flow' }, caption: 'Cash Flow — balance histórico y proyección a 30 días, con cada estimación señalada.' },
          { type: 'split', title: 'Una estimación nunca se presenta como un hecho', body: 'La proyección está marcada como estimación y enumera los supuestos en los que se basa. Estos son los supuestos que muestra el producto:', list: [
            'Los ingresos y gastos recurrentes se repiten en sus fechas habituales.',
            'Los demás movimientos continúan al promedio diario del mes hasta la fecha.',
            'Sin clientes nuevos, cambios de precio ni gastos únicos.',
          ], item: { ...media.transactions, label: 'Detalle de Transactions' }, caption: 'Transactions — un registro de cada movimiento con búsqueda y filtros.' },
          { type: 'demo', label: 'Demo interactivo', note: 'El demo interactivo se integrará aquí cuando esté publicado.', action: 'Abrir el demo en una pestaña nueva', pending: 'Enlace próximamente', demo },
        ],
      },
      {
        id: 'reflection',
        nav: 'Reflexión',
        eyebrow: 'Reflexión',
        title: 'Lo que me enseñó este proyecto.',
        blocks: [
          { type: 'lessons', items: [
            { title: 'Organizar alrededor de preguntas, no de funciones', body: 'Financial Intelligence muestra cómo un tema denso puede organizarse alrededor de unas cuantas preguntas prácticas en lugar de todas las funciones disponibles.' },
            { title: 'Cinco áreas, cada una con una tarea', body: 'Limitar el producto a cinco áreas conectadas le dio a cada pantalla un propósito claro y facilitó pasar de un resumen al detalle que lo respalda.' },
            { title: 'Un sistema mantiene el significado', body: 'Construir Nexus junto con las pantallas mantuvo consistentes las decisiones de color, estado y gráficas: el mismo significado se ve igual en todas partes.' },
            { title: 'Una estimación debe verse como tal', body: 'Una proyección solo sirve si las personas saben que es una proyección. Señalar las estimaciones y mostrar sus supuestos fue tan importante como la gráfica misma.' },
          ] },
          { type: 'callout', label: 'Limitaciones y siguientes pasos', body: 'El producto funciona con datos simulados y no se ha probado con usuarios. Los siguientes pasos serían pruebas de usabilidad con dueños de pequeños negocios, conectar fuentes de datos reales y revisar si hacen falta reportes o exportaciones.' },
        ],
      },
    ],
  },
}
