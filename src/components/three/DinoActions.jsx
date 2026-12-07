import { useTranslation } from 'react-i18next'

// Pixel icons drawn on a grid, like the dock icons. Letters map to colors.
const ICONS = {
  eat: {
    colors: { r: '#E55A50', d: '#B8352D', w: '#FDE0B9' },
    rows: [
      '....rrrr.',
      '...rrrrrr',
      '..rrrrrrd',
      '..rrrrrrd',
      '..rrrrrd.',
      '..wrrdd..',
      '.ww......',
      'www......',
      '.w.......',
    ],
  },
  pet: {
    colors: { p: '#CC88C5', d: '#83607F' },
    rows: [
      '.pp...pp.',
      'ppppdpppp',
      'ppppppppp',
      'ppppppppp',
      '.ppppppd.',
      '..ppppd..',
      '...ppd...',
      '....d....',
      '.........',
    ],
  },
  rest: {
    // Crescent moon; the darker pixels shade its inner edge.
    colors: { y: '#F3C066', d: '#D9A54C' },
    rows: [
      '..yyy....',
      '.yyy.....',
      'yyyd.....',
      'yyyd.....',
      'yyyd.....',
      'yyyd....y',
      '.yyyd..yy',
      '..yyyyyy.',
      '...yyyy..',
    ],
  },
}

function PixelIcon({ name }) {
  const { colors, rows } = ICONS[name]
  return <svg className="dino-action-icon" viewBox="0 0 9 9" aria-hidden="true" focusable="false" style={{ shapeRendering: 'crispEdges' }}>
    {rows.flatMap((row, y) => [...row].map((c, x) => colors[c] ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={colors[c]} /> : null))}
  </svg>
}

// Buttons under the Carnotaurus. status: 'idle' | 'busy' | 'resting'.
export default function DinoActions({ status, onAction }) {
  const { t } = useTranslation()
  const resting = status === 'resting'
  const items = [
    { name: 'eat', label: t('dino.eat') },
    { name: 'pet', label: t('dino.pet') },
    { name: 'rest', label: resting ? t('dino.wake') : t('dino.rest') },
  ]
  return <div className="dino-actions" role="group" aria-label={t('dino.label')}>
    {items.map(({ name, label }) => {
      const busy = status === 'busy'
      return <button key={name} type="button" className={`dino-action dino-action--${name}`}
        aria-disabled={busy || undefined}
        aria-pressed={name === 'rest' ? resting : undefined}
        onClick={() => { if (!busy) onAction(name) }}>
        <span className="dino-action-key"><PixelIcon name={name} /></span>
        <span className="dino-action-label">{label}</span>
      </button>
    })}
  </div>
}
