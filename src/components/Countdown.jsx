import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const LAGER_DATE = new Date('2027-07-10T08:00:00')

function getTimeLeft() {
  const now = new Date()
  const diff = LAGER_DATE - now
  if (diff <= 0) return null
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function CountdownUnit({ value, label, delay, color, tilt }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`flex flex-col items-center ${tilt}`}
    >
      <div className="w-20 h-20 md:w-28 md:h-28 rounded-3xl flex items-center justify-center bg-jubla-cream border-[4px] border-jubla-dark/85 shadow-sticker-lg">
        <motion.span
          key={value}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="font-heading font-extrabold text-3xl md:text-5xl tabular-nums"
          style={{ color }}
        >
          {String(value).padStart(2, '0')}
        </motion.span>
      </div>
      <span className="font-heading font-bold text-xs md:text-sm text-white/80 mt-3 uppercase tracking-widest">
        {label}
      </span>
    </motion.div>
  )
}

function Separator() {
  return (
    <motion.span
      animate={{ opacity: [1, 0.2, 1] }}
      transition={{ duration: 1, repeat: Infinity }}
      className="font-heading font-extrabold text-4xl text-white/40 mb-6 hidden sm:block"
    >
      :
    </motion.span>
  )
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft())
  const { ref, inView } = useInView({ threshold: 0.2 })

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(timer)
  }, [])

  if (!timeLeft) {
    return (
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading font-extrabold text-4xl text-white">
            Das Sommerlager läuft gerade! ⛺
          </h2>
          <p className="font-body font-semibold text-white/80 mt-2">
            Wir sind im Lager – bis bald!
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 md:py-28 bg-primary clip-slant-both -mt-6 relative overflow-hidden">
      {/* Deko */}
      <div className="absolute inset-0 pointer-events-none select-none text-white/10">
        <span className="absolute top-14 right-[12%] text-6xl rotate-12">✦</span>
        <span className="absolute bottom-20 left-[10%] text-5xl -rotate-6">✦</span>
        <span className="absolute top-1/2 left-[18%] text-3xl">●</span>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 bg-earth text-white rounded-full px-5 py-2 text-sm font-heading font-bold -rotate-2 shadow-sticker mb-5">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            Sommerlager 2027
          </span>
          <h2 className="font-heading font-extrabold text-4xl md:text-6xl text-white leading-none mb-3">
            Noch so lange bis zum Lager!
          </h2>
          <p className="font-body font-semibold text-white/80 text-lg">
            10. – 17. Juli 2027 · Ort wird noch bekannt gegeben
          </p>
        </motion.div>

        <div className="flex items-center justify-center gap-3 md:gap-6 flex-wrap">
          <CountdownUnit value={timeLeft.days}    label="Tage"     delay={0.1} color="#2D3491" tilt="-rotate-3" />
          <Separator />
          <CountdownUnit value={timeLeft.hours}   label="Stunden"  delay={0.2} color="#4A7C59" tilt="rotate-2" />
          <Separator />
          <CountdownUnit value={timeLeft.minutes} label="Minuten"  delay={0.3} color="#C8873A" tilt="-rotate-2" />
          <Separator />
          <CountdownUnit value={timeLeft.seconds} label="Sekunden" delay={0.4} color="#E6007E" tilt="rotate-3" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-14"
        >
          <p className="font-body font-semibold text-white/80 mb-4">
            Noch nicht angemeldet?
          </p>
          <Link
            to="/lager"
            className="inline-flex items-center gap-2 bg-earth hover:bg-earth-dark text-white font-heading font-bold text-lg px-8 py-4 rounded-full shadow-sticker transition-all duration-200 hover:scale-105 hover:-rotate-1"
          >
            Jetzt zum Sommerlager anmelden →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
