import { useRef, useState, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import teamData from '../data/team.json'

const FernandoGame = lazy(() => import('./FernandoGame'))

const groups = ['Scharleitung', 'Leiterinnen & Leiter', 'Präses']

// Triple-click/tap easter egg: 3 clicks within this window opens the minigame
const EASTER_EGG_NAME = 'Fernando Fleischli'
const EASTER_EGG_WINDOW_MS = 600
const EASTER_EGG_CLICKS = 3

function TeamCard({ member, index, inView }) {
  const [imgError, setImgError] = useState(false)
  const [gameOpen, setGameOpen] = useState(false)
  const clickTimestamps = useRef([])
  const initials = member.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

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
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.06, duration: 0.5 }}
      whileHover={{ y: -6, rotate: 0, scale: 1.03 }}
      onClick={handleClick}
      className={`bg-white rounded-3xl p-5 border-[3px] border-jubla-dark/80 shadow-sticker transition-all duration-300 text-center group ${index % 2 === 0 ? '-rotate-2' : 'rotate-2'}`}
    >
      <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-4 ring-[3px] ring-accent/50 group-hover:ring-accent group-hover:-rotate-3 transition-all duration-300">
        {!imgError ? (
          <img
            src={`/${member.image}`}
            alt={member.name}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-jubla">
            <span className="font-heading font-bold text-white text-2xl">{initials}</span>
          </div>
        )}
      </div>

      <h3 className="font-heading font-bold text-jubla-dark text-sm leading-snug">
        {member.name}
      </h3>
      <p className="font-body text-xs text-secondary mt-1 leading-snug">
        {member.role}
      </p>

      {gameOpen && (
        <Suspense fallback={null}>
          <FernandoGame onClose={() => setGameOpen(false)} />
        </Suspense>
      )}
    </motion.div>
  )
}

export default function Team() {
  const { ref, inView } = useInView({ threshold: 0.05 })

  return (
    <section id="team" className="py-24 bg-jubla-light relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-accent text-white font-heading font-bold text-sm px-4 py-1.5 rounded-full rotate-2 shadow-sticker mb-5">
            ✦ Das Team
          </span>
          <h2 className="font-heading font-extrabold text-4xl md:text-6xl text-primary leading-none mb-4">Leitungsteam</h2>
          <p className="font-body font-semibold text-jubla-dark/70 text-lg max-w-2xl mx-auto">
            Engagierte und ausgebildete Leitende sorgen für unvergessliche Erlebnisse
            und eine sichere Umgebung.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-14 rounded-3xl overflow-hidden border-[4px] border-primary shadow-sticker-lg relative -rotate-1"
        >
          <img
            src="/Gruppenfoto.jpeg"
            alt="Gruppenfoto Leitungsteam"
            className="w-full object-cover max-h-[560px]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent pt-12 pb-4 px-6">
            <p className="font-body text-white/80 text-sm">Das Leitungsteam der Jubla Embrachertal</p>
          </div>
        </motion.div>

        {groups.map((group, groupIndex) => {
          const members = teamData.filter(m => m.group === group)
          if (!members.length) return null
          return (
            <div key={group}>
              <div className="mb-12">
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5 }}
                  className="font-heading font-bold text-base text-primary mb-6 pb-2 border-b border-primary/20 uppercase tracking-wide"
                >
                  {group}
                </motion.h3>
                <div className={`grid gap-4 ${
                  group === 'Scharleitung'
                    ? 'grid-cols-2 sm:grid-cols-5'
                    : group === 'Präses'
                    ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'
                    : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'
                }`}>
                  {members.map((member, i) => (
                    <TeamCard key={member.id} member={member} index={i} inView={inView} />
                  ))}
                </div>
              </div>

              {group === 'Scharleitung' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="grid grid-cols-3 gap-3 mb-12 h-28 md:h-36"
                >
                  <div className="rounded-2xl overflow-hidden">
                    <img src="/fotos/foto9.png" alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="rounded-2xl overflow-hidden">
                    <img src="/fotos/foto1.png" alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="rounded-2xl overflow-hidden">
                    <img src="/fotos/foto11.png" alt="" className="w-full h-full object-cover" />
                  </div>
                </motion.div>
              )}
            </div>
          )
        })}

      </div>
    </section>
  )
}
