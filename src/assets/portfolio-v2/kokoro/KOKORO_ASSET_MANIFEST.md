# Kokoro Cakes & Desserts — Asset Manifest

These assets are for the Kokoro case study in Ricardo.G.Plata Portfolio V2. Kokoro is a product design concept: a fictional single bakery that mixes Mexican and Japanese pastry, with a permanent catalog and seasonal collections. The demo is a front-end prototype with mock data and no backend.

- **Source:** `RichardPlata/kokoro-app` (React 19 + Vite), the same build that is deployed to Vercel. I captured from a local production build and did not change the app.
- **Captured:** Dec 3, 2026, in headless Chrome. Fonts are Fraunces and DM Sans, as in production.
- **Demo date:** the prototype is fixed to Tue, Mar 10, 2026, with delivery planned for Sat, Mar 14 to ZIP 48209.

## Files

| # | File | Resolution | What it shows | Status |
|---|---|---|---|---|
| 1 | `01-home-discover.png` | 1170 × 2532 | Home: delivery plan chip (ZIP + date), headline, Spring collection hero, Shop by category | Interactive |
| 2 | `02-catalog.png` | 1170 × 2532 | Menu: search, category chips, active date filter, "11 desserts available Sat, Mar 14", product grid with availability badges and allergen tags | Interactive |
| 3 | `03-categories.png` | 1170 × 2532 | Menu filtered to **Cakes** (category chips sort by format) | Interactive |
| 4 | `04-product-details.png` | 1170 × 2532 | Matcha Tres Leches: rating summary, description, delivery and lead-time message (48 h, order-by cutoff), size options, sticky Add to cart | Interactive |
| 5 | `05-seasonal-collection.png` | 1170 × 2532 | Spring collection "Sakura × Fresas con Crema": hero, "until Apr 19", story, collection products | Interactive |
| 6 | `06-search-filters.png` | 1170 × 2532 | Filters sheet: "Only available on my date", Free from (Sesame selected), Dietary (Vegetarian selected), Flavor lean, Category, live result count | Interactive |
| 7 | `07-wishlist.png` | 1170 × 2532 | Wishlist (Account → Wishlist) with 4 saved desserts | Interactive |
| 8 | `08-shopping-cart.png` | 1170 × 2532 | Cart with revalidation: Sakura Concha sold out for Sat, Mar 14, next available Mon, Mar 16, with Remove / Change delivery date | Interactive |
| 9 | `09-checkout.png` | 1170 × 2532 | Checkout step 2 of 3 (Payment): Apple Pay, Google Pay, card, pay on delivery; order totals with tax | Interactive (simulated payment) |
| 10 | `10-order-tracking.png` | 1170 × 2532 | Order #KK-1042 tracking: delivery window, 5-step status timeline at "Preparing" | Interactive (status advanced with a demo control) |
| — | `kokoro-walkthrough.mp4` | 1920 × 1080, 30 fps, H.264, 49 s, 1.3 MB, no audio | See the walkthrough below | Real interactions only |

The screenshots are mobile captures at 390 × 844 pt and 3× scale, without the device frame. All 10 shots use the planned target list, because every planned screen exists and works in the prototype.

### Walkthrough sequence (`kokoro-walkthrough.mp4`)

1. Home / Discover, scrolling through the hero, categories and best sellers.
2. Menu (catalog), scrolling the product grid.
3. Category chips: Cupcakes, then Cakes.
4. Matcha Tres Leches product page: lead time, sizes, Flavor Bridge, allergens. Selects Large.
5. Add to cart, with a confirmation toast.
6. Home, then the Spring collection. Scrolls and adds Fresas con Crema Cake with the quick-add button.
7. Cart, then the sign-in gate (simulated Apple sign-in), then Checkout: Delivery, Payment, Review.
8. Place order. Ends on Order confirmed (#KK-1042, points earned).

The video uses the prototype's desktop presentation: a phone at 1:1 scale on the left, and a side panel with the logo, the EN/ES toggle and Reset demo. The pointer is a smooth synthetic cursor with a tap ripple. The browser UI, developer tools and personal information are not visible. The only name shown is the mock profile ("Ana López").

## Implemented vs. not implemented

**Interactive in the prototype, with mock data:** language selection (EN/ES), plan your order (ZIP validation, calendar, delivery window), Home, Menu, search, filters, product detail, wishlist, cart with revalidation and free-delivery progress, sign-in gate, 3-step checkout, confirmation with points, order tracking, cancel order, orders history and order again, account and rewards, reset demo. Several states also work: out-of-area ZIP, no search results, product sold out for the date, empty cart.

**Simulated (not real):**
- Sign-in is a single tap and creates no account.
- Payments are not processed.
- Tracking advances with a visible "Demo: advance status" control, not in real time.
- Ratings and review counts are illustrative.

**Planned in the PRD but not available in the current prototype:**
- Product photography. Product images are lightweight vector illustrations generated in code. The Figma hi-fi screens have photo placeholders.
- New Arrivals and Staff Picks sections on Home. Only Best sellers and the seasonal hero exist.
- Product gallery, the people-count ("Serves") size suggester, full ingredient list, cross-contamination notice, and "Pairs well with".
- Changing the size inside the cart, and undo on removal.
- Email/password sign-up form, saved address management, and payment method management (rows only).
- Writing reviews (FR-11) and redeeming points (only the balance and progress are shown).
- Requiring sign-in before saving to the wishlist (the wishlist works as a guest).
- Expired-collection handling, and any backend, notifications or real delivery tracking.

**Static or conceptual (not in this folder):** the Figma file "Portfolio-v2" has the hi-fi screens and a click-through Figma prototype on the page *Kokoro App · Prototype*, plus the design-system pages. Those are design files, not part of the coded demo.

## Brand assets (identified, not modified)

The primary logo is the "Kokoro" wordmark, with the second "o" drawn as a heart and the descriptor "CAKES & DESSERTS". It is in the app repo:

| File | Colour |
|---|---|
| `public/brand/kokoro-logo-on-light.svg` | Cherry #A83F48 |
| `public/brand/kokoro-logo-on-dark.svg` | White |
| `public/brand/kokoro-logo-ink.svg` | Cocoa #382522 |

The same logo exists as a component with three variants in Figma (Kokoro DS). The logo was not copied into this folder or altered.

## Confirmation

- No missing functionality was fabricated or simulated beyond the prototype's own built-in demo controls.
- Every screenshot and every video frame shows the real, unmodified prototype. The only additions are the capture overlay (cursor and tap ripple), and the starting state was preset through the app's own saved-state mechanism so the video begins on Home.
- I opened and inspected every file. Text is legible at the delivered resolution, and the video plays as MP4 H.264 at 30 fps.
