import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  HiChevronRight, HiUserGroup, HiSun, HiPhotograph,
  HiUsers, HiMail,
} from 'react-icons/hi'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Countdown from '../components/Countdown'

const quickNavCards = [
  {
    to: '/wer-sind-wir',
    icon: HiUserGroup,
    emoji: '🏕️',
    title: 'Wer sind wir?',
    desc: 'Lerne uns und unsere Werte kennen',
    color: '#2D3491',
    shadow: 'shadow-sticker-blue',
    tilt: '-rotate-2',
  },
  {
    to: '/lager',
    icon: HiSun,
    emoji: '⛺',
    title: 'Sommerlager',
    desc: 'Zwei Wochen Abenteuer in den Bergen',
    color: '#C8873A',
    shadow: 'shadow-sticker-earth',
    tilt: 'rotate-2',
  },
  {
    to: '/bilder',
    icon: HiPhotograph,
    emoji: '📸',
    title: 'Bilder',
    desc: 'Einblicke in unsere unvergesslichen Momente',
    color: '#E6007E',
    shadow: 'shadow-sticker-pink',
    tilt: 'rotate-1',
  },
  {
    to: '/team',
    icon: HiUsers,
    emoji: '🧭',
    title: 'Team',
    desc: 'Die Menschen hinter der Jubla',
    color: '#4A7C59',
    shadow: 'shadow-sticker-green',
    tilt: '-rotate-1',
  },
  {
    to: '/kontakt',
    icon: HiMail,
    emoji: '✉️',
    title: 'Kontakt',
    desc: 'Fragen, Anmeldung, Infos',
    color: '#2D3491',
    shadow: 'shadow-sticker-blue',
    tilt: 'rotate-2',
  },
]

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <Countdown />

      {/* Schnellnavigation – farbige Waldgrün-Fläche mit schrägem Übergang */}
      <section className="relative bg-secondary clip-slant-both py-28 -mt-6 overflow-hidden">
        {/* Deko: Sternchen & Punkte, wie hingekritzelt */}
        <div className="absolute inset-0 pointer-events-none select-none text-white/10">
          <span className="absolute top-12 left-[8%] text-6xl rotate-12">✦</span>
          <span className="absolute top-1/3 right-[10%] text-4xl -rotate-6">✦</span>
          <span className="absolute bottom-16 left-[20%] text-5xl rotate-6">●</span>
          <span className="absolute bottom-24 right-[22%] text-3xl">✦</span>
          <span className="absolute top-1/2 left-[45%] text-2xl rotate-12">●</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block bg-earth text-white font-heading font-bold text-sm px-4 py-1.5 rounded-full -rotate-2 shadow-sticker mb-5">
              ✦ Entdecke uns
            </span>
            <h2 className="font-heading font-extrabold text-5xl md:text-7xl text-white leading-none mb-4">
              Los geht's!
            </h2>
            <p className="font-body font-semibold text-white/80 text-lg md:text-xl max-w-xl mx-auto">
              Finde schnell, was dich interessiert.
            </p>
          </motion.div>

          {/* bewusst leicht unregelmässig – nicht perfekt aligned */}
          <div className="flex flex-wrap justify-center gap-7">
            {quickNavCards.map((card, i) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.to}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  whileHover={{ scale: 1.04, rotate: 0 }}
                  className={`w-full sm:w-[300px] ${card.tilt}`}
                >
                  <Link to={card.to} className="block group">
                    <div
                      className={`relative bg-jubla-cream rounded-3xl p-7 border-[3px] ${card.shadow} overflow-hidden h-full`}
                      style={{ borderColor: card.color }}
                    >
                      {/* grosser Emoji-Sticker */}
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 text-3xl -rotate-3 border-[3px]"
                        style={{ backgroundColor: card.color + '1A', borderColor: card.color }}
                      >
                        {card.emoji}
                      </div>

                      <h3
                        className="font-heading font-extrabold text-2xl mb-1.5 leading-tight"
                        style={{ color: card.color }}
                      >
                        {card.title}
                      </h3>
                      <p className="font-body font-medium text-jubla-dark/70 text-base leading-relaxed">
                        {card.desc}
                      </p>

                      <div className="flex items-center gap-1.5 mt-5 font-heading font-bold" style={{ color: card.color }}>
                        <span>Mehr</span>
                        <HiChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
