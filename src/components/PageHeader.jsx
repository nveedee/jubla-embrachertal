import { Link } from 'react-router-dom'
import { Badge, Polaroid, Reveal } from './Scrapbook'

/** Aufgeschlagene Tagebuchseite als Kopf jeder Unterseite. */
export default function PageHeader({ title, subtitle, image, imagePosition = 'center' }) {
  return (
    <header className="page-blue torn pt-28 pb-16">
      <div className={`container-page grid gap-10 items-center ${image ? 'md:grid-cols-[1.2fr_1fr]' : ''}`}>
        <Reveal rotate={-1}>
          <div className="relative bg-paper shadow-zettel p-7 sm:p-10 max-w-2xl">
            <Badge className="absolute -top-9 -right-3 w-24 h-24 sm:w-32 sm:h-32 rotate-6" />
            <Link to="/" className="block pr-20 font-hand text-xl text-marker hover:underline">← zurück zur ersten Seite</Link>
            <h1 className="text-5xl sm:text-7xl leading-none mt-2 break-words">{title}</h1>
            {subtitle && <p className="font-hand text-3xl text-pencil mt-3 leading-tight">{subtitle}</p>}
          </div>
        </Reveal>
        {image && (
          <Polaroid src={image} position={imagePosition} rotate={3} tape="beige" className="max-w-sm w-full mx-auto" />
        )}
      </div>
    </header>
  )
}
