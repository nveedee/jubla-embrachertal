import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import {
  HiUserGroup, HiHand, HiHeart, HiSparkles, HiGlobe
} from 'react-icons/hi'
import principles from '../data/principles.json'

const iconMap = {
  users: HiUserGroup,
  vote: HiHand,
  heart: HiHeart,
  sparkles: HiSparkles,
  mountain: HiGlobe,
}

export default function Principles() {
  const { ref, inView } = useInView({ threshold: 0.1 })

  const tilts = ['-rotate-2', 'rotate-2', '-rotate-1', 'rotate-2', '-rotate-2']

  return (
    <section className="py-24 bg-jubla-cream relative overflow-hidden">
      {/* Deko-Sternchen */}
      <div className="absolute inset-0 pointer-events-none select-none text-earth/15">
        <span className="absolute top-12 left-[8%] text-5xl rotate-12">✦</span>
        <span className="absolute bottom-20 right-[10%] text-6xl -rotate-6">✦</span>
        <span className="absolute top-1/3 right-[16%] text-3xl">●</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-secondary text-white font-heading font-bold text-sm px-4 py-1.5 rounded-full -rotate-2 shadow-sticker mb-5">
            ✦ Was uns ausmacht
          </span>
          <h2 className="font-heading font-extrabold text-4xl md:text-6xl text-primary leading-none mb-4">
            Die fünf Grundsätze
          </h2>
          <p className="font-body font-semibold text-jubla-dark/70 text-lg max-w-2xl mx-auto">
            Diese Werte prägen unser Miteinander und geben unserer Arbeit Sinn und Richtung.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {principles.map((p, i) => {
            const Icon = iconMap[p.icon] || HiHeart
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6, ease: 'easeOut' }}
                whileHover={{ y: -8, scale: 1.03, rotate: 0 }}
                className={`relative bg-white rounded-3xl p-6 w-full sm:w-[220px] border-[3px] cursor-default overflow-hidden ${tilts[i % tilts.length]}`}
                style={{ borderColor: p.color, boxShadow: `6px 6px 0px ${p.color}` }}
              >
                {/* Number badge */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center border-2"
                  style={{ background: p.bgColor, borderColor: p.color }}>
                  <span className="font-heading font-extrabold text-sm" style={{ color: p.color }}>{p.id}</span>
                </div>

                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 -rotate-3 border-[3px]"
                  style={{ background: p.bgColor, borderColor: p.color }}
                >
                  <Icon size={28} style={{ color: p.color }} />
                </div>

                {/* Content */}
                <h3 className="font-heading font-extrabold text-xl mb-2" style={{ color: p.color }}>
                  {p.title}
                </h3>
                <p className="font-body font-medium text-sm text-jubla-dark/70 leading-relaxed">
                  {p.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
