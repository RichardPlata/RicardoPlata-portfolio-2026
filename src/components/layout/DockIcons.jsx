// Dock icons — Ricardo's pixel-art set (24×24 grid).
// Color comes from CSS (`currentColor`), set per item in SiteLayout.css.
// `crispEdges` keeps the pixel grid sharp; render at 24px (or multiples) for best results.

const base = { width: 24, height: 24, viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false', shapeRendering: 'crispEdges', fill: 'currentColor' }

// Closed folder: default state.
export function WorksIcon() {
  return <svg {...base} className="dock-icon dock-icon--closed">
    <path d="M23 6V21H22V22H2V21H1V3H2V2H11V3H12V4H13V5H22V6H23Z" />
  </svg>
}

// Open folder: hover, keyboard focus and while the Works section is active.
export function WorksIconOpen() {
  return <svg {...base} className="dock-icon dock-icon--open">
    <path d="M2 16H1V3H2V2H9V3H10V4H19V5H20V9H5V10H4V12H3V14H2V16Z" />
    <path d="M23 10V12H22V14H21V16H20V18H19V21H18V22H3V21H2V18H3V16H4V14H5V12H6V10H23Z" />
  </svg>
}

export function AboutIcon() {
  return <svg {...base} className="dock-icon">
    <path d="M7 9H6V5H7V3H8V2H10V1H14V2H16V3H17V5H18V9H17V11H16V12H14V13H10V12H8V11H7V9Z" />
    <path d="M22 19V22H21V23H3V22H2V19H3V18H4V17H5V16H7V15H17V16H19V17H20V18H21V19H22Z" />
  </svg>
}

export function ContactIcon() {
  return <svg {...base} className="dock-icon">
    <path fillRule="evenodd" d="M22 8V6H21V5H20V4H18V3H15V2H9V3H6V4H4V5H3V6H2V8H1V14H2V16H3V18H2V19H1V21H6V20H7V19H9V20H15V19H18V18H20V17H21V16H22V14H23V8H22ZM16 13V12H15V10H16V9H18V10H19V12H18V13H16ZM10 12V10H11V9H13V10H14V12H13V13H11V12H10ZM8 9V10H9V12H8V13H6V12H5V10H6V9H8Z" />
  </svg>
}
