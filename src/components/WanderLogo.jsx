// Es gibt nur ein Logo: Beim Scrollen löst sich der grosse Aufkleber von der Seite,
// wandert in die Kopfzeile und wird dabei klein und gerade. Zurück geht es genauso.
import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { Logo } from './Scrapbook'

const ZIEL = 48 // Grösse in der Kopfzeile
const OBEN = 8 // Abstand zum oberen Rand
const PLATZ = 56 // so weit rückt der Schriftzug zur Seite
const START = 190 // ab dieser Höhe hebt der Aufkleber ab

const mischen = (a, b, p) => a + (b - a) * p
const grenzen = (x) => Math.min(1, Math.max(0, x))

export default function WanderLogo({ platz, immer }) {
  const logo = useRef(null)
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let bild = 0

    const stellen = () => {
      bild = 0
      const el = logo.current
      const gross = document.querySelector('[data-badge="wandert"]')
      const zielX = platz.current.getBoundingClientRect().left

      let p = 1
      let r = null
      if (gross && !immer) {
        r = gross.getBoundingClientRect()
        const mitteY = r.top + r.height / 2
        const oben = mitteY - gross.offsetHeight / 2
        const start = Math.min(oben + window.scrollY, START)
        p = grenzen((start - oben) / (start - OBEN + 40))
        if (ruhig) p = p > 0.5 ? 1 : 0
      }
      const eased = p * p * (3 - 2 * p)

      let groesse = ZIEL
      let x = zielX
      let y = OBEN
      let winkel = 0
      if (r && p < 1) {
        const b = gross.offsetWidth
        const m = new DOMMatrix(getComputedStyle(gross).transform)
        groesse = mischen(b, ZIEL, eased)
        x = mischen(r.left + r.width / 2 - b / 2, zielX, eased)
        y = mischen(r.top + r.height / 2 - b / 2, OBEN, eased)
        winkel = mischen((Math.atan2(m.b, m.a) * 180) / Math.PI, 0, eased)
      }

      if (gross) gross.style.visibility = p > 0 ? 'hidden' : ''
      el.style.visibility = p > 0 ? 'visible' : 'hidden'
      el.style.width = el.style.height = `${groesse}px`
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${winkel}deg)`
      // Kommt der Aufkleber in der Kopfzeile an, schiebt er den Schriftzug vor sich her
      const nah = grenzen((100 - y) / 60)
      const bedarf = Math.min(x + groesse + 8 - zielX, 130)
      const ruhe = PLATZ * eased
      platz.current.style.width = `${mischen(ruhe, Math.max(ruhe, bedarf), p < 1 ? nah : 0)}px`
    }
    const planen = () => { if (!bild) bild = requestAnimationFrame(stellen) }

    stellen()
    window.addEventListener('scroll', planen, { passive: true })
    window.addEventListener('resize', planen)
    const beobachter = new MutationObserver(planen)
    beobachter.observe(document.getElementById('root'), { childList: true, subtree: true })
    const spaeter = [100, 400, 900].map((ms) => setTimeout(planen, ms)) // nach Einblend-Animationen
    return () => {
      window.removeEventListener('scroll', planen)
      window.removeEventListener('resize', planen)
      beobachter.disconnect()
      spaeter.forEach(clearTimeout)
      cancelAnimationFrame(bild)
    }
  }, [pathname, immer, platz])

  return (
    <span ref={logo} aria-hidden="true" className="fixed left-0 top-0 z-[60] pointer-events-none invisible">
      <span className="grid place-items-center w-full h-full rounded-full bg-white ring-2 ring-sky shadow-lift">
        <Logo className="w-[96%] h-[96%]" />
      </span>
    </span>
  )
}
