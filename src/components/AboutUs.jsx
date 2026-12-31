import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { HiChevronRight } from 'react-icons/hi'

const highlights = [
  { text: 'Freunde fürs Leben', color: '#2D3491' },
  { text: 'Abenteuer', color: '#4A7C59' },
  { text: 'Gemeinschaft', color: '#E6007E' },
  { text: 'Persönlich wachsen', color: '#C8873A' },
]

export default function AboutUs() {
  const navigate = useNavigate()
  const { ref, inView } = useInView({ threshold: 0.15 })

  return (
    <section id="ueber-uns" className="py-24 bg-jubla-light relative overflow-hidden">
      <div className="absolute top-10 right-0 w-96 h-96 bg-secondary/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-primary/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block bg-earth text-white font-heading font-bold text-sm px-4 py-1.5 rounded-full -rotate-2 shadow-sticker mb-4">
              ✦ Über uns
            </span>
            <h2 className="font-heading font-extrabold text-4xl md:text-6xl text-primary leading-none mb-6">
              Mehr als ein{' '}
              <span className="text-accent">Verein</span>
            </h2>
            <p className="font-body text-jubla-gray text-lg leading-relaxed mb-6">
              Die Jubla Embrachertal ist ein Ort, wo{' '}
              <strong className="text-primary">Lebensfreu(n)de</strong> entsteht.
              Seit über 20 Jahren begleiten wir Kinder und Jugendliche auf ihrem Weg –
              mit <strong className="text-secondary">Abenteuer</strong>, Kreativität
              und echter <strong className="text-primary">Gemeinschaft</strong>.
            </p>
            <p className="font-body text-jubla-gray text-lg leading-relaxed mb-8">
              Bei uns entstehen <strong className="text-secondary">Freunde fürs Leben</strong>.
              Durch hochwertige Freizeitgestaltung, spannende Lager und gemeinsame
              Erlebnisse wachsen Kinder zu selbstständigen, empathischen Menschen heran.
            </p>

            <div className="flex flex-wrap gap-2.5 mb-8">
              {highlights.map((h, i) => (
                <motion.span
                  key={h.text}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.08 * i + 0.3, duration: 0.4 }}
                  className="font-body font-medium text-sm px-4 py-2 rounded-full"
                  style={{ backgroundColor: h.color + '14', color: h.color }}
                >
                  {h.text}
                </motion.span>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/gruppenstunde')}
              className="btn-primary"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
            >
              Mach mit!
              <HiChevronRight />
            </motion.button>
          </motion.div>

          {/* Right: Gruppenfoto */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative rotate-2"
          >
            <div className="rounded-3xl overflow-hidden border-[4px] border-primary shadow-sticker-lg relative">
              <img
                src="/Gruppenfoto.jpeg"
                alt="Jubla Embrachertal Team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent pt-10 pb-4 px-5 flex items-center gap-5">
                <div>
                  <div className="font-heading font-bold text-xl text-white leading-none">30+</div>
                  <div className="font-body text-xs text-white/70 mt-0.5">Mitglieder</div>
                </div>
                <div className="w-px h-8 bg-white/25" />
                <div>
                  <div className="font-heading font-bold text-xl text-white leading-none">20+</div>
                  <div className="font-body text-xs text-white/70 mt-0.5">Jahre Jubla</div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
