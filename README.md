# Ricardo Plata · Portfolio

React, Vite, React Router, CSS and bilingual interface (EN/ES). This repository is the one connected to the published Vercel project.

## Work locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173/`). Use `npm run lint` and `npm run build` before committing. `dist/` and `node_modules/` are generated and ignored by Git.

## Routes and content

- `/` redirects to `/en`.
- `/{en|es}` Home, with the projects at `#selected-work` · `/{en|es}/about` About · `/{en|es}/contact` Contact.
- `/{en|es}/works` redirects to the projects section of the Home.
- `/{en|es}/work/{slug}` case studies: `financial-intelligence`, `kokoro`, `shine-cleaning`, `aura-drive`
  (shared template), plus `gu-qi` and `a-plus-hardwood` (legacy pages, not listed in Works).
- Previous `/projects/{slug}` URLs redirect to the English case study.

Where things live:

- Layout (header, dock, footer): `src/components/SiteLayout.jsx` and `src/components/layout/`.
- Pages: `src/pages/` (styles in `src/styles/pages.css`).
- Projects (Home section and "Up next"): `src/data/projects.js`, rendered by `src/components/works/WorksDesk.jsx`. Case studies: `src/content/cases/` (see `docs/CASE_STUDY_TEMPLATE.md`).
- About content: `src/content/about.js`. Links, email and CV files: `src/config/siteConfig.js`.
- Interface translations: `src/locales/{en,es}`.

## Portfolio V2

The redesign happens on the `portfolio-v2` branch. See `docs/CLEANUP_LOG.md` for removed files and pending items.

## Editing and publishing

Work on a separate branch and review on localhost. Vercel uses `vercel.json` to serve the app for direct entry to nested routes. Do not merge into the production branch until the Home and cases have been reviewed. Keep image/video files referenced by case pages until their replacements are ready.
