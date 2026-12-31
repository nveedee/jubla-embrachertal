import { useRef, useState, lazy, Suspense } from 'react'
import { Heading, Polaroid, Reveal, Tape } from './Scrapbook'
import teamData from '../data/team.json'

const FernandoGame = lazy(() => import('./FernandoGame'))

const groups = ['Scharleitung', 'Leiterinnen & Leiter', 'Präses']

// Triple-click/tap easter egg: 3 clicks within this window opens the minigame
const EASTER_EGG_NAME = 'Fernando Fleischli'
const EASTER_EGG_WINDOW_MS = 600
const EASTER_EGG_CLICKS = 3

function TeamCard({ member, index }) {
  const [imgError, setImgError] = useState(false)
  const [gameOpen, setGameOpen] = useState(false)
  const clickTimestamps = useRef([])
  const initials = member.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()

  const handleClick = () => {
    if (member.name !== EASTER_EGG_NAME) return
    const now = Date.now()
    const recent = clickTimestamps.current.filter((t) => now - t < EASTER_EGG_WINDOW_MS)
    recent.push(now)
    clickTimestamps.current = recent
    if (recent.length >= EASTER_EGG_CLICKS) {
      clickTimestamps.current = []
      setGameOpen(true)
    }
  }

  return (
    <>
      <Reveal rotate={index % 2 ? 2 : -2} delay={(index % 4) * 0.06}>
        <figure onClick={handleClick} className="relative h-full bg-white p-3 shadow-zettel transition-shadow hover:shadow-lift text-center select-none">
          {index % 3 === 0 && <Tape />}
          {imgError ? (
            <div className="w-full aspect-square bg-sky grid place-items-center font-title text-5xl text-ink">{initials}</div>
          ) : (
            <img src={`/${member.image}`} alt={member.name} onError={() => setImgError(true)} className="w-full aspect-square object-cover" />
          )}
          <figcaption className="pt-2">
            <span className="block font-title text-2xl text-ink leading-tight">{member.name}</span>
            <span className="block font-hand text-xl leading-tight">{member.role}</span>
          </figcaption>
        </figure>
      </Reveal>
      {/* ausserhalb der gedrehten Karte, damit das Spiel nicht mitkippt */}
      {gameOpen && (
        <Suspense fallback={null}>
          <FernandoGame onClose={() => setGameOpen(false)} />
        </Suspense>
      )}
    </>
  )
}

export default function Team() {
  return (
    <section className="page-ruled py-20">
      <div className="container-page">
        <Heading center note="Engagierte und ausgebildete Leitende sorgen für unvergessliche Erlebnisse und eine sichere Umgebung.">Leitungsteam</Heading>
        <Polaroid
          src="/Gruppenfoto.jpeg" alt="Gruppenfoto Leitungsteam" caption="Das Leitungsteam der Jubla Embrachertal"
          rotate={-1} tape="pink" ratio="max-h-[560px]" className="mb-16"
        />
        {groups.map((group) => (
          <div key={group} className="mb-16">
            <h3 className="text-4xl mb-8"><span className="highlight px-1">{group}</span></h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {teamData.filter((m) => m.group === group).map((member, i) => (
                <TeamCard key={member.id} member={member} index={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
