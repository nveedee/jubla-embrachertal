// Die Jubla-Welt-Landschaft im Footer – mit ganz leichter Bewegung.
// Die Ebenen erzeugt scripts/build-welt.py. Koordinaten = Pixel im 2400×915-Bild.
import { useEffect, useState } from 'react'
import boxes from '../data/welt.json'

function Teil({ name }) {
  return <image href={`/welt/${name}.webp`} {...boxes[name]} />
}

// Sägeblatt als Vektorform: Zähne alle 6.7 px, links steckt es in der linken Person
const ZAEHNE = Array.from({ length: 36 }, (_, i) => {
  const x = 2095 - i * 6.7
  const y = 655 + i * 0.19
  return `L${(x - 3.4).toFixed(1)} ${(y + 6).toFixed(1)}L${(x - 6.7).toFixed(1)} ${(y + 0.2).toFixed(1)}`
}).join('')
const SAEGEBLATT = `M1854 644L2126 630L2128 591Q2131 585 2134 591L2135 644Q2135 647 2131 648L2100 658L2095 655${ZAEHNE}Z`

// Kopf liegt hinter dem Körper, damit beim Nicken kein Spalt am Hals entsteht
function Wanderer({ name }) {
  return (
    <g className={`welt-${name}`}>
      <g className={`welt-${name}-kopf`}>
        <Teil name={`${name}-kopf`} />
      </g>
      <Teil name={`${name}-koerper`} />
    </g>
  )
}

export default function JublaWelt() {
  // Der linke Wanderer spricht nur, wenn man ihn antippt
  const [redet, setRedet] = useState(0)

  useEffect(() => {
    if (!redet) return
    const timer = setTimeout(() => setRedet(0), 4000)
    return () => clearTimeout(timer)
  }, [redet])

  const sprich = () => setRedet((n) => n + 1)

  return (
    // liniertes Papier läuft hinter Menschen und Bäumen weiter
    <div className="page-ruled relative">
    <svg viewBox="0 0 2400 915" className="block w-full h-auto" role="group" aria-label="Kinder beim Wandern, Paddeln und Sägen">
      <image href="/welt/hinten.webp" width="2400" height="915" />

      {['baum', 'faehnli-1', 'faehnli-2', 'ruderer-1', 'ruderer-2', 'saege'].map((name) => (
        <g key={name} className={`welt-${name}`}>
          {name === 'saege' && <path d={SAEGEBLATT} fill="#0c4993" />}
          <Teil name={name} />
        </g>
      ))}
      <Wanderer name="mann" />
      <Wanderer name="bub" />
      <Wanderer name="maedchen" />

      <image href="/welt/vorne.webp" width="2400" height="915" />

      <text className="sr-only" aria-live="polite">{redet > 0 ? 'Machemer de euse!' : ''}</text>
      {redet > 0 && (
        <g className="welt-blase">
          <g className="welt-blase-pop">
            <path
              d="M352 270 H690 Q722 270 722 302 V346 Q722 378 690 378 H412 L338 412 L366 378 H352 Q320 378 320 346 V302 Q320 270 352 270Z"
              fill="#fff" stroke="#273583" strokeWidth="5" strokeLinejoin="round"
            />
            <text x="521" y="339" textAnchor="middle" fontSize="46" fill="#273583" className="font-title">
              Machemer de euse!
            </text>
          </g>
        </g>
      )}

      {/* unsichtbare Klickfläche über dem linken Wanderer */}
      <rect
        x="150" y="385" width="245" height="430" rx="40" fill="transparent"
        role="button" tabIndex="0" aria-label="Wanderer ansprechen"
        className="cursor-pointer outline-none focus-visible:stroke-sky focus-visible:stroke-[6px]"
        onClick={sprich}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            sprich()
          }
        }}
      />
    </svg>
    {/* deckt die Haarlinie am Übergang zum dunkelblauen Footer ab */}
    <div className="absolute inset-x-0 -bottom-px h-[3px] bg-ink" />
    </div>
  )
}
