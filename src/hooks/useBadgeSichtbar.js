// Das Logo soll nie doppelt zu sehen sein: Solange ein grosser Aufkleber (Badge)
// im Bild ist, macht das kleine Logo in der Kopfzeile Pause.
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'

const HEADER = 64 // Höhe der Kopfzeile in px
let sichtbare = 0
const hoerer = new Set()

function melde(delta) {
  sichtbare += delta
  hoerer.forEach((f) => f())
}

const abonniere = (f) => {
  hoerer.add(f)
  return () => hoerer.delete(f)
}

/** Für die Kopfzeile: Ist gerade irgendwo ein grosses Logo zu sehen? */
export const useBadgeSichtbar = () => useSyncExternalStore(abonniere, () => sichtbare > 0)

/** Für den Badge: meldet, ob er selbst gerade im Bild ist. */
export function useMeldeSichtbarkeit() {
  const ref = useRef(null)
  const [imBild, setImBild] = useState(false)

  useLayoutEffect(() => {
    // sofort messen, damit beim Laden nichts aufblitzt
    const { top, bottom } = ref.current.getBoundingClientRect()
    setImBild(bottom > HEADER && top < window.innerHeight)
    const observer = new IntersectionObserver(
      ([eintrag]) => setImBild(eintrag.isIntersecting),
      { rootMargin: `-${HEADER}px 0px 0px 0px` },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (!imBild) return
    melde(1)
    return () => melde(-1)
  }, [imBild])

  return ref
}
