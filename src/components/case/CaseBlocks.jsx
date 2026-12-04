import { useTranslation } from 'react-i18next'
import LazyVideo from '../LazyVideo.jsx'
import Composition from '../media/Composition.jsx'

// Image, video, composition or — while `src` is missing — a labeled gray placeholder of the same size.
//   item.ratio     frame ratio; for screenshots it is the image's own ratio, so nothing is cropped
//   item.scroll    tall full-page capture: the frame keeps `ratio` and the image scrolls inside it
//   item.pan       wide dashboard capture: whole on desktop; on phones it keeps a readable width and pans
//   item.controls  video with native controls that never autoplays (walkthroughs)
//   item.type      'composition' renders several real screenshots together (see Composition.jsx)
export function CaseMedia({ item, caption, priority = false }) {
  const { t } = useTranslation()
  const ratio = item?.ratio || '16/10'
  const style = { aspectRatio: ratio.replace('/', ' / ') }
  const hasMedia = Boolean(item?.src || item?.comp)
  let content
  if (item?.comp) {
    content = <Composition comp={{ ...item.comp, label: item.alt || item.label }} eager={priority} />
  } else if (item?.src && item.type === 'video') {
    content = <LazyVideo src={item.src} poster={item.poster} className="cs-media-video" ariaLabel={item.label} rootMargin={priority ? '180px' : '420px'} autoPlay={!item.controls} />
  } else if (item?.src && (item.scroll || item.pan)) {
    content = <div className="cs-media-scroll" tabIndex={0} role="region" aria-label={`${item.alt || item.label}. ${t('caseStudy.scrollHint')}`}>
      <img src={item.src} alt={item.alt || item.label} loading="lazy" decoding="async" />
    </div>
  } else if (item?.src) {
    content = <img src={item.src} alt={item.alt || item.label} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" />
  } else {
    // Reserved space for an image or video that will be added; shows only its descriptive name.
    content = <div className="cs-placeholder" role="img" aria-label={item?.label}>
      <svg className="cs-placeholder-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="3.5" y="4.5" width="17" height="15" rx="2" /><path d="m3.5 16 5-5 4 4 3-3 5 5" /><circle cx="15.5" cy="9" r="1.5" />
      </svg>
      <span className="cs-placeholder-label">{item?.label}</span>
    </div>
  }
  const frameClass = ['cs-media-frame', !hasMedia && 'cs-media-frame--pending', item?.src && item.fit === 'contain' && 'cs-media-frame--contain',
    item?.src && item.type === 'video' && 'cs-media-frame--video', item?.scroll && 'cs-media-frame--scroll', (item?.scroll || item?.pan) && 'cs-media-frame--pan', item?.tone && `cs-media-frame--${item.tone}`].filter(Boolean).join(' ')
  return <figure className="cs-media">
    <div className={frameClass} style={{ ...style, ...(item?.bg ? { '--cs-frame-bg': item.bg } : null) }}>{content}</div>
    {(caption || item?.scroll || item?.pan) && <figcaption>{caption}{(item?.scroll || item?.pan) && <span className={`cs-scroll-hint ${item.scroll ? '' : 'cs-scroll-hint--mobile'}`}>{caption ? ' ' : ''}{t('caseStudy.scrollHint')}.</span>}</figcaption>}
  </figure>
}

// Mobile screens shown whole, side by side (they scroll sideways on small screens).
function Screens({ block }) {
  return <div className="cs-wide cs-screens" style={{ '--cs-screens': block.items.length }}>
    <ol>{block.items.map((s) => <li key={s.src}>
      <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
      {s.caption && <p>{s.caption}</p>}
    </li>)}</ol>
    {block.caption && <p className="cs-screens-caption">{block.caption}</p>}
  </div>
}

// Screens of different shapes (e.g. desktop + phone) at the same height, each at its own ratio.
function Pair({ block }) {
  return <figure className="cs-wide cs-pair">
    <div className="cs-pair-row">{block.items.map((s) => {
      const [w, h] = s.ratio.split('/').map(Number)
      return <div key={s.src} className="cs-pair-item" style={{ flexGrow: w / h, aspectRatio: `${w} / ${h}` }}>
        <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
      </div>
    })}</div>
    {block.caption && <figcaption>{block.caption}</figcaption>}
  </figure>
}

// Logo files shown on their intended backgrounds.
function Logos({ block }) {
  return <figure className="cs-wide cs-logos">
    <ul className={`cs-logos--${block.items.length}`}>{block.items.map((l) => <li key={l.src} style={{ background: l.bg }} className={l.wide ? 'is-wide' : undefined}>
      <img src={l.src} alt={l.alt} loading="lazy" decoding="async" style={l.height ? { height: l.height } : undefined} />
      <span style={l.ink ? { color: l.ink } : undefined}>{l.label}</span>
    </li>)}</ul>
    {block.caption && <figcaption>{block.caption}</figcaption>}
  </figure>
}

// The demo embeds and links only once `demo.url` is set; until then its space shows the label.
function Demo({ block }) {
  const url = block.demo?.url
  return <div className="cs-demo">
    {url
      ? <div className="cs-media-frame cs-demo-frame"><iframe src={url} title={block.label} loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms" referrerPolicy="no-referrer" /></div>
      : <CaseMedia item={{ label: block.label, ratio: '16/9' }} />}
    {url && <div className="cs-demo-actions">
      <a className="cs-action" href={url} target="_blank" rel="noopener noreferrer">{block.action} <span aria-hidden="true">↗</span></a>
    </div>}
  </div>
}

// Slots marked `optional: true` stay hidden until their asset (or demo URL) is supplied.
const hidden = (item) => item?.optional && !item.src

export function CaseBlock({ block }) {
  switch (block.type) {
    case 'text':
      return <div className="cs-text">{block.body.map((p) => <p key={p}>{p}</p>)}</div>
    case 'note':
      return <p className="cs-note">{block.body}</p>
    case 'callout':
      return <aside className={`cs-callout ${block.tone === 'question' ? 'cs-callout--question' : ''}`}>
        <p className="cs-label">{block.label}</p>
        <p>{block.body}</p>
      </aside>
    case 'principle':
      return <blockquote className="cs-principle"><p className="cs-label">{block.label}</p><p>{block.body}</p></blockquote>
    case 'columns':
      return <div className="cs-columns">{block.items.map((col) => {
        const List = col.ordered ? 'ol' : 'ul'
        return <div key={col.title}><h3>{col.title}</h3><List>{col.list.map((li) => <li key={li}>{li}</li>)}</List></div>
      })}</div>
    case 'comparison':
      return <div className="cs-comparison">{block.items.map((item) => <article key={item.title}>
        <h3>{item.title}</h3>
        {block.groups.map((group, i) => <div key={group} className={`cs-comparison-group cs-comparison-group--${i}`}>
          <p className="cs-label">{group}</p>
          <ul>{item.values[i].map((v) => <li key={v}>{v}</li>)}</ul>
        </div>)}
      </article>)}</div>
    case 'definitions':
      return <ol className="cs-definitions">{block.items.map((d, i) => <li key={d.term}>
        <span className="cs-definitions-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
        <h3>{d.term}{d.status && <span className="cs-status">{d.status}</span>}</h3>
        <p>{d.body}</p>
      </li>)}</ol>
    case 'tags':
      return <div className="cs-tags-block"><p className="cs-label">{block.label}</p><ul className="cs-tags">{block.items.map((t) => <li key={t}>{t}</li>)}</ul></div>
    case 'swatches':
      return <figure className="cs-swatches">
        <ul>{block.items.map((s) => <li key={s.name}>
          <span className="cs-swatch" style={{ background: s.value }} aria-hidden="true" />
          <span className="cs-swatch-name">{s.name}</span>
          <code>{s.value}</code>
        </li>)}</ul>
        {block.caption && <figcaption>{block.caption}</figcaption>}
      </figure>
    case 'specs':
      return <dl className="cs-specs">{block.items.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>
    case 'media':
      if (hidden(block.item)) return null
      return <div className="cs-wide"><CaseMedia item={block.item} caption={block.caption} /></div>
    case 'gallery': {
      const items = block.items.filter((g) => !hidden(g.item))
      if (!items.length) return null
      return <div className={`cs-wide cs-gallery ${items.length === 1 ? 'cs-gallery--single' : ''}`}>{items.map((g) => <CaseMedia key={g.item.label} item={g.item} caption={g.caption} />)}</div>
    }
    case 'split':
      return <div className="cs-wide cs-split">
        <div className="cs-split-copy">
          <h3>{block.title}</h3>
          <p>{block.body}</p>
          {block.list && <ul>{block.list.map((li) => <li key={li}>{li}</li>)}</ul>}
        </div>
        <CaseMedia item={block.item} caption={block.caption} />
      </div>
    case 'lessons':
      return <div className="cs-lessons">{block.items.map((l) => <article key={l.title}><h3>{l.title}</h3><p>{l.body}</p></article>)}</div>
    case 'subhead':
      return <div className="cs-subhead">
        {block.index && <span className="cs-subhead-index" aria-hidden="true">{block.index}</span>}
        <h3>{block.title}</h3>
        {block.body && <p>{block.body}</p>}
      </div>
    case 'cards':
      return <div className={`cs-cards cs-cards--${block.items.length}`}>{block.items.map((c, i) => <article key={c.title}>
        <span className="cs-cards-index" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
        <h3>{c.title}</h3>
        {c.body && <p>{c.body}</p>}
        {c.list && <ul>{c.list.map((li) => <li key={li}>{li}</li>)}</ul>}
      </article>)}</div>
    case 'flow':
      return <figure className={`cs-flow ${block.wide ? 'cs-wide' : ''}`}>
        <ol>{block.items.map((f) => <li key={f.title}>
          <strong>{f.title}</strong>
          {f.list && <ul>{f.list.map((li) => <li key={li}>{li}</li>)}</ul>}
        </li>)}</ol>
        {block.caption && <figcaption>{block.caption}</figcaption>}
      </figure>
    case 'cta':
      return <div className="cs-cta">
        {block.body && <p>{block.body}</p>}
        <a className="cs-action" href={block.href} target="_blank" rel="noopener noreferrer">{block.label} <span aria-hidden="true">↗</span></a>
      </div>
    case 'legend':
      return <dl className="cs-legend">{block.items.map((l, i) => <div key={`${l.status}-${i}`}>
        <dt><span className="cs-status">{l.status}</span></dt>
        <dd>{l.body}</dd>
      </div>)}</dl>
    case 'screens':
      return <Screens block={block} />
    case 'pair':
      return <Pair block={block} />
    case 'logos':
      return <Logos block={block} />
    case 'demo':
      if (block.optional && !block.demo?.url) return null
      return <div className="cs-wide"><Demo block={block} /></div>
    default:
      return null
  }
}
