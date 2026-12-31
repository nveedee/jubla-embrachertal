// Die Jubla-Welt-Landschaft im Footer – mit ganz leichter Bewegung.
// Die beweglichen Teile liegen HINTER dem Grundbild, so entstehen beim Drehen keine Lücken.
// Koordinaten = Pixel im 2400×771-Original.
const parts = [
  { name: 'ruderer-1', x: 990, y: 572, w: 169, h: 185 },
  { name: 'ruderer-2', x: 1330, y: 556, w: 315, h: 201 },
  { name: 'faehnli-1', x: 50, y: 303, w: 49, h: 50 },
  { name: 'faehnli-2', x: 206, y: 284, w: 67, h: 51 },
  { name: 'baum', x: 2092, y: 59, w: 308, h: 412 },
]

const birds = [
  { x: 640, y: 250, size: 1.9, delay: '0s' },
  { x: 700, y: 205, size: 1.4, delay: '-3s' },
  { x: 1690, y: 170, size: 1.6, delay: '-7s' },
]

export default function JublaWelt() {
  return (
    <svg viewBox="0 0 2400 771" className="block w-full h-auto -mb-px bg-[linear-gradient(#FDFCF8_99%,#273583_99%)]" aria-hidden="true">
      {parts.map(({ name, x, y, w, h }) => (
        <image key={name} className={`welt-${name}`} href={`/welt/${name}.webp`} x={x} y={y} width={w} height={h} />
      ))}
      <image href="/welt/grund.webp" width="2400" height="771" />
      {birds.map((b) => (
        <g key={b.x} transform={`translate(${b.x} ${b.y}) scale(${b.size})`}>
          <g className="welt-vogel" style={{ animationDelay: b.delay }}>
            <path
              className="welt-fluegel"
              d="M-24 2 Q-12 -14 0 0 Q12 -14 24 2 Q12 -6 0 8 Q-12 -6 -24 2Z"
              fill="#0759A3"
            />
          </g>
        </g>
      ))}
    </svg>
  )
}
