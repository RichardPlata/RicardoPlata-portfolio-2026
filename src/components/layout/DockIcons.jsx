// Provisional dock icons (simple line SVGs).
// Final direction: "Flat + Volume" — minimal geometric Folder / Person / Envelope with
// subtle depth, soft shadows and restrained violet accents. To replace them, swap these
// components; the Dock's navigation logic does not depend on them.

const base = { viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' }

export function WorksIcon() {
  return <svg {...base}><path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" /><path d="M3.5 10h17" /></svg>
}

export function AboutIcon() {
  return <svg {...base}><circle cx="12" cy="8" r="3.75" /><path d="M4.5 20c.9-3.9 3.9-6 7.5-6s6.6 2.1 7.5 6" /></svg>
}

export function ContactIcon() {
  return <svg {...base}><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="m3.8 7 8.2 6 8.2-6" /></svg>
}
