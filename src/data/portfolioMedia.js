// Portfolio V2 media for the four featured projects.
// Originals (PNG captures, MP4 walkthroughs, manifests) live in src/assets/portfolio-v2/<project>/
// and are never modified; the WebP files in each web/ folder are derived from them by
// scripts/build-portfolio-media.py. Videos are the original files.

// Financial Intelligence — captures of a 1440 px layout at 2×.
import fiOverviewLight from '../assets/portfolio-v2/financial-intelligence/web/overview-light.webp'
import fiOverviewLightTop from '../assets/portfolio-v2/financial-intelligence/web/overview-light-top.webp'
import fiOverviewDarkTop from '../assets/portfolio-v2/financial-intelligence/web/overview-dark-top.webp'
import fiTransactions from '../assets/portfolio-v2/financial-intelligence/web/transactions-light.webp'
import fiIncomeExpenses from '../assets/portfolio-v2/financial-intelligence/web/income-expenses-light.webp'
import fiCashFlow from '../assets/portfolio-v2/financial-intelligence/web/cash-flow-light.webp'
import fiCashFlowDark from '../assets/portfolio-v2/financial-intelligence/web/cash-flow-dark.webp'
import fiCashFlowDarkTop from '../assets/portfolio-v2/financial-intelligence/web/cash-flow-dark-top.webp'
import fiAssumptions from '../assets/portfolio-v2/financial-intelligence/web/cash-flow-assumptions.webp'
import fiInsightsDetail from '../assets/portfolio-v2/financial-intelligence/web/insights-detail-light.webp'
import fiInsights from '../assets/portfolio-v2/financial-intelligence/web/insights-light.webp'
import fiPoster from '../assets/portfolio-v2/financial-intelligence/web/walkthrough-poster.webp'
import fiVideo from '../assets/portfolio-v2/financial-intelligence/financial-intelligence-walkthrough.mp4'

// Kokoro — mobile captures (390 × 844 at 3×), logo from the app repository.
import kkHome from '../assets/portfolio-v2/kokoro/web/home-discover.webp'
import kkCatalog from '../assets/portfolio-v2/kokoro/web/catalog.webp'
import kkCategories from '../assets/portfolio-v2/kokoro/web/categories.webp'
import kkProduct from '../assets/portfolio-v2/kokoro/web/product-details.webp'
import kkSeasonal from '../assets/portfolio-v2/kokoro/web/seasonal-collection.webp'
import kkFilters from '../assets/portfolio-v2/kokoro/web/search-filters.webp'
import kkWishlist from '../assets/portfolio-v2/kokoro/web/wishlist.webp'
import kkCart from '../assets/portfolio-v2/kokoro/web/shopping-cart.webp'
import kkCheckout from '../assets/portfolio-v2/kokoro/web/checkout.webp'
import kkTracking from '../assets/portfolio-v2/kokoro/web/order-tracking.webp'
import kkLogoLight from '../assets/portfolio-v2/kokoro/brand/kokoro-logo-on-light.svg'
import kkLogoDark from '../assets/portfolio-v2/kokoro/brand/kokoro-logo-on-dark.svg'
import kkLogoInk from '../assets/portfolio-v2/kokoro/brand/kokoro-logo-ink.svg'
import kkPoster from '../assets/portfolio-v2/kokoro/web/walkthrough-poster.webp'
import kkVideo from '../assets/portfolio-v2/kokoro/kokoro-walkthrough.mp4'

// Shine Cleaning — captures of the published website, logo files by Ricardo.
import scHero from '../assets/portfolio-v2/shine-cleaning/web/homepage-hero.webp'
import scServices from '../assets/portfolio-v2/shine-cleaning/web/services.webp'
import scEstimate from '../assets/portfolio-v2/shine-cleaning/web/estimate-experience.webp'
import scBeforeAfter from '../assets/portfolio-v2/shine-cleaning/web/before-after.webp'
import scReviews from '../assets/portfolio-v2/shine-cleaning/web/public-reviews.webp'
import scMobile from '../assets/portfolio-v2/shine-cleaning/web/mobile-experience.webp'
import scBrandSheet from '../assets/portfolio-v2/shine-cleaning/web/brand-sheet.webp'
import scLogo from '../assets/portfolio-v2/shine-cleaning/brand/shine-cleaning-logo-horizontal.svg'
import scLogoVertical from '../assets/portfolio-v2/shine-cleaning/brand/shine-cleaning-logo-vertical.svg'
import scLogoDark from '../assets/portfolio-v2/shine-cleaning/brand/shine-cleaning-logo-horizontal-on-dark.svg'
import scLogoInk from '../assets/portfolio-v2/shine-cleaning/brand/shine-cleaning-logo-horizontal-one-ink.svg'
import scIsotype from '../assets/portfolio-v2/shine-cleaning/brand/shine-cleaning-isotype.svg'
import scIsotypeDark from '../assets/portfolio-v2/shine-cleaning/brand/shine-cleaning-isotype-on-dark.svg'
import scPoster from '../assets/portfolio-v2/shine-cleaning/web/walkthrough-poster.webp'
import scVideo from '../assets/portfolio-v2/shine-cleaning/shine-cleaning-walkthrough.mp4'

// AURA Drive — frames from Ricardo's recordings of the demo.
import adExterior from '../assets/portfolio-v2/aura-drive/web/vehicle-exterior.webp'
import adExteriorClose from '../assets/portfolio-v2/aura-drive/web/vehicle-exterior-close.webp'
import adEntry from '../assets/portfolio-v2/aura-drive/web/vehicle-entry.webp'
import adCockpit from '../assets/portfolio-v2/aura-drive/web/hmi-cockpit.webp'
import adCluster from '../assets/portfolio-v2/aura-drive/web/digital-cluster.webp'
import adCenter from '../assets/portfolio-v2/aura-drive/web/center-display.webp'
import adModes from '../assets/portfolio-v2/aura-drive/web/drive-modes.webp'
import adPoster from '../assets/portfolio-v2/aura-drive/web/walkthrough-poster.webp'
import adVideo from '../assets/portfolio-v2/aura-drive/aura-drive-walkthrough.mp4'

export const financialMedia = {
  overview: fiOverviewLight, overviewTop: fiOverviewLightTop, overviewDarkTop: fiOverviewDarkTop,
  transactions: fiTransactions, incomeExpenses: fiIncomeExpenses, cashFlow: fiCashFlow,
  cashFlowDark: fiCashFlowDark, cashFlowDarkTop: fiCashFlowDarkTop, assumptions: fiAssumptions,
  insightsDetail: fiInsightsDetail, insights: fiInsights, poster: fiPoster, video: fiVideo,
}

export const kokoroMedia = {
  home: kkHome, catalog: kkCatalog, categories: kkCategories, product: kkProduct, seasonal: kkSeasonal,
  filters: kkFilters, wishlist: kkWishlist, cart: kkCart, checkout: kkCheckout, tracking: kkTracking,
  logoLight: kkLogoLight, logoDark: kkLogoDark, logoInk: kkLogoInk, poster: kkPoster, video: kkVideo,
}

export const shineMedia = {
  hero: scHero, services: scServices, estimate: scEstimate, beforeAfter: scBeforeAfter, reviews: scReviews,
  mobile: scMobile, brandSheet: scBrandSheet, logo: scLogo, logoVertical: scLogoVertical, logoDark: scLogoDark,
  logoInk: scLogoInk, isotype: scIsotype, isotypeDark: scIsotypeDark, poster: scPoster, video: scVideo,
}

export const auraMedia = {
  exterior: adExterior, exteriorClose: adExteriorClose, entry: adEntry, cockpit: adCockpit,
  cluster: adCluster, center: adCenter, modes: adModes, poster: adPoster, video: adVideo,
}
