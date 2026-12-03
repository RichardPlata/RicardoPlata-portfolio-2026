# Shine Cleaning — Asset manifest (Portfolio V2)

- **Production URL:** https://shinecleaningnc.com/
- **Capture date:** 2026-12-03
- **Source code:** https://github.com/RichardPlata/shine-cleaning, branch `development` (commit `649f0c0`).
  Read only: nothing was changed, committed or deployed.
- **Folder:** `src/assets/portfolio-v2/shine-cleaning/`

## How the assets were produced

The agent environment cannot open shinecleaningnc.com from its recording tools (its network blocks the
domain). The cloud browser can view the live site but cannot record video, and it limits screenshots
to about 1,500 px wide. So the site was served locally from the repository and captured with Playwright.

First, the local copy was compared with the live site. The `development` branch has the live site's
content, before-and-after section and review system. Only two differences showed:

1. **Hero headline CSS.** The live stylesheet lets the headline wrap and uses `text-wrap: balance` with
   smaller minimum font sizes. The live rules were applied to the local copy.
2. **Before-and-after frames.** In `development`, each frame has an inline `aspect-ratio` (3 / 4 and
   4 / 3). On the live site, both frames use the stylesheet's 1.43 ratio. The inline ratios were removed.

These changes were made only in the browser session; no files were edited. Afterwards, sections were
compared side by side with the live site in the cloud browser: hero, before-and-after and reviews.

The review API is not available locally (Cloudflare Worker and D1). It was answered with the two approved
reviews published on the live site on the capture date, copied word for word, including the original
spelling: “A+ Harwood flooring” (5★, “Good Service and quality of work”) and “Fran” (5★, “Excelent
service.”). No review or estimate was submitted; review POST requests were blocked. The admin panel was
not opened.

## Screenshots

| File | Resolution | Format | What it demonstrates |
| --- | --- | --- | --- |
| `01-homepage-hero.png` | 1920×1080 | PNG | Header with logo and navigation, the “A cleaner home. More time for you.” headline (DM Sans + Playfair Display), the calls to action and the hero video. |
| `02-services.png` | 1920×1080 | PNG | Service selector: image paired with the four services, Standard cleaning active with “Request this service”, extra-services marquee. |
| `03-estimate-experience.png` | 1920×1080 | PNG | Estimate form after “Request this service” on Deep cleaning: the service is preselected and the notice “Deep cleaning selected.” is shown. Form empty; nothing was sent. |
| `04-before-after.png` | 1920×1080 | PNG | Before-and-after comparisons (pendant lamp, living room) with the slider at its default 50 %. |
| `05-public-reviews.png` | 1920×1080 | PNG | Public approved reviews and the “Leave a review” form (empty; reviews are checked before they appear). |
| `06-mobile-experience.png` | 1170×2532 | PNG | Mobile view: 390×844 viewport at 3× (iPhone size), with the isotype header, Menu button and stacked hero. |

## Video

| File | Resolution | Format | Duration | Size |
| --- | --- | --- | --- | --- |
| `shine-cleaning-walkthrough.mp4` | 1920×1080 | MP4 · H.264 · 30 fps · no audio · faststart | 44.3 s | 6.1 MB |

A continuous recording of one browser session (Chrome DevTools screencast at 1920×1080). The cursor is
an overlay drawn for the recording, because a headless browser has no visible pointer.

1. Hero with the video playing; hover on “Get a free estimate”.
2. Scroll to Services; select Deep, Move-out and Vacation rental cleaning (the image changes).
3. Before & After: drag the lamp slider to the left, to the right and back to the center.
4. Customer reviews.
5. How it works and Service area.
6. Estimate form: “Continue by text message” with empty fields shows the form's own validation.
   No data was typed, and no text message was prepared or sent.

## Brand files (provided by Ricardo)

`brand/` holds the logo files Ricardo designed for the client, as he sent them on 2026-12-03:
horizontal, vertical, isotype, versions for dark backgrounds, one-ink version, and the brand sheet (PDF
and PNG). They are not screenshots, and they are not yet connected to the case study.

Note: the colors in the brand sheet (#1E88E5, #04294F, #A9E0F8, #8ECDF5, #EDEFF2, #080809) are the logo
palette. The website's interface uses its own palette (#2560B4, #567DA9, #17324D, #FFA600, #F8F6F0,
#EDF5FD).

## Verification

All six PNGs and the MP4 exist and open correctly (dimensions checked with Pillow and ffprobe). Each
screenshot and a contact sheet of the video were reviewed visually.
