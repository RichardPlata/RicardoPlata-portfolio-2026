// AURA Drive — case study content (EN/ES).
// Uses ONLY the existing AURA media (same files, same paths). Feature status was checked
// against the demo source (RichardPlata/aura-drive-showroom):
//   Interactive  = built and working in the published demo
//   Sample data  = working interface that shows simulated content or scripted responses
// Drive mode colors come from the demo code (CenterScreenOverlay.jsx).
import { auraProjectsVideo, auraDriveModesVideo, auraExteriorVideo } from '../../data/mediaAssets.js'

const demo = 'https://aura-drive-showroom.vercel.app/'

const m = {
  cover: { src: auraProjectsVideo, type: 'video', ratio: '16/9' },
  exterior: { src: auraExteriorVideo, type: 'video', ratio: '16/9' },
  modes: { src: auraDriveModesVideo, type: 'video', ratio: '16/9' },
}

const modeSwatches = [
  { name: 'Comfort', value: '#4FC3F7' },
  { name: 'Sport', value: '#FF4D4D' },
  { name: 'Eco', value: '#66BB6A' },
]

export default {
  slug: 'aura-drive',
  title: 'AURA Drive',
  accent: '#4F8FD8',

  en: {
    cover: {
      label: 'Interactive 3D concept',
      subtitle: 'Automotive UX · HMI · 3D Interaction',
      intro: 'AURA Drive is a concept that explores how the digital experience inside a vehicle could evolve. Built around a 3D model of a Peugeot 2008, it connects the exterior of the car with its interior and its digital interfaces in one explorable experience.',
      tags: ['Automotive UX', 'HMI', '3D Interaction', 'Motion'],
      cta: { label: 'Launch interactive demo', href: demo },
      meta: [
        { label: 'Project', value: 'AURA Drive' },
        { label: 'Category', value: 'Automotive UX / HMI / 3D Interaction' },
        { label: 'Vehicle', value: 'Peugeot 2008 (3D model)' },
        { label: 'Role', value: 'UX/UI Design, HMI Design, 3D Interaction, Frontend Development' },
        { label: 'Tools', value: 'Figma, Blender, React, Vite, Three.js, React Three Fiber, Drei, GSAP' },
        { label: 'Platform', value: 'Web — interactive experience' },
      ],
      media: { ...m.cover, label: 'AURA Drive showroom' },
    },
    chapters: [
      {
        id: 'overview', nav: 'Overview', eyebrow: 'Overview & Context',
        title: 'A car as a digital ecosystem, not only a physical object.',
        blocks: [
          { type: 'text', body: [
            'AURA Drive explores Automotive UX and Human-Machine Interface design. Instead of presenting interfaces as isolated screens, it places them inside the vehicle they belong to.',
            'The goal was to build an interactive experience where people can explore the car, step inside, and discover its main interfaces: the instrument cluster, the center display, ambient lighting, navigation and vehicle information.',
          ] },
          { type: 'note', body: 'AURA Drive is an experimental concept. It is not affiliated with Peugeot, and the vehicle data shown in the interfaces is simulated.' },
        ],
      },
      {
        id: 'research', nav: 'Research', eyebrow: 'Research & Discovery',
        title: 'What contemporary cockpits taught the concept.',
        blocks: [
          { type: 'text', body: ['This phase was a conceptual exploration and a review of references rather than formal research. These are the aspects of automotive design that shaped the project’s decisions:'] },
          { type: 'cards', items: [
            { title: 'Digital cockpit', body: 'Driving information and secondary tasks are now spread across several screens that have to feel like one system.' },
            { title: 'Instrument cluster', body: 'The display in front of the driver keeps the essentials — speed and vehicle state — readable at a glance.' },
            { title: 'Center display', body: 'Navigation, media, phone, climate and vehicle settings live on a shared screen with its own hierarchy.' },
            { title: 'Ambient lighting', body: 'Light inside the cabin can reflect the state of the car, not only decorate it.' },
            { title: 'Physical and digital controls', body: 'Interfaces have to coexist with the steering wheel, buttons and the space around the driver.' },
            { title: 'Information and safety', body: 'Every screen competes for the driver’s attention, so priority and legibility matter more than density.' },
          ] },
          { type: 'note', body: 'No interviews, surveys or user tests were part of this project.' },
          { type: 'callout', label: 'The opportunity', body: 'Explore a digital experience where the vehicle, its environment and its interfaces feel integrated and interactive.' },
        ],
      },
      {
        id: 'strategy', nav: 'Strategy', eyebrow: 'Problem & Strategy',
        title: 'Not a collection of screens, but one coherent experience.',
        blocks: [
          { type: 'callout', label: 'The challenge', body: 'A car’s digital experience shouldn’t be understood as a set of independent screens. AURA Drive had to connect the car, its surroundings and its interfaces into one coherent experience.' },
          { type: 'columns', items: [
            { title: 'Objectives', ordered: true, list: ['Explore the vehicle in 3D', 'Connect the exterior with the interior', 'Design an HMI experience that lets people explore features', 'Set a clear visual hierarchy for information', 'Integrate interaction, motion and visual feedback', 'Keep the experience intuitive and visually consistent'] },
            { title: 'Strategic decisions', list: ['Start outside the car, so the interior and its screens have physical context', 'Use the door as the transition between exploring and entering', 'Let each drive mode change the interface and the cabin light together', 'Keep all HMI features reachable from one center display'] },
          ] },
        ],
      },
      {
        id: 'experience', nav: 'Architecture', eyebrow: 'Information Architecture & UX',
        title: 'From the showroom floor to the driver’s seat.',
        blocks: [
          { type: 'flow', wide: true, items: [
            { title: 'Exterior' }, { title: 'Exploration' }, { title: 'Enter the vehicle' }, { title: 'Cockpit' }, { title: 'HMI interfaces' }, { title: 'Explore features' }, { title: 'Exit' },
          ], caption: 'The main flow of the experience.' },
          { type: 'subhead', index: '01', title: 'Exterior experience', body: 'The Peugeot 2008 model can be orbited freely. Hotspots open and close the driver’s door, the headlights run a welcome sequence, and “Enter Vehicle” moves the camera inside.' },
          { type: 'subhead', index: '02', title: 'Interior experience', body: 'Inside, the cockpit activates: ambient lighting follows the active drive mode, and the instrument cluster and center display come to life. A UI view brings the screens closer, and “Exit Vehicle” returns to the exterior.' },
          { type: 'subhead', index: '03', title: 'HMI experience', body: 'Every feature is reachable from the center display. This is the real state of each one in the demo:' },
          { type: 'definitions', items: [
            { term: 'Instrument Cluster', status: 'Interactive', body: 'Speed and vehicle state in front of the driver, with a head-up speed display.' },
            { term: 'Center Display', status: 'Interactive', body: 'Home grid with access to every feature, plus a “more” view.' },
            { term: 'Drive Modes', status: 'Interactive', body: 'Comfort, Sport and Eco, each changing the interface accent and the cabin lighting.' },
            { term: 'Climate Control', status: 'Interactive', body: 'Cabin climate screen connected to the active drive mode.' },
            { term: 'Cabin & Vehicle Controls', status: 'Interactive', body: 'Ambient light color and vehicle control screens.' },
            { term: 'Navigation', status: 'Sample data', body: 'Trip card with destination, ETA and next maneuver, using a simulated route.' },
            { term: 'Vehicle Health', status: 'Sample data', body: 'System status overview with simulated vehicle data.' },
            { term: 'Media & Phone', status: 'Sample data', body: 'Media and phone screens with sample content.' },
            { term: 'AURA Assistant', status: 'Sample data', body: 'Preset commands with scripted responses that can open other screens. It is not a voice or AI assistant.' },
          ] },
        ],
      },
      {
        id: 'visual-design', nav: 'Visual design', eyebrow: 'Visual Design',
        title: 'A dark cockpit where color carries meaning.',
        blocks: [
          { type: 'text', body: [
            'The cockpit uses a dark interface so the screens sit naturally in the cabin and keep contrast high. Information is layered by priority: driving essentials in the cluster, features and settings on the center display.',
            'Each drive mode has its own accent color. The same color appears in the interface and in the ambient lighting, so a change of mode is visible across the whole cabin, not only on one screen.',
          ] },
          { type: 'swatches', caption: 'Drive mode accents, taken from the demo code.', items: modeSwatches },
          { type: 'specs', items: [
            { label: 'Hierarchy', value: 'Cluster for driving essentials, center display for features, HUD for speed' },
            { label: 'Components', value: 'Feature tiles, mode selector, status cards, indicators and navigation bar' },
            { label: 'States', value: 'Active screen, active drive mode, and feedback after each action' },
          ] },
          { type: 'note', body: 'There is no documented design system for AURA Drive. These are the visual principles and components actually used in the demo.' },
        ],
      },
      {
        id: 'final-experience', nav: 'Final experience', eyebrow: 'Final Experience — Interactive 3D',
        title: 'Model, motion and interface working together.',
        blocks: [
          { type: 'media', item: { ...m.exterior, label: 'From exterior to cockpit' }, caption: 'From the exterior to the cockpit: the door opens, the camera moves inside and the cabin activates.' },
          { type: 'media', item: { ...m.modes, label: 'Drive modes' }, caption: 'Drive modes: the interface accent and the ambient lighting change together.' },
          { type: 'cta', body: 'The best way to understand AURA Drive is to explore it.', label: 'Experience AURA Drive', href: demo },
        ],
      },
      {
        id: 'technology', nav: 'Technology', eyebrow: 'Design & Technology',
        title: 'How the experience was built.',
        blocks: [
          { type: 'definitions', items: [
            { term: 'React + Vite', body: 'Application structure and development of the experience.' },
            { term: 'Three.js + React Three Fiber', body: 'Rendering and visualization of the vehicle in 3D.' },
            { term: 'Drei', body: 'Helpers and controls for the 3D scene, such as orbit controls and model loading.' },
            { term: 'GSAP', body: 'Animations and transitions: the door, camera moves and interface changes.' },
            { term: 'Blender', body: 'Preparation of the 3D model.' },
            { term: 'CSS', body: 'Styling of the HMI screens and overlays.' },
          ] },
          { type: 'text', body: ['One of the main implementation challenges was placing the HMI interfaces on the cockpit screens of the model, so they read as part of the car rather than as overlays floating in front of it.'] },
        ],
      },
      {
        id: 'reflection', nav: 'Reflection', eyebrow: 'Reflection',
        title: 'What AURA Drive let me explore.',
        blocks: [
          { type: 'lessons', items: [
            { title: 'Interfaces need a physical context', body: 'Seeing the screens inside the cabin changed how I judged hierarchy and legibility, compared with designing them as flat mockups.' },
            { title: 'Motion explains state', body: 'Transitions between the exterior, the interior and each drive mode tell people where they are and what changed.' },
            { title: 'Design and implementation shape each other', body: 'Building the experience myself showed how 3D, interface design and code constrain and inform one another.' },
            { title: 'Room to grow', body: 'Navigation, vehicle health and the assistant run on sample data. Developing them further, and refining the cluster and HUD, are the next steps for the concept.' },
          ] },
          { type: 'cta', label: 'Launch interactive demo', href: demo },
        ],
      },
    ],
  },

  es: {
    cover: {
      label: 'Concepto interactivo en 3D',
      subtitle: 'Automotive UX · HMI · Interacción 3D',
      intro: 'AURA Drive es un concepto que explora cómo podría evolucionar la experiencia digital dentro de un vehículo. Construido alrededor de un modelo 3D de un Peugeot 2008, conecta el exterior del auto con su interior y sus interfaces digitales en una sola experiencia explorable.',
      tags: ['Automotive UX', 'HMI', 'Interacción 3D', 'Motion'],
      cta: { label: 'Abrir el demo interactivo', href: demo },
      meta: [
        { label: 'Proyecto', value: 'AURA Drive' },
        { label: 'Categoría', value: 'Automotive UX / HMI / Interacción 3D' },
        { label: 'Vehículo', value: 'Peugeot 2008 (modelo 3D)' },
        { label: 'Rol', value: 'Diseño UX/UI, diseño HMI, interacción 3D, desarrollo frontend' },
        { label: 'Herramientas', value: 'Figma, Blender, React, Vite, Three.js, React Three Fiber, Drei, GSAP' },
        { label: 'Plataforma', value: 'Web — experiencia interactiva' },
      ],
      media: { ...m.cover, label: 'Showroom de AURA Drive' },
    },
    chapters: [
      {
        id: 'overview', nav: 'Contexto', eyebrow: 'Contexto',
        title: 'Un auto como ecosistema digital, no solo como objeto físico.',
        blocks: [
          { type: 'text', body: [
            'AURA Drive explora el Automotive UX y el diseño de Human-Machine Interface. En lugar de presentar las interfaces como pantallas aisladas, las coloca dentro del vehículo al que pertenecen.',
            'El objetivo fue construir una experiencia interactiva para explorar el auto, entrar en él y descubrir sus interfaces principales: el instrument cluster, la pantalla central, la iluminación ambiental, la navegación y la información del vehículo.',
          ] },
          { type: 'note', body: 'AURA Drive es un concepto experimental. No está afiliado a Peugeot y los datos del vehículo que muestran las interfaces son simulados.' },
        ],
      },
      {
        id: 'research', nav: 'Investigación', eyebrow: 'Investigación y descubrimiento',
        title: 'Lo que las cabinas actuales enseñaron al concepto.',
        blocks: [
          { type: 'text', body: ['Esta fase fue una exploración conceptual y un análisis de referencias, no una investigación formal. Estos son los aspectos del diseño automotriz que influyeron en las decisiones del proyecto:'] },
          { type: 'cards', items: [
            { title: 'Digital cockpit', body: 'La información de manejo y las tareas secundarias se reparten ahora en varias pantallas que deben sentirse como un solo sistema.' },
            { title: 'Instrument cluster', body: 'La pantalla frente al conductor mantiene lo esencial —velocidad y estado del vehículo— legible de un vistazo.' },
            { title: 'Pantalla central', body: 'Navegación, medios, teléfono, clima y ajustes del vehículo conviven en una pantalla con su propia jerarquía.' },
            { title: 'Iluminación ambiental', body: 'La luz de la cabina puede reflejar el estado del auto, no solo decorarlo.' },
            { title: 'Controles físicos y digitales', body: 'Las interfaces deben convivir con el volante, los botones y el espacio alrededor del conductor.' },
            { title: 'Información y seguridad', body: 'Cada pantalla compite por la atención del conductor, así que la prioridad y la legibilidad importan más que la densidad.' },
          ] },
          { type: 'note', body: 'En este proyecto no hubo entrevistas, encuestas ni pruebas con usuarios.' },
          { type: 'callout', label: 'La oportunidad', body: 'Explorar una experiencia digital donde el vehículo, su entorno y sus interfaces se sientan integrados e interactivos.' },
        ],
      },
      {
        id: 'strategy', nav: 'Estrategia', eyebrow: 'Problema y estrategia',
        title: 'No una colección de pantallas, sino una experiencia coherente.',
        blocks: [
          { type: 'callout', label: 'El reto', body: 'La experiencia digital de un auto no debería entenderse como un conjunto de pantallas independientes. AURA Drive tenía que conectar el auto, su entorno y sus interfaces en una experiencia coherente.' },
          { type: 'columns', items: [
            { title: 'Objetivos', ordered: true, list: ['Explorar el vehículo en 3D', 'Conectar el exterior con el interior', 'Diseñar una experiencia HMI para explorar funciones', 'Definir una jerarquía visual clara para la información', 'Integrar interacción, movimiento y respuesta visual', 'Mantener una experiencia intuitiva y visualmente consistente'] },
            { title: 'Decisiones estratégicas', list: ['Empezar fuera del auto, para que el interior y sus pantallas tengan contexto físico', 'Usar la puerta como transición entre explorar y entrar', 'Que cada modo de manejo cambie la interfaz y la luz de la cabina a la vez', 'Que todas las funciones HMI sean accesibles desde la pantalla central'] },
          ] },
        ],
      },
      {
        id: 'experience', nav: 'Arquitectura', eyebrow: 'Arquitectura de información y UX',
        title: 'Del piso del showroom al asiento del conductor.',
        blocks: [
          { type: 'flow', wide: true, items: [
            { title: 'Exterior' }, { title: 'Exploración' }, { title: 'Entrada al vehículo' }, { title: 'Cabina' }, { title: 'Interfaces HMI' }, { title: 'Explorar funciones' }, { title: 'Salida' },
          ], caption: 'El flujo principal de la experiencia.' },
          { type: 'subhead', index: '01', title: 'Experiencia exterior', body: 'El modelo del Peugeot 2008 se puede orbitar libremente. Los hotspots abren y cierran la puerta del conductor, los faros hacen una secuencia de bienvenida y “Enter Vehicle” lleva la cámara al interior.' },
          { type: 'subhead', index: '02', title: 'Experiencia interior', body: 'Dentro, la cabina se activa: la iluminación ambiental sigue el modo de manejo y el instrument cluster y la pantalla central se encienden. Una vista de UI acerca las pantallas, y “Exit Vehicle” regresa al exterior.' },
          { type: 'subhead', index: '03', title: 'Experiencia HMI', body: 'Todas las funciones se abren desde la pantalla central. Este es el estado real de cada una en el demo:' },
          { type: 'definitions', items: [
            { term: 'Instrument Cluster', status: 'Interactivo', body: 'Velocidad y estado del vehículo frente al conductor, con velocidad en el HUD.' },
            { term: 'Pantalla central', status: 'Interactivo', body: 'Menú principal con acceso a todas las funciones y una vista de “más”.' },
            { term: 'Modos de manejo', status: 'Interactivo', body: 'Comfort, Sport y Eco; cada uno cambia el acento de la interfaz y la luz de la cabina.' },
            { term: 'Climate Control', status: 'Interactivo', body: 'Pantalla de clima conectada con el modo de manejo activo.' },
            { term: 'Cabina y controles', status: 'Interactivo', body: 'Color de la luz ambiental y pantallas de control del vehículo.' },
            { term: 'Navegación', status: 'Datos de ejemplo', body: 'Tarjeta de viaje con destino, ETA y siguiente maniobra, sobre una ruta simulada.' },
            { term: 'Vehicle Health', status: 'Datos de ejemplo', body: 'Resumen del estado de los sistemas con datos simulados.' },
            { term: 'Medios y teléfono', status: 'Datos de ejemplo', body: 'Pantallas de medios y teléfono con contenido de ejemplo.' },
            { term: 'AURA Assistant', status: 'Datos de ejemplo', body: 'Comandos predefinidos con respuestas programadas que pueden abrir otras pantallas. No es un asistente de voz ni de IA.' },
          ] },
        ],
      },
      {
        id: 'visual-design', nav: 'Diseño visual', eyebrow: 'Diseño visual',
        title: 'Una cabina oscura donde el color tiene significado.',
        blocks: [
          { type: 'text', body: [
            'La cabina usa una interfaz oscura para que las pantallas se integren al interior y mantengan alto contraste. La información se ordena por prioridad: lo esencial de manejo en el cluster, funciones y ajustes en la pantalla central.',
            'Cada modo de manejo tiene su propio color de acento. El mismo color aparece en la interfaz y en la iluminación ambiental, así que un cambio de modo se ve en toda la cabina, no solo en una pantalla.',
          ] },
          { type: 'swatches', caption: 'Acentos de los modos de manejo, tomados del código del demo.', items: modeSwatches },
          { type: 'specs', items: [
            { label: 'Jerarquía', value: 'Cluster para lo esencial de manejo, pantalla central para funciones, HUD para la velocidad' },
            { label: 'Componentes', value: 'Mosaicos de funciones, selector de modo, tarjetas de estado, indicadores y barra de navegación' },
            { label: 'Estados', value: 'Pantalla activa, modo de manejo activo y respuesta después de cada acción' },
          ] },
          { type: 'note', body: 'AURA Drive no tiene un sistema de diseño documentado. Estos son los principios visuales y componentes que realmente usa el demo.' },
        ],
      },
      {
        id: 'final-experience', nav: 'Resultado', eyebrow: 'Experiencia final — 3D interactivo',
        title: 'Modelo, movimiento e interfaz trabajando juntos.',
        blocks: [
          { type: 'media', item: { ...m.exterior, label: 'Del exterior a la cabina' }, caption: 'Del exterior a la cabina: la puerta se abre, la cámara entra y la cabina se activa.' },
          { type: 'media', item: { ...m.modes, label: 'Modos de manejo' }, caption: 'Modos de manejo: el acento de la interfaz y la iluminación ambiental cambian juntos.' },
          { type: 'cta', body: 'La mejor forma de entender AURA Drive es explorarlo.', label: 'Explorar AURA Drive', href: demo },
        ],
      },
      {
        id: 'technology', nav: 'Tecnología', eyebrow: 'Diseño y tecnología',
        title: 'Cómo se construyó la experiencia.',
        blocks: [
          { type: 'definitions', items: [
            { term: 'React + Vite', body: 'Estructura de la aplicación y desarrollo de la experiencia.' },
            { term: 'Three.js + React Three Fiber', body: 'Renderizado y visualización del vehículo en 3D.' },
            { term: 'Drei', body: 'Herramientas y controles para la escena 3D, como la órbita de cámara y la carga del modelo.' },
            { term: 'GSAP', body: 'Animaciones y transiciones: la puerta, los movimientos de cámara y los cambios de interfaz.' },
            { term: 'Blender', body: 'Preparación del modelo 3D.' },
            { term: 'CSS', body: 'Estilos de las pantallas HMI y de las capas de interfaz.' },
          ] },
          { type: 'text', body: ['Uno de los principales retos de implementación fue ubicar las interfaces HMI sobre las pantallas de la cabina del modelo, para que se leyeran como parte del auto y no como capas flotando frente a él.'] },
        ],
      },
      {
        id: 'reflection', nav: 'Reflexión', eyebrow: 'Reflexión',
        title: 'Lo que AURA Drive me permitió explorar.',
        blocks: [
          { type: 'lessons', items: [
            { title: 'Las interfaces necesitan contexto físico', body: 'Ver las pantallas dentro de la cabina cambió cómo evaluaba la jerarquía y la legibilidad, comparado con diseñarlas como mockups planos.' },
            { title: 'El movimiento explica el estado', body: 'Las transiciones entre exterior, interior y cada modo de manejo le dicen a la persona dónde está y qué cambió.' },
            { title: 'Diseño e implementación se influyen', body: 'Construir la experiencia yo mismo me mostró cómo el 3D, el diseño de interfaces y el código se condicionan entre sí.' },
            { title: 'Espacio para crecer', body: 'La navegación, Vehicle Health y el asistente funcionan con datos de ejemplo. Desarrollarlos más y refinar el cluster y el HUD son los siguientes pasos del concepto.' },
          ] },
          { type: 'cta', label: 'Abrir el demo interactivo', href: demo },
        ],
      },
    ],
  },
}
