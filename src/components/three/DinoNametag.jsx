// "Nugget" name tag drawn as pixel art, in the spirit of a block-game name tag: white
// pixel letters on a translucent dark plate. Carnotaurus.jsx moves it to stay above the head.

// Each glyph is a bitmap: rows top to bottom, '#' = pixel. Row 6 is the baseline row;
// row 7 is for descenders (the g).
const GLYPHS = {
  N: ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#', '.....'],
  u: ['.....', '.....', '#...#', '#...#', '#...#', '#...#', '.####', '.....'],
  g: ['.....', '.....', '.####', '#...#', '#...#', '.####', '....#', '####.'],
  e: ['.....', '.....', '.###.', '#...#', '#####', '#....', '.####', '.....'],
  t: ['.....', '.#...', '###..', '.#...', '.#...', '.#...', '..#..', '.....'].map((r) => r.slice(0, 3)),
}

const PAD_X = 2
const PAD_Y = 2

function layout(text) {
  const rects = []
  let x = PAD_X
  for (const char of text) {
    const glyph = GLYPHS[char]
    glyph.forEach((row, y) => {
      for (let i = 0; i < row.length; i++) if (row[i] === '#') rects.push([x + i, PAD_Y + y])
    })
    x += glyph[0].length + 1
  }
  return { rects, width: x - 1 + PAD_X, height: 8 + PAD_Y * 2 }
}

const NAME = layout('Nugget')

export default function DinoNametag({ ref }) {
  return <div ref={ref} className="dino-nametag" aria-hidden="true">
    <svg viewBox={`0 0 ${NAME.width} ${NAME.height}`} shapeRendering="crispEdges">
      <rect width={NAME.width} height={NAME.height} fill="rgb(0 0 0 / 55%)" />
      <path fill="#fff" d={NAME.rects.map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('')} />
    </svg>
  </div>
}
