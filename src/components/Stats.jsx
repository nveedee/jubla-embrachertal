import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { useCounterAnimation } from '../hooks/useCounterAnimation'

const stats = [
  { value: 30, suffix: '', label: 'Teilnehmer', emoji: '👧🏻', desc: 'aktive Mitglieder', color: '#2D3491', tilt: '-rotate-3' },
  { value: 17, suffix: '', label: 'Leitende', emoji: '🧭', desc: 'engagierte Leitpersonen', color: '#4A7C59', tilt: 'rotate-2' },
  { value: 20, suffix: '', label: 'Sommerlager', emoji: '⛺', desc: 'unvergessliche Erlebnisse', color: '#C8873A', tilt: '-rotate-2' },
  { value: 1, suffix: '', label: 'Lager pro Jahr', emoji: '🏆', desc: 'das grosse Sommerlager', color: '#E6007E', tilt: 'rotate-3' },
]

function StatItem({ stat, isVisible }) {
  const { count, start } = useCounterAnimation(stat.value, 2000)

  useEffect(() => {
    if (isVisible) start()
  }, [isVisible])

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.06, rotate: 0 }}
      className={`flex flex-col items-center text-center ${stat.tilt}`}
    >
      {/* farbiges rundes Badge mit der Zahl */}
      <div
        className="w-36 h-36 md:w-44 md:h-44 rounded-full flex flex-col items-center justify-center text-white border-[4px] border-jubla-dark/85 shadow-sticker-lg"
        style={{ backgroundColor: stat.color }}
      >
        <span className="text-3xl mb-0.5">{stat.emoji}</span>
        <span className="font-heading font-extrabold text-5xl md:text-6xl leading-none counter-value">
          {count}{stat.suffix}
        </span>
      </div>
      <div className="font-heading font-extrabold text-xl text-jubla-dark mt-4">
        {stat.label}
      </div>
      <div className="font-body font-medium text-sm text-jubla-dark/60 mt-0.5">
        {stat.desc}
      </div>
    </motion.div>
  )
}

export default function Stats() {
  const { ref, inView } = useInView({ threshold: 0.3 })

  return (
    <section id="stats" className="py-24 bg-jubla-sand relative overflow-hidden">
      {/* Deko-Sternchen */}
      <div className="absolute inset-0 pointer-events-none select-none text-earth/15">
        <span className="absolute top-10 left-[12%] text-5xl rotate-12">✦</span>
        <span className="absolute bottom-16 right-[14%] text-6xl -rotate-6">✦</span>
        <span className="absolute top-1/4 right-[8%] text-3xl">●</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-primary text-white font-heading font-bold text-sm px-4 py-1.5 rounded-full rotate-2 shadow-sticker mb-5">
            ✦ In Zahlen
          </span>
          <h2 className="font-heading font-extrabold text-4xl md:text-6xl text-primary leading-none">
            Das sind wir
          </h2>
        </motion.div>

        {/* bewusst unregelmässig, kein perfektes Grid */}
        <div className="flex flex-wrap justify-center items-start gap-x-10 gap-y-14">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <StatItem stat={stat} isVisible={inView} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
