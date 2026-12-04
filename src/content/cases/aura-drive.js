// AURA Drive — case study content (EN/ES).
// Media: frames and an edited walkthrough taken from Ricardo's own recordings of the demo
// (src/assets/portfolio-v2/aura-drive, see its manifest), plus the existing drive-modes recording.
// Interactions were checked against the demo source (RichardPlata/aura-drive-showroom):
//   Showroom.jsx (door / Enter / Exit / UI view, start-up sequence), Hotspot.jsx,
//   ScreenAnchorUI.jsx (HTML UI anchored to a named mesh of the model),
//   CenterScreenOverlay.jsx (nav bar, home grid, back, drive modes, ambient colors),
//   InteriorLight.jsx (cabin light from drive mode or chosen ambient color),
//   AuraAssistantScreen.jsx (preset commands that open screens or set Sport mode).
// Status labels: "Interactive" = works in the demo; "Sample data" = working UI with
//   simulated content or scripted responses.
import { auraDriveModesVideo, auraDriveModesPoster } from '../../data/mediaAssets.js'
import { auraMedia as ad } from '../../data/portfolioMedia.js'

const demo = 'https://aura-drive-showroom.vercel.app/'

const m = {
  // Closer framing of the exterior frame (the empty floor around the car removed).
  cover: { src: ad.exteriorClose, ratio: '16/9' },
  model: { src: ad.exterior, ratio: '16/9' },
  door: { src: ad.entry, ratio: '16/9' },
  interior: { src: ad.cockpit, ratio: '16/9' },
  // Native-resolution close-ups of the cluster and the center display.
  centerHome: { src: ad.center, ratio: '16/9' },
  centerFeature: { src: ad.cluster, ratio: '16/9' },
  cluster: { src: null, ratio: '16/9', optional: true },
  ambient: { src: ad.modes, ratio: '16/9' },
  // Short muted loop of the three drive modes (existing recording).
  modes: { src: auraDriveModesVideo, poster: auraDriveModesPoster, type: 'video', ratio: '16/9' },
  // Full walkthrough: controls, no autoplay.
  exterior: { src: ad.video, poster: ad.poster, type: 'video', controls: true, ratio: '16/9' },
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
      label: 'Independent experimental concept',
      subtitle: 'Automotive UX · HMI · 3D Interaction',
      intro: 'AURA Drive explores how the digital experience inside a vehicle could evolve. Built around a 3D model of a Peugeot 2008, it lets people walk around the car, step inside, start it up and use its interfaces — in one continuous, explorable experience. It is an independent concept, not affiliated with Peugeot.',
      tags: ['Automotive UX', 'HMI', '3D Interaction', 'Motion'],
      cta: { label: 'Launch interactive demo', href: demo },
      meta: [
        { label: 'Project', value: 'AURA Drive — independent experimental concept' },
        { label: 'Category', value: 'Automotive UX / HMI / 3D Interaction' },
        { label: 'Vehicle', value: 'Peugeot 2008 (3D model)' },
        { label: 'Role', value: 'UX/UI Design, HMI Design, 3D Interaction, Frontend Development' },
        { label: 'Tools', value: 'Figma, Blender, React, Vite, Three.js, React Three Fiber, Drei, GSAP' },
        { label: 'Platform', value: 'Web — interactive experience' },
      ],
      media: { ...m.cover, label: 'AURA Drive — exterior', alt: 'The Peugeot 2008 3D model in the AURA Drive showroom, with the Open Door hotspot above it.' },
    },
    chapters: [
      {
        id: 'overview', nav: 'Overview', eyebrow: 'Overview & Context',
        title: 'A car as a digital ecosystem, not only a physical object.',
        blocks: [
          { type: 'text', body: [
            'Car interfaces are usually presented as flat screens on a slide. AURA Drive places them where they belong: inside the vehicle, connected to its exterior, its lighting and the way you get in and start it.',
            'The goal was an interactive experience where people explore the car, step inside, and discover its main interfaces — instrument cluster, center display, ambient lighting, navigation and vehicle information.',
          ] },
          { type: 'note', body: 'AURA Drive is an independent experimental concept and is not affiliated with Peugeot. The vehicle data shown in the interfaces is simulated.' },
        ],
      },
      {
        id: 'research', nav: 'Research', eyebrow: 'Research & Discovery',
        title: 'What contemporary cockpits taught the concept.',
        blocks: [
          { type: 'text', body: ['This phase was a conceptual exploration and a review of references, not formal research. These are the aspects of automotive design that shaped the project’s decisions:'] },
          { type: 'cards', items: [
            { title: 'Digital cockpit', body: 'Driving information and secondary tasks are spread across several screens that have to feel like one system.' },
            { title: 'Instrument cluster', body: 'The display in front of the driver keeps the essentials — speed and vehicle state — readable at a glance.' },
            { title: 'Center display', body: 'Navigation, media, phone, climate and vehicle settings share one screen with its own hierarchy.' },
            { title: 'Ambient lighting', body: 'Light inside the cabin can reflect the state of the car, not only decorate it.' },
            { title: 'Physical and digital controls', body: 'Interfaces coexist with the steering wheel, buttons and the space around the driver.' },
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
            { title: 'Strategic decisions', list: ['Start outside the car, so the interior and its screens have physical context', 'Make the door the threshold between exploring and entering', 'Start the car before the screens come alive, like a real cockpit', 'Let each drive mode change the interface and the cabin light together', 'Keep every feature reachable from one center display'] },
          ] },
        ],
      },
      {
        id: 'experience', nav: 'Journey', eyebrow: 'Information Architecture & UX',
        title: 'From the showroom floor to the driver’s seat.',
        blocks: [
          { type: 'flow', wide: true, items: [
            { title: 'Exterior', list: ['Orbit the car'] },
            { title: 'Open Door', list: ['Hotspot'] },
            { title: 'Enter Vehicle', list: ['Appears with the door open'] },
            { title: 'Start-up', list: ['Cockpit systems boot'] },
            { title: 'HMI', list: ['Center display and cluster'] },
            { title: 'Exit Vehicle', list: ['Back to the exterior'] },
          ], caption: 'The main journey, as it works in the demo.' },
          { type: 'subhead', index: '01', title: 'Exterior: understand the object first', body: 'The Peugeot 2008 model can be orbited freely. A hotspot opens and closes the driver’s door — opening it also plays a headlight welcome sequence — and only when the door is open does a second hotspot, “Enter Vehicle”, appear. The interior is earned through the same gesture as in a real car.' },
          { type: 'gallery', items: [
            { item: { ...m.model, label: 'Exterior — 3D model', alt: 'Exterior view of the 3D model with the Open Door hotspot.' }, caption: 'The model can be orbited freely; the hotspot opens the driver’s door.' },
            { item: { ...m.door, label: 'Door interaction', alt: 'Driver’s door open, headlights on, with Close Door and Enter Vehicle hotspots.' }, caption: 'Door open: the headlight welcome plays and “Enter Vehicle” appears.' },
          ] },
          { type: 'subhead', index: '02', title: 'Interior: the cockpit wakes up', body: 'Inside, the car starts off. Starting it runs a short sequence — cockpit systems, initialization, battery, ready, welcome — before the home screen appears. “Enter UI View” brings the screens closer, and “Exit Vehicle” returns to the exterior.' },
          { type: 'media', item: { ...m.interior, label: 'Interior cockpit', alt: 'Cockpit after start-up: instrument cluster, head-up speed and the center display home grid on the model’s screens.' }, caption: 'After start-up: the cluster, the head-up speed and the center display come alive on the model’s own screens.' },
          { type: 'subhead', index: '03', title: 'Interfaces that live on the model', body: 'The HMI is not an overlay floating in front of the scene. Each interface is anchored to a named screen of the 3D model, so the center display and the cluster move and read as part of the cabin.' },
        ],
      },
      {
        id: 'hmi', nav: 'HMI', eyebrow: 'HMI navigation',
        title: 'One center display, every feature one tap away.',
        blocks: [
          { type: 'text', body: ['The center display has a persistent bar — Home, Navigation, Media, Climate and More — and a home grid with the six main features. Every feature screen has a back action to home. The assistant can also move between screens on its own.'] },
          { type: 'flow', wide: true, items: [
            { title: 'Navigation bar', list: ['Home', 'Navigation', 'Media', 'Climate', 'More'] },
            { title: 'Home grid', list: ['Navigation', 'Media', 'Phone', 'Drive Modes', 'Vehicle Health', 'AURA Assistant'] },
            { title: 'Feature screen', list: ['Back to home'] },
          ], caption: 'Center display structure.' },
          { type: 'gallery', items: [
            { item: { ...m.centerHome, label: 'Center display — Media', alt: 'Center display showing the Media screen with sample content and the navigation bar.' }, caption: 'Center display, Media screen (sample content) with the persistent navigation bar.' },
            { item: { ...m.centerFeature, label: 'Instrument cluster', alt: 'Instrument cluster close-up: drive mode, battery, speed, range, time and temperature.' }, caption: 'Instrument cluster: drive mode, battery, speed and range (simulated values).' },
          ] },
          { type: 'media', item: { ...m.cluster, label: 'Instrument cluster and HUD' } },
          { type: 'legend', items: [
            { status: 'Interactive', body: 'Works in the demo and changes the experience when used.' },
            { status: 'Sample data', body: 'A working interface that shows simulated content or scripted responses.' },
          ] },
          { type: 'definitions', items: [
            { term: 'Instrument Cluster', status: 'Interactive', body: 'Speed and vehicle state in front of the driver, with a head-up speed display.' },
            { term: 'Center Display', status: 'Interactive', body: 'Navigation bar, home grid and back navigation between every screen.' },
            { term: 'Drive Modes', status: 'Interactive', body: 'Comfort, Sport and Eco, each changing the interface accent and the cabin lighting.' },
            { term: 'Ambient Lighting', status: 'Interactive', body: 'Follows the active drive mode, or a color chosen by the driver.' },
            { term: 'Climate Control', status: 'Interactive', body: 'Cabin climate screen that reflects the active drive mode.' },
            { term: 'Navigation', status: 'Sample data', body: 'Trip card with destination, ETA and next maneuver, using a simulated route.' },
            { term: 'Vehicle Health', status: 'Sample data', body: 'System status overview with simulated vehicle data.' },
            { term: 'Media & Phone', status: 'Sample data', body: 'Media and phone screens with sample content.' },
            { term: 'AURA Assistant', status: 'Sample data', body: 'Preset commands with scripted responses. Some commands open Navigation, Vehicle Health or Climate, or switch to Sport mode. It is not a voice or AI assistant.' },
          ] },
        ],
      },
      {
        id: 'visual-design', nav: 'Modes & light', eyebrow: 'Visual Design — Drive modes & ambient light',
        title: 'A dark cockpit where color carries meaning.',
        blocks: [
          { type: 'text', body: [
            'The cockpit uses a dark interface so the screens sit naturally in the cabin and keep contrast high. Information is layered by priority: driving essentials in the cluster, features and settings on the center display.',
            'Each drive mode has its own color, and that color travels: it becomes the accent of the interface, the light of the cabin and the tone of the climate screen. A change of mode is visible across the whole interior, not only on one button.',
          ] },
          { type: 'swatches', caption: 'Drive mode colors, taken from the demo code.', items: modeSwatches },
          { type: 'flow', wide: true, items: [
            { title: 'Choose a mode', list: ['Comfort, Sport or Eco'] },
            { title: 'Interface accent', list: ['Changes on every screen'] },
            { title: 'Cabin light', list: ['Takes the mode color'] },
            { title: 'Custom color', list: ['The driver can override the light'] },
          ], caption: 'How a drive mode propagates through the cockpit.' },
          { type: 'media', item: { ...m.modes, label: 'Drive modes' }, caption: 'Comfort, Sport and Eco: the interface accent and the ambient lighting change together.' },
          { type: 'media', item: { ...m.ambient, label: 'Sport mode', alt: 'Drive Modes screen with Sport selected; the cluster and the cabin light turn red.' }, caption: 'Sport selected: the cluster accent and the cabin light take the mode’s red.' },
          { type: 'specs', items: [
            { label: 'Hierarchy', value: 'Cluster for driving essentials, center display for features, HUD for speed' },
            { label: 'Components', value: 'Feature tiles, mode selector, status cards, indicators and navigation bar' },
            { label: 'States', value: 'Start-up stages, active screen, active drive mode and feedback after each action' },
          ] },
          { type: 'note', body: 'There is no documented design system for AURA Drive. These are the visual principles and components actually used in the demo.' },
        ],
      },
      {
        id: 'final-experience', nav: 'Final experience', eyebrow: 'Final Experience — Interactive 3D',
        title: 'Model, motion and interface working together.',
        blocks: [
          { type: 'media', item: { ...m.exterior, label: 'AURA Drive walkthrough video' }, caption: 'Walkthrough, about 45 seconds: the exterior and the door, entering the car, start-up, the center display and the three drive modes. Edited from recordings of the demo; no sound.' },
          { type: 'cta', body: 'The best way to understand AURA Drive is to explore it.', label: 'Experience AURA Drive', href: demo },
        ],
      },
      {
        id: 'technology', nav: 'Technology', eyebrow: 'Design & Technology',
        title: 'How the experience was built.',
        blocks: [
          { type: 'definitions', items: [
            { term: 'React + Vite', body: 'Application structure, state for views, screens, modes and start-up stages.' },
            { term: 'Three.js + React Three Fiber', body: 'Rendering and visualization of the vehicle in 3D.' },
            { term: 'Drei', body: 'Orbit controls, environment lighting, model loading, and HTML interfaces anchored to the model’s screens.' },
            { term: 'GSAP', body: 'Animations and transitions: the door, the camera moves and the headlight welcome sequence.' },
            { term: 'Blender', body: 'Preparation of the 3D model.' },
            { term: 'CSS', body: 'Styling of the HMI screens, drive mode themes and overlays.' },
          ] },
          { type: 'text', body: ['One of the main implementation challenges was placing the HMI on the cockpit screens of the model — finding each screen in the 3D file and positioning the interface on it — so it reads as part of the car rather than as a layer floating in front of it.'] },
        ],
      },
      {
        id: 'reflection', nav: 'Reflection', eyebrow: 'Reflection',
        title: 'What AURA Drive let me explore.',
        blocks: [
          { type: 'lessons', items: [
            { title: 'Interfaces need a physical context', body: 'Seeing the screens inside the cabin changed how I judged hierarchy and legibility, compared with designing them as flat mockups.' },
            { title: 'Motion explains state', body: 'The door, the start-up sequence and the mode changes tell people where they are and what just happened.' },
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
      label: 'Concepto experimental independiente',
      subtitle: 'UX automotriz · HMI · Interacción 3D',
      intro: 'AURA Drive explora cómo podría evolucionar la experiencia digital dentro de un vehículo. Construido alrededor de un modelo 3D de un Peugeot 2008, permite recorrer el auto, entrar, encenderlo y usar sus interfaces en una sola experiencia continua y explorable. Es un concepto independiente, sin afiliación con Peugeot.',
      tags: ['UX automotriz', 'HMI', 'Interacción 3D', 'Motion'],
      cta: { label: 'Abrir el demo interactivo', href: demo },
      meta: [
        { label: 'Proyecto', value: 'AURA Drive — concepto experimental independiente' },
        { label: 'Categoría', value: 'UX automotriz / HMI / Interacción 3D' },
        { label: 'Vehículo', value: 'Peugeot 2008 (modelo 3D)' },
        { label: 'Rol', value: 'Diseño UX/UI, diseño HMI, interacción 3D, desarrollo frontend' },
        { label: 'Herramientas', value: 'Figma, Blender, React, Vite, Three.js, React Three Fiber, Drei, GSAP' },
        { label: 'Plataforma', value: 'Web — experiencia interactiva' },
      ],
      media: { ...m.cover, label: 'AURA Drive — exterior', alt: 'El modelo 3D del Peugeot 2008 en el showroom de AURA Drive, con el hotspot Open Door encima.' },
    },
    chapters: [
      {
        id: 'overview', nav: 'Contexto', eyebrow: 'Contexto',
        title: 'Un auto como ecosistema digital, no solo como objeto físico.',
        blocks: [
          { type: 'text', body: [
            'Las interfaces de los autos suelen presentarse como pantallas planas en una diapositiva. AURA Drive las coloca donde pertenecen: dentro del vehículo, conectadas con su exterior, su iluminación y la forma en que entras y lo enciendes.',
            'El objetivo fue una experiencia interactiva para explorar el auto, entrar en él y descubrir sus interfaces principales: instrument cluster, pantalla central, iluminación ambiental, navegación e información del vehículo.',
          ] },
          { type: 'note', body: 'AURA Drive es un concepto experimental independiente y no está afiliado a Peugeot. Los datos del vehículo que muestran las interfaces son simulados.' },
        ],
      },
      {
        id: 'research', nav: 'Investigación', eyebrow: 'Investigación y descubrimiento',
        title: 'Lo que las cabinas actuales enseñaron al concepto.',
        blocks: [
          { type: 'text', body: ['Esta fase fue una exploración conceptual y un análisis de referencias, no una investigación formal. Estos son los aspectos del diseño automotriz que influyeron en las decisiones del proyecto:'] },
          { type: 'cards', items: [
            { title: 'Digital cockpit', body: 'La información de manejo y las tareas secundarias se reparten en varias pantallas que deben sentirse como un solo sistema.' },
            { title: 'Instrument cluster', body: 'La pantalla frente al conductor mantiene lo esencial —velocidad y estado del vehículo— legible de un vistazo.' },
            { title: 'Pantalla central', body: 'Navegación, medios, teléfono, clima y ajustes del vehículo comparten una pantalla con su propia jerarquía.' },
            { title: 'Iluminación ambiental', body: 'La luz de la cabina puede reflejar el estado del auto, no solo decorarlo.' },
            { title: 'Controles físicos y digitales', body: 'Las interfaces conviven con el volante, los botones y el espacio alrededor del conductor.' },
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
            { title: 'Decisiones estratégicas', list: ['Empezar fuera del auto, para que el interior y sus pantallas tengan contexto físico', 'Hacer de la puerta el umbral entre explorar y entrar', 'Encender el auto antes de que las pantallas cobren vida, como en una cabina real', 'Que cada modo de manejo cambie la interfaz y la luz de la cabina a la vez', 'Que todas las funciones sean accesibles desde una sola pantalla central'] },
          ] },
        ],
      },
      {
        id: 'experience', nav: 'Recorrido', eyebrow: 'Arquitectura de información y UX',
        title: 'Del piso del showroom al asiento del conductor.',
        blocks: [
          { type: 'flow', wide: true, items: [
            { title: 'Exterior', list: ['Orbitar el auto'] },
            { title: 'Open Door', list: ['Hotspot'] },
            { title: 'Enter Vehicle', list: ['Aparece con la puerta abierta'] },
            { title: 'Encendido', list: ['Arrancan los sistemas'] },
            { title: 'HMI', list: ['Pantalla central y cluster'] },
            { title: 'Exit Vehicle', list: ['Regreso al exterior'] },
          ], caption: 'El recorrido principal, tal como funciona en el demo.' },
          { type: 'subhead', index: '01', title: 'Exterior: entender el objeto primero', body: 'El modelo del Peugeot 2008 se puede orbitar libremente. Un hotspot abre y cierra la puerta del conductor —al abrirla, los faros hacen una secuencia de bienvenida— y solo con la puerta abierta aparece un segundo hotspot, “Enter Vehicle”. Al interior se llega con el mismo gesto que en un auto real.' },
          { type: 'gallery', items: [
            { item: { ...m.model, label: 'Exterior — modelo 3D', alt: 'Vista exterior del modelo 3D con el hotspot Open Door.' }, caption: 'El modelo se puede orbitar libremente; el hotspot abre la puerta del conductor.' },
            { item: { ...m.door, label: 'Interacción con la puerta', alt: 'Puerta del conductor abierta, faros encendidos, con los hotspots Close Door y Enter Vehicle.' }, caption: 'Puerta abierta: se reproduce la bienvenida de los faros y aparece “Enter Vehicle”.' },
          ] },
          { type: 'subhead', index: '02', title: 'Interior: la cabina despierta', body: 'Dentro, el auto está apagado. Al encenderlo corre una secuencia breve —sistemas de cabina, inicialización, batería, listo, bienvenida— antes de mostrar la pantalla de inicio. “Enter UI View” acerca las pantallas y “Exit Vehicle” regresa al exterior.' },
          { type: 'media', item: { ...m.interior, label: 'Cabina interior', alt: 'Cabina después del encendido: instrument cluster, velocidad en el head-up y la cuadrícula de inicio de la pantalla central sobre las pantallas del modelo.' }, caption: 'Después del encendido: el cluster, la velocidad en el head-up y la pantalla central cobran vida en las pantallas del propio modelo.' },
          { type: 'subhead', index: '03', title: 'Interfaces que viven en el modelo', body: 'La HMI no es una capa flotando frente a la escena. Cada interfaz está anclada a una pantalla con nombre dentro del modelo 3D, así que la pantalla central y el cluster se mueven y se leen como parte de la cabina.' },
        ],
      },
      {
        id: 'hmi', nav: 'HMI', eyebrow: 'Navegación HMI',
        title: 'Una pantalla central, cada función a un toque.',
        blocks: [
          { type: 'text', body: ['La pantalla central tiene una barra fija —Home, Navigation, Media, Climate y More— y un menú principal con las seis funciones clave. Cada pantalla de función tiene una acción para volver al inicio. El asistente también puede moverse entre pantallas por su cuenta.'] },
          { type: 'flow', wide: true, items: [
            { title: 'Barra de navegación', list: ['Home', 'Navigation', 'Media', 'Climate', 'More'] },
            { title: 'Menú principal', list: ['Navigation', 'Media', 'Phone', 'Drive Modes', 'Vehicle Health', 'AURA Assistant'] },
            { title: 'Pantalla de función', list: ['Volver al inicio'] },
          ], caption: 'Estructura de la pantalla central.' },
          { type: 'gallery', items: [
            { item: { ...m.centerHome, label: 'Pantalla central — Media', alt: 'Pantalla central con la pantalla Media, contenido de ejemplo y la barra de navegación.' }, caption: 'Pantalla central, pantalla Media (contenido de ejemplo) con la barra de navegación persistente.' },
            { item: { ...m.centerFeature, label: 'Instrument cluster', alt: 'Acercamiento al instrument cluster: modo de manejo, batería, velocidad, autonomía, hora y temperatura.' }, caption: 'Instrument cluster: modo de manejo, batería, velocidad y autonomía (valores simulados).' },
          ] },
          { type: 'media', item: { ...m.cluster, label: 'Instrument cluster y HUD' } },
          { type: 'legend', items: [
            { status: 'Interactivo', body: 'Funciona en el demo y cambia la experiencia al usarse.' },
            { status: 'Datos de ejemplo', body: 'Una interfaz que funciona, pero muestra contenido simulado o respuestas programadas.' },
          ] },
          { type: 'definitions', items: [
            { term: 'Instrument Cluster', status: 'Interactivo', body: 'Velocidad y estado del vehículo frente al conductor, con velocidad en el HUD.' },
            { term: 'Pantalla central', status: 'Interactivo', body: 'Barra de navegación, menú principal y regreso entre todas las pantallas.' },
            { term: 'Modos de manejo', status: 'Interactivo', body: 'Comfort, Sport y Eco; cada uno cambia el acento de la interfaz y la luz de la cabina.' },
            { term: 'Iluminación ambiental', status: 'Interactivo', body: 'Sigue el modo de manejo activo o un color elegido por el conductor.' },
            { term: 'Climate Control', status: 'Interactivo', body: 'Pantalla de clima que refleja el modo de manejo activo.' },
            { term: 'Navegación', status: 'Datos de ejemplo', body: 'Tarjeta de viaje con destino, ETA y siguiente maniobra, sobre una ruta simulada.' },
            { term: 'Vehicle Health', status: 'Datos de ejemplo', body: 'Resumen del estado de los sistemas con datos simulados.' },
            { term: 'Medios y teléfono', status: 'Datos de ejemplo', body: 'Pantallas de medios y teléfono con contenido de ejemplo.' },
            { term: 'AURA Assistant', status: 'Datos de ejemplo', body: 'Comandos predefinidos con respuestas programadas. Algunos abren Navigation, Vehicle Health o Climate, o cambian a modo Sport. No es un asistente de voz ni de IA.' },
          ] },
        ],
      },
      {
        id: 'visual-design', nav: 'Modos y luz', eyebrow: 'Diseño visual — Modos de manejo e iluminación',
        title: 'Una cabina oscura donde el color tiene significado.',
        blocks: [
          { type: 'text', body: [
            'La cabina usa una interfaz oscura para que las pantallas se integren al interior y mantengan alto contraste. La información se ordena por prioridad: lo esencial de manejo en el cluster, funciones y ajustes en la pantalla central.',
            'Cada modo de manejo tiene su propio color, y ese color viaja: se vuelve el acento de la interfaz, la luz de la cabina y el tono de la pantalla de clima. Un cambio de modo se ve en todo el interior, no solo en un botón.',
          ] },
          { type: 'swatches', caption: 'Colores de los modos de manejo, tomados del código del demo.', items: modeSwatches },
          { type: 'flow', wide: true, items: [
            { title: 'Elegir un modo', list: ['Comfort, Sport o Eco'] },
            { title: 'Acento de interfaz', list: ['Cambia en todas las pantallas'] },
            { title: 'Luz de cabina', list: ['Toma el color del modo'] },
            { title: 'Color personalizado', list: ['El conductor puede cambiar la luz'] },
          ], caption: 'Cómo se propaga un modo de manejo por la cabina.' },
          { type: 'media', item: { ...m.modes, label: 'Modos de manejo' }, caption: 'Comfort, Sport y Eco: el acento de la interfaz y la iluminación ambiental cambian juntos.' },
          { type: 'media', item: { ...m.ambient, label: 'Modo Sport', alt: 'Pantalla Drive Modes con Sport seleccionado; el cluster y la luz de la cabina se vuelven rojos.' }, caption: 'Sport seleccionado: el acento del cluster y la luz de la cabina toman el rojo del modo.' },
          { type: 'specs', items: [
            { label: 'Jerarquía', value: 'Cluster para lo esencial de manejo, pantalla central para funciones, HUD para la velocidad' },
            { label: 'Componentes', value: 'Mosaicos de funciones, selector de modo, tarjetas de estado, indicadores y barra de navegación' },
            { label: 'Estados', value: 'Etapas de encendido, pantalla activa, modo de manejo activo y respuesta después de cada acción' },
          ] },
          { type: 'note', body: 'AURA Drive no tiene un sistema de diseño documentado. Estos son los principios visuales y componentes que realmente usa el demo.' },
        ],
      },
      {
        id: 'final-experience', nav: 'Resultado', eyebrow: 'Experiencia final — 3D interactivo',
        title: 'Modelo, movimiento e interfaz trabajando juntos.',
        blocks: [
          { type: 'media', item: { ...m.exterior, label: 'Video del recorrido de AURA Drive' }, caption: 'Recorrido de unos 45 segundos: el exterior y la puerta, la entrada al auto, el encendido, la pantalla central y los tres modos de manejo. Editado a partir de grabaciones del demo; sin sonido.' },
          { type: 'cta', body: 'La mejor forma de entender AURA Drive es explorarlo.', label: 'Explorar AURA Drive', href: demo },
        ],
      },
      {
        id: 'technology', nav: 'Tecnología', eyebrow: 'Diseño y tecnología',
        title: 'Cómo se construyó la experiencia.',
        blocks: [
          { type: 'definitions', items: [
            { term: 'React + Vite', body: 'Estructura de la aplicación y estado de vistas, pantallas, modos y etapas de encendido.' },
            { term: 'Three.js + React Three Fiber', body: 'Renderizado y visualización del vehículo en 3D.' },
            { term: 'Drei', body: 'Órbita de cámara, iluminación de entorno, carga del modelo e interfaces HTML ancladas a las pantallas del modelo.' },
            { term: 'GSAP', body: 'Animaciones y transiciones: la puerta, los movimientos de cámara y la secuencia de bienvenida de los faros.' },
            { term: 'Blender', body: 'Preparación del modelo 3D.' },
            { term: 'CSS', body: 'Estilos de las pantallas HMI, los temas de cada modo y las capas de interfaz.' },
          ] },
          { type: 'text', body: ['Uno de los principales retos de implementación fue colocar la HMI sobre las pantallas de la cabina del modelo —encontrar cada pantalla dentro del archivo 3D y posicionar la interfaz sobre ella— para que se leyera como parte del auto y no como una capa flotando frente a él.'] },
        ],
      },
      {
        id: 'reflection', nav: 'Reflexión', eyebrow: 'Reflexión',
        title: 'Lo que AURA Drive me permitió explorar.',
        blocks: [
          { type: 'lessons', items: [
            { title: 'Las interfaces necesitan contexto físico', body: 'Ver las pantallas dentro de la cabina cambió cómo evaluaba la jerarquía y la legibilidad, comparado con diseñarlas como mockups planos.' },
            { title: 'El movimiento explica el estado', body: 'La puerta, la secuencia de encendido y los cambios de modo le dicen a la persona dónde está y qué acaba de pasar.' },
            { title: 'Diseño e implementación se influyen', body: 'Construir la experiencia yo mismo me mostró cómo el 3D, el diseño de interfaces y el código se condicionan entre sí.' },
            { title: 'Espacio para crecer', body: 'La navegación, Vehicle Health y el asistente funcionan con datos de ejemplo. Desarrollarlos más y refinar el cluster y el HUD son los siguientes pasos del concepto.' },
          ] },
          { type: 'cta', label: 'Abrir el demo interactivo', href: demo },
        ],
      },
    ],
  },
}
