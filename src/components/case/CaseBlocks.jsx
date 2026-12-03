import LazyVideo from '../LazyVideo.jsx'

// Image, video or — while `src` is missing — a labeled gray placeholder of the same size.
export function CaseMedia({ item, caption, priority = false, pendingLabel }) {
  const ratio = item?.ratio || '16/10'
  const style = { aspectRatio: ratio.replace('/', ' / ') }
  let content
  if (item?.src && item.type === 'video') {
    content = <LazyVideo src={item.src} className="cs-media-video" ariaLabel={item.label} rootMargin={priority ? '180px' : '420px'} autoPlay />
  } else if (item?.src) {
    content = <img src={item.src} alt={item.alt || item.label} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" />
  } else {
    content = <div className="cs-placeholder" role="img" aria-label={`${item?.label} — ${pendingLabel}`}>
      <svg className="cs-placeholder-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="3.5" y="4.5" width="17" height="15" rx="2" /><path d="m3.5 16 5-5 4 4 3-3 5 5" /><circle cx="15.5" cy="9" r="1.5" />
      </svg>
      <span className="cs-placeholder-label">{item?.label}</span>
      <span className="cs-placeholder-status">{pendingLabel}</span>
    </div>
  }
  const frameClass = ['cs-media-frame', !item?.src && 'cs-media-frame--pending', item?.src && item.fit === 'contain' && 'cs-media-frame--contain', item?.src && item.type === 'video' && 'cs-media-frame--video'].filter(Boolean).join(' ')
  return <figure className="cs-media">
    <div className={frameClass} style={style}>{content}</div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
}

function Demo({ block, labels }) {
  const url = block.demo?.url
  return <div className="cs-demo">
    {url
      ? <div className="cs-media-frame cs-demo-frame"><iframe src={url} title={block.label} loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms" referrerPolicy="no-referrer" /></div>
      : <CaseMedia item={{ label: block.label, ratio: '16/9' }} pendingLabel={labels.pending} />}
    <div className="cs-demo-actions">
      {!url && <p>{block.note}</p>}
      {url
        ? <a className="cs-action" href={url} target="_blank" rel="noopener noreferrer">{block.action} <span aria-hidden="true">↗</span></a>
        : <span className="cs-action cs-action--pending" aria-disabled="true">{block.action} · {block.pending}</span>}
    </div>
  </div>
}

export function CaseBlock({ block, labels }) {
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
      return <div className="cs-wide"><CaseMedia item={block.item} caption={block.caption} pendingLabel={labels.pending} /></div>
    case 'gallery':
      return <div className="cs-wide cs-gallery">{block.items.map((g) => <CaseMedia key={g.item.label} item={g.item} caption={g.caption} pendingLabel={labels.pending} />)}</div>
    case 'split':
      return <div className="cs-wide cs-split">
        <div className="cs-split-copy">
          <h3>{block.title}</h3>
          <p>{block.body}</p>
          {block.list && <ul>{block.list.map((li) => <li key={li}>{li}</li>)}</ul>}
        </div>
        <CaseMedia item={block.item} caption={block.caption} pendingLabel={labels.pending} />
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
    case 'demo':
      return <div className="cs-wide"><Demo block={block} labels={labels} /></div>
    default:
      return null
  }
}
