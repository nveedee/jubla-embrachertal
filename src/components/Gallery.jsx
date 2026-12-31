import { useEffect, useState } from 'react'
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import { Polaroid } from './Scrapbook'
import { fotoUrl, ladeFotos } from '../api/fotos'

// Fotos hier einfach nummerieren — foto1.png, foto2.png, usw.
const FOTO_COUNT = 12
const feste = Array.from({ length: FOTO_COUNT }, (_, i) => `/fotos/foto${i + 1}.png`)
const rotations = [-3, 2, -1, 3, -2, 1]
const tapes = ['beige', 'pink', 'green', 'blue']

function Lightbox({ photos, index, onClose, onStep }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onStep(-1)
      if (e.key === 'ArrowRight') onStep(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onStep])

  const arrow = 'absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-paper text-ink grid place-items-center shadow-lift'

  return (
    <div role="dialog" aria-modal="true" aria-label="Foto" className="fixed inset-0 z-[100] bg-ink/90 flex items-center justify-center p-4" onClick={onClose}>
      <figure className="relative bg-white p-3 shadow-lift" onClick={(e) => e.stopPropagation()}>
        <img src={photos[index]} alt={`Foto ${index + 1}`} className="max-h-[75vh] max-w-full object-contain" />
        <figcaption className="font-hand text-2xl text-ink text-center pt-1">{index + 1} / {photos.length}</figcaption>
        <button onClick={onClose} aria-label="Schliessen" className="absolute -top-4 -right-2 w-11 h-11 rounded-full bg-marker text-white grid place-items-center shadow-lift"><HiX size={22} /></button>
        <button onClick={() => onStep(-1)} aria-label="Vorheriges Foto" className={`${arrow} left-1`}><HiChevronLeft size={24} /></button>
        <button onClick={() => onStep(1)} aria-label="Nächstes Foto" className={`${arrow} right-1`}><HiChevronRight size={24} /></button>
      </figure>
    </div>
  )
}

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const [neue, setNeue] = useState([])
  // Von Leitern hochgeladene Fotos zuerst; klappt das nicht, bleiben die festen
  useEffect(() => { ladeFotos().then(setNeue).catch(() => {}) }, [])
  const photos = [...neue.map((f) => fotoUrl(f.datei)), ...feste]
  const step = (d) => setIndex((i) => (i + d + photos.length) % photos.length)

  return (
    <section className="page-ruled py-20">
      <div className="container-page">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8">
          {photos.map((src, i) => (
            <button key={src} onClick={() => setIndex(i)} aria-label={`Foto ${i + 1} vergrössern`} className="block w-full mb-8 break-inside-avoid">
              <Polaroid src={src} caption={neue[i]?.titel || undefined} ratio="" rotate={rotations[i % rotations.length]} tape={tapes[i % tapes.length]} />
            </button>
          ))}
        </div>
        <div className="text-center mt-8">
          <p className="font-hand text-3xl mb-4">Folge uns auf Instagram für noch mehr Eindrücke</p>
          <a href="https://www.instagram.com/jubla_embrachertal/" target="_blank" rel="noopener noreferrer" className="btn-ink">Instagram öffnen</a>
        </div>
      </div>
      {index !== null && <Lightbox photos={photos} index={index} onClose={() => setIndex(null)} onStep={step} />}
    </section>
  )
}
