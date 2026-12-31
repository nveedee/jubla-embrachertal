// Bausteine für das Lagertagebuch: Klebstreifen, Polaroid, Zettel, Stempel.
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useMeldeSichtbarkeit } from '../hooks/useBadgeSichtbar'

export function Reveal({ children, delay = 0, rotate = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, rotate: rotate * 2.5 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const tapeColors = {
  beige: 'bg-sky/60',
  pink: 'bg-sky/70',
  green: 'bg-azure/50',
  blue: 'bg-ink/40',
}

export function Tape({ color = 'beige', className = '-top-3 left-1/2 -translate-x-1/2 -rotate-3' }) {
  return <span aria-hidden="true" className={`absolute z-10 h-7 w-24 ${tapeColors[color]} shadow-sm ${className}`} />
}

export function Polaroid({ src, alt = '', caption, rotate = 0, tape, ratio = 'aspect-[4/3]', className = '', position = 'center', delay = 0 }) {
  return (
    <Reveal rotate={rotate} delay={delay} className={className}>
      <figure className="relative bg-white p-3 pb-2 shadow-zettel transition-shadow hover:shadow-lift">
        {tape && <Tape color={tape} />}
        <img src={src} alt={alt} className={`w-full ${ratio} object-cover`} style={{ objectPosition: position }} />
        <figcaption className="font-hand text-2xl text-ink text-center pt-1 min-h-[2.5rem] leading-tight">{caption}</figcaption>
      </figure>
    </Reveal>
  )
}

export function Paper({ children, rotate = 0, tape, delay = 0, className = '', tone = 'bg-white' }) {
  return (
    <Reveal rotate={rotate} delay={delay} className="h-full">
      <div className={`relative h-full shadow-zettel p-6 sm:p-8 ${tone} ${className}`}>
        {tape && <Tape color={tape} />}
        {children}
      </div>
    </Reveal>
  )
}

export function Heading({ children, note, center = false }) {
  return (
    <Reveal className={`mb-10 ${center ? 'text-center' : ''}`}>
      {note && <p className="font-hand text-2xl text-marker -rotate-2 mb-1">{note}</p>}
      <h2 className="text-5xl md:text-6xl leading-none">
        <span className="highlight px-1">{children}</span>
      </h2>
    </Reveal>
  )
}

export function Stamp({ children, className = '' }) {
  return (
    <span className={`inline-block border-[3px] border-double border-marker text-marker font-title text-xl uppercase tracking-wider px-3 py-1 -rotate-6 ${className}`}>
      {children}
    </span>
  )
}

// Wie beim echten Blinzeln: kurz, in unregelmässigen Abständen, selten doppelt
function useBlinzeln() {
  const [zu, setZu] = useState(false)

  useEffect(() => {
    let timer
    const warte = (ms, weiter) => { timer = setTimeout(weiter, ms) }
    const pause = () => warte(7000 + Math.random() * 9000, () => blinzle(Math.random() < 0.12))
    const blinzle = (nochmal) => {
      setZu(true)
      warte(130, () => {
        setZu(false)
        if (nochmal) warte(180, () => blinzle(false))
        else pause()
      })
    }
    pause()
    return () => clearTimeout(timer)
  }, [])

  return zu
}

/** Unser Logo – der Strubbelkopf blinzelt ab und zu. Koordinaten = Pixel in logo.png. */
export function Logo({ alt = '', className = '' }) {
  const zu = useBlinzeln()

  return (
    <span className={`relative inline-block ${className}`}>
      {/* Die Zeichnung sitzt in logo.png zu weit oben – hier auf die Kreismitte geschoben */}
      <span className="block relative w-full h-full" style={{ transform: 'translate(-0.5%, 9%)' }}>
        <img src="/logo.png" alt={alt} className="w-full h-full object-contain" />
        <svg viewBox="0 0 1024 1024" aria-hidden="true" className={`logo-blinzeln absolute inset-0 w-full h-full ${zu ? '' : 'invisible'}`}>
          {/* Augenlid: deckt das offene Auge ab und zeichnet es geschlossen */}
          <path d="M317 367L322 344L338 314L362 291L388 280L402 290Q441 306 443 348Q440 392 390 401Q346 401 317 367Z" fill="#fff" />
          <path d="M320 364Q374 398 434 345" fill="none" stroke="#000" strokeWidth="12" strokeLinecap="round" />
        </svg>
      </span>
    </span>
  )
}

/** Der Strubbelkopf aus unserem Logo als runder Aufkleber. */
export function Badge({ className = '' }) {
  const ref = useMeldeSichtbarkeit()

  return (
    <span ref={ref} className={`grid place-items-center rounded-full bg-white ring-4 ring-sky shadow-lift ${className}`}>
      <Logo alt="Logo Jubla Embrachertal" className="w-[96%] h-[96%]" />
    </span>
  )
}

export function Steps({ steps }) {
  return (
    <ol className="space-y-3">
      {steps.map((step, i) => (
        <li key={step} className="flex items-baseline gap-3">
          <span className="shrink-0 grid place-items-center w-9 h-9 rounded-full border-2 border-marker font-title text-xl text-marker -rotate-6">{i + 1}</span>
          <span className="font-semibold">{step}</span>
        </li>
      ))}
    </ol>
  )
}
