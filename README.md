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
- `/en` and `/es` show the redesigned Home.
- `/{en|es}/work/{slug}` shows a case study. Available slugs: `aura-drive`, `shine-cleaning`, `kokoro`, `gu-qi`, `a-plus-hardwood`.
- Previous `/projects/{slug}` URLs redirect to the corresponding English case study.

**Selected Work (home)** lists exactly four projects, defined in `src/data/projects.js`:
Financial Intelligence, Kokoro Bake Studio, Shine Cleaning and AURA Drive.
Cards with `upcoming: true` are shown as "In progress" without a link until their content is ready.
GU-QI and A+ Hardwood are not on the home, but their case studies stay reachable by URL.

- Case study content (EN/ES): `src/data/caseStudies.js`, rendered by `src/pages/CaseStudy.jsx`.
- Interface translations: `src/locales/{en,es}`.
- Components and their styles: `src/components`. Global tokens and base styles: `src/styles`.
- Media: `src/assets` (images, videos, resume PDFs), resolved in `src/data/mediaAssets.js`.

## Portfolio V2

The redesign happens on the `portfolio-v2` branch. See `docs/CLEANUP_LOG.md` for removed files and pending items.

## Editing and publishing

Work on a separate branch and review on localhost. Vercel uses `vercel.json` to serve the app for direct entry to nested routes. Do not merge into the production branch until the Home and cases have been reviewed. Keep image/video files referenced by case pages until their replacements are ready.
