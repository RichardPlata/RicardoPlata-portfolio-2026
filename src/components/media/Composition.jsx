import './Composition.css'

// A composition of real screenshots inside one frame (Works cards and case study covers).
// It fills its parent, which sets the aspect ratio; screenshots keep their own proportions.
//   kind 'stack':  a main screenshot with a smaller supporting screen or phone on top.
//   kind 'phones': one to three mobile screens side by side on a brand background.
export default function Composition({ comp, eager = false }) {
  const loading = eager ? 'eager' : 'lazy'
  // Decorative inside a link that already names the project; otherwise one image with a label.
  const a11y = comp.label ? { role: 'img', 'aria-label': comp.label } : { 'aria-hidden': true }
  if (comp.kind === 'phones') {
    return <div className="comp comp--phones" style={{ '--comp-bg': comp.bg, '--comp-phone-w': comp.phoneWidth }} {...a11y}>
      {comp.phones.map((p) => <img key={p.src} className="comp-phone" src={p.src} alt="" loading={loading} decoding="async" />)}
    </div>
  }
  return <div className={`comp comp--stack comp--inset-${comp.inset.device}`} style={{ '--comp-bg': comp.bg, '--comp-pos': comp.main.position || 'top left' }} {...a11y}>
    <img className="comp-main" src={comp.main.src} alt="" loading={loading} decoding="async" />
    <img className="comp-inset" src={comp.inset.src} alt="" loading={loading} decoding="async" />
  </div>
}
