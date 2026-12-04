# Case study template (Portfolio V2)

Every featured project uses the same narrative order. Skip a chapter when it doesn't apply, but keep the order.

1. Project Cover (always)
2. Overview & Context
3. Research & Discovery
4. Problem & Strategy
5. Information Architecture & UX
6. Visual Design & Design System
7. Final Experience
8. Reflection

## Files

- `src/content/cases/<slug>.js` — one file per project: metadata and the EN/ES copy, written as chapters made of blocks.
- `src/content/cases/index.js` — registers the case. A registered slug replaces the legacy page at `/{lang}/work/<slug>`.
- `src/components/case/CaseStudyTemplate.jsx` — cover, chapter index, chapters, "Up next".
- `src/components/case/CaseBlocks.jsx` — the block types.
- `src/components/case/CaseStudyTemplate.css` — template styles (light editorial, global tokens).

## Block types

| Type | Use |
| --- | --- |
| `text` | Short paragraphs |
| `note` | Small honesty or scope note |
| `callout` | Labeled statement (`tone: 'question'` for How Might We) |
| `principle` | Large italic design principle |
| `columns` | Two lists side by side (`ordered: true` for numbered) |
| `comparison` | Competitor or option cards with grouped lists |
| `definitions` | Numbered term + description (areas, screens) |
| `tags` | Labeled pill list |
| `swatches` | Color tokens (only real values from the product) |
| `specs` | Label / value rows |
| `media` | One wide image or video |
| `gallery` | Two media side by side |
| `split` | Text + list beside one media |
| `lessons` | Reflection learnings in a grid |
| `demo` | Embedded demo; the "open in new tab" action appears once `demo.url` is set |
| `subhead` | Numbered sub-section title and text |
| `cards` | Grid of short cards (body or list) |
| `flow` | Steps or architecture boxes connected by arrows |
| `legend` | Explains status badges (e.g. Interactive / Sample data) |
| `cta` | Centered external link button |
| `screens` | Row of whole mobile screens with captions (scrolls sideways on phones) |
| `pair` | Screens of different shapes (desktop + phone) at the same height |
| `logos` | Logo files on their intended backgrounds |

### Media options

- `ratio`: use the image's own ratio (e.g. `'2200/1494'`), so the screenshot is never cropped.
- `scroll: true`: tall full-page capture inside a fixed frame; the image scrolls inside it.
- `pan: true`: wide dashboard; whole on desktop, readable width with panning on phones.
- `controls: true`: video with native controls and a poster, never autoplays (walkthroughs).
- `comp: { kind: 'stack' | 'phones', ... }`: a composition of real screenshots (see `src/components/media/Composition.jsx`), used by covers and Works cards.

## Chapter status (optional)

A chapter can set `status: 'defined' | 'hypothesis' | 'in-progress'` to show a small badge next to its eyebrow. Use it only where it adds context.

## Replacing a placeholder

Any media entry without `src` renders as a gray panel that shows only its descriptive label. To replace it:

1. Keep the original in `src/assets/portfolio-v2/<project>/` and save a WebP version in its `web/` folder.
2. Import it in `src/data/portfolioMedia.js` and set `src` on the matching entry in the case's `media`
   (add `type: 'video'` for MP4). Keep `ratio` matching the export.
3. Entries marked `optional: true` stay hidden until they get a `src`.

For the demo, set `demo.url` in the case file: the page embeds it and enables the "open in a new tab" link.

**Optional slots.** A media entry with `optional: true` (or a `demo` block with `optional: true`) is hidden until its
asset or URL exists. Use it for resources that may not be produced, so the page never shows them as missing.

**Video.** Give video entries a `poster` (a WebP frame in `src/assets/posters/`). Videos are muted, lazy-loaded and
autoplay only on larger screens; on phones, with reduced motion or Save-Data they show the poster with play controls
and download nothing until played. Project cards on the Home never load a video on phones.

**Images.** Prefer WebP (or AVIF) around 2000 px wide. PNG originals placed in `src/assets/images/` are still bundled
(the folder is loaded with `import.meta.glob`), so keep only the files in use there.
