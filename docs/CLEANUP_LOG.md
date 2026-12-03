# Portfolio V2 — Cleanup log

Branch: `portfolio-v2` (created from `main` at `e5cb482`). `main` is untouched;
every file listed here can be restored with `git checkout main -- <path>`.

## Stage 1 — Removed files

Each file was checked before removal: no import, dynamic import, CSS `@import`,
HTML reference or class name usage anywhere in `src/`, `index.html` or config files.

| File | What it was | Why it was safe to remove |
| --- | --- | --- |
| `src/App.css` | Vite starter template styles (`.counter`, `.hero`, `.ticks`) | Never imported. |
| `src/components/BubbleWipe.jsx` | Bubble transition between Projects and Explorations | Never imported; the Explorations view no longer exists. |
| `src/components/HomeAurora.jsx` | Earlier aurora band background | Never imported; replaced by the gradient in `Hero.css`. |
| `src/components/HomeAurora.css` | Styles for `HomeAurora` (3 infinite animated, blurred bands) | Only imported by `HomeAurora.jsx`. |
| `src/hooks/useAuroraPointer.js` | Pointer-follow effect for the old aurora | Never imported. |
| `src/hooks/projectFilter.js` | Timing helper for the Projects/Explorations bubble transition | Never imported. |
| `src/data/freestyle.js` | Empty `freestylePieces` list | Never imported. |

Also removed: the orphaned `.bubble-wipe` rules and `@keyframes bubble-pass`
from `src/components/ProjectIndex.css` (only used by `BubbleWipe.jsx`).

**Kept on purpose:** the six `*.patch` files in the repository root, pending review.

## Stage 1 — Content changes

- Selected Work now lists exactly four projects: Financial Intelligence,
  Kokoro Bake Studio, Shine Cleaning and AURA Drive (`src/data/projects.js`).
- Financial Intelligence and Kokoro are marked `upcoming` (non-linked card,
  "In progress") until their demos, media and copy are provided.
- GU-QI and A+ Hardwood were removed from the home. Their case studies remain
  reachable at `/{en|es}/work/gu-qi` and `/{en|es}/work/a-plus-hardwood`.
- New category labels: `types.productDesign`, `types.brandEcommerce` (EN/ES).

## Verification

- Before and after the changes, the app was bundled with esbuild from `src/main.jsx`
  (all local imports, JSX and CSS resolved; npm packages treated as external).
- `npm ci`, `npm run lint` and `npm run build` could not run in the sandbox used for
  this stage (no package registry access). Run them locally before merging.

## Known pending items

- `src/data/caseStudies.js` → Kokoro copy describes cake customization, which is out
  of scope. It must be rewritten before the Kokoro card links to its case study.
  The page is still reachable by URL until then.
- `CASE_STUDIES.md` describes an older structure (`src/media/`, GU-QI first). It will
  be rewritten with the block-based case study template (Stage 4).
- Large media: 6 MP4 files (13–25 MB) and 16 PNG files (1–9 MB). Optimization is Stage 5.

## Portfolio V2 shell — files no longer used (kept, pending your approval)

The new layout (header + dock + Home/Works/About/Contact pages) replaced the previous
one-page home. These files are no longer imported anywhere but were **not deleted**:

- Components: `AboutPreview.jsx`, `Contact.jsx` + `Contact.css`, `ContactIcon.jsx`, `Footer.jsx`,
  `Header.jsx` + `Header.css`, `Hero.jsx` + `Hero.css`, `HomeSections.css`,
  `OrbitalIllustration.jsx`, `ProfileLink.jsx`, `ProjectGrid.jsx`, `ProjectIndex.jsx` +
  `ProjectIndex.css`, `ProjectMedia.jsx`, `SectionLink.jsx`
- Hooks: `scrollPosition.js`, `useOrbitReveal.js`, `useProjectReveal.js`, `useReducedMotion.js`,
  `useSectionNavigation.js`, `useTheme.js`

Other changes:
- The theme toggle is hidden and the site is light-only (`src/main.jsx`). Dark tokens remain
  in `src/styles/variables.css` for a future dark editorial theme.
- The previous Kokoro Bake Studio images are no longer used anywhere: they show the
  discontinued cake customization flow.
