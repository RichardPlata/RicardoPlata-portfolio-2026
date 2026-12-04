// About page content (EN/ES): a personal introduction, not a résumé.
// Job history, education, certifications and tool lists live in the résumé PDFs
// (src/assets/files), which stay available as a secondary download.
// Edit the copy here; the layout is in src/pages/About.jsx.

export const about = {
  en: {
    label: 'About / Profile',
    title: 'A little about how I see design.',
    intro: 'I’m Ricardo, a multidisciplinary designer based in Mexico.',
    portraitAlt: 'Portrait of Ricardo G. Plata',
    story: {
      label: 'How I got here',
      body: [
        'My journey began in Game Design and Art, where I became interested in how people interact with digital environments, interfaces and visual systems. That interest gradually led me toward UX/UI and Product Design.',
        'Today, I focus on designing digital products and experiences that balance clarity, functionality and visual expression. I enjoy exploring the relationship between research, interaction, systems and visual design, while also experimenting with 3D, motion and emerging technologies.',
        'I’m particularly interested in thoughtful digital experiences: understanding how things work, identifying opportunities to improve them, and turning complex ideas into clear, useful interfaces.',
      ],
    },
    explore: {
      label: 'What I enjoy exploring',
      items: [
        { title: 'Product and UX/UI design', body: 'Organizing information, flows and interfaces so a product is easy to understand and use.' },
        { title: 'Interaction and digital experiences', body: 'How an experience responds, guides and gives feedback, on the web and beyond the screen.' },
        { title: '3D, motion and visual experimentation', body: 'Outside of product design, I keep exploring 3D art, interactive experiences and visual experiments.' },
      ],
    },
    closing: 'I keep learning, testing ideas and looking for ways to make digital experiences clearer and more meaningful.',
    resume: 'Download resume',
    contact: 'Get in touch',
  },
  es: {
    label: 'Sobre mí / Perfil',
    title: 'Un poco sobre cómo veo el diseño.',
    intro: 'Soy Ricardo, diseñador multidisciplinario con base en México.',
    portraitAlt: 'Retrato de Ricardo G. Plata',
    story: {
      label: 'Cómo llegué aquí',
      body: [
        'Mi camino comenzó en Game Design y Arte, donde desarrollé un interés por la manera en que las personas interactúan con entornos digitales, interfaces y sistemas visuales. Con el tiempo, ese interés me llevó hacia UX/UI y Product Design.',
        'Actualmente me enfoco en diseñar productos y experiencias digitales que equilibren claridad, funcionalidad y expresión visual. Disfruto explorar la relación entre investigación, interacción, sistemas y diseño visual, mientras sigo experimentando con 3D, motion y nuevas tecnologías.',
        'Me interesan especialmente las experiencias digitales bien pensadas: entender cómo funcionan las cosas, identificar oportunidades de mejora y transformar ideas complejas en interfaces claras y útiles.',
      ],
    },
    explore: {
      label: 'Lo que disfruto explorar',
      items: [
        { title: 'Diseño de producto y UX/UI', body: 'Organizar información, flujos e interfaces para que un producto sea fácil de entender y de usar.' },
        { title: 'Interacción y experiencias digitales', body: 'Cómo responde una experiencia, cómo guía y cómo da retroalimentación, en la web y más allá de la pantalla.' },
        { title: '3D, motion y experimentación visual', body: 'Fuera del diseño de productos, sigo explorando el arte 3D, las experiencias interactivas y la experimentación visual.' },
      ],
    },
    closing: 'Sigo aprendiendo, probando ideas y buscando formas de que las experiencias digitales sean más claras y significativas.',
    resume: 'Descargar CV',
    contact: 'Escríbeme',
  },
}
