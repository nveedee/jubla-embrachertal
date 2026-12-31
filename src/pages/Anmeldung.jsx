import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiDownload, HiCalendar, HiUserGroup, HiCurrencyDollar, HiChevronRight } from 'react-icons/hi'
import { FaWhatsapp } from 'react-icons/fa'
import PageHeader from '../components/PageHeader'

const groups = [
  { name: 'Jublinis', age: '1. Kindergarten – 1. Klasse', note: 'Nach Absprache früher möglich', color: '#2D3491' },
  { name: 'Wildi Füchsli', age: '2. – 5. Klasse', note: 'Mädchengruppe', color: '#4A7C59' },
  { name: 'Kaugummischlangä', age: '2. – 5. Klasse', note: 'Jungsgruppe', color: '#E6007E' },
  { name: '15ner', age: '6. Klasse – 3. Oberstufe', note: '', color: '#C8873A' },
]

const infoTiles = [
  { icon: HiCalendar, label: '1× pro Monat', sub: '14:00 – 16:00 Uhr', color: '#2D3491', tilt: '-rotate-2' },
  { icon: HiCurrencyDollar, label: 'CHF 50.–', sub: 'Jahresbeitrag', color: '#4A7C59', tilt: 'rotate-2' },
  { icon: HiUserGroup, label: 'Alle willkommen', sub: 'Kein Glauben nötig', color: '#C8873A', tilt: '-rotate-2' },
]

export default function Anmeldung() {
  return (
    <main>
      <PageHeader
        title="Anmeldung"
        subtitle="Jetzt anmelden und Teil der Jubla Embrachertal werden!"
        waveFill="#F5F0E8"
        accent="#4A7C59"
      />

      <section className="py-24 bg-jubla-cream relative overflow-hidden">
        {/* Deko-Sternchen */}
        <div className="absolute inset-0 pointer-events-none select-none text-earth/15">
          <span className="absolute top-16 left-[8%] text-5xl rotate-12">✦</span>
          <span className="absolute bottom-24 right-[10%] text-6xl -rotate-6">✦</span>
          <span className="absolute top-1/2 right-[16%] text-3xl">●</span>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">

          {/* Gruppenstunde */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl border-[3px] border-jubla-dark/85 shadow-sticker-lg overflow-hidden -rotate-1"
          >
            {/* Header */}
            <div className="bg-primary p-8 text-white relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none select-none text-white/10">
                <span className="absolute top-4 right-6 text-5xl rotate-12">✦</span>
                <span className="absolute bottom-3 right-24 text-3xl -rotate-6">●</span>
              </div>
              <div className="relative z-10">
                <span className="inline-block bg-earth text-white font-heading font-bold text-xs px-3 py-1 rounded-full -rotate-2 shadow-sticker mb-3">
                  Ganzjährig
                </span>
                <h2 className="font-heading font-extrabold text-3xl md:text-4xl leading-none">Anmeldung Gruppenstunde</h2>
                <p className="font-body font-semibold text-white/80 mt-3">Einmal im Monat gemeinsam spielen, lachen und neue Freunde finden.</p>
              </div>
            </div>

            <div className="p-8">
              {/* Info-Kacheln */}
              <div className="flex flex-wrap justify-center gap-4 mb-10">
                {infoTiles.map((tile) => {
                  const Icon = tile.icon
                  return (
                    <div
                      key={tile.label}
                      className={`flex-1 min-w-[140px] rounded-2xl p-4 text-center bg-white border-[3px] ${tile.tilt}`}
                      style={{ borderColor: tile.color, boxShadow: `5px 5px 0px ${tile.color}` }}
                    >
                      <Icon className="mx-auto mb-2" size={24} style={{ color: tile.color }} />
                      <p className="font-heading font-extrabold text-jubla-dark text-sm">{tile.label}</p>
                      {tile.sub && <p className="font-body font-medium text-jubla-dark/60 text-xs mt-0.5">{tile.sub}</p>}
                    </div>
                  )
                })}
              </div>

              {/* Gruppen */}
              <h3 className="font-heading font-extrabold text-2xl text-primary mb-5">✦ Unsere Gruppen</h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {groups.map((g, i) => (
                  <div
                    key={g.name}
                    className={`flex items-start gap-3 bg-white rounded-2xl p-4 border-[3px] ${i % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}
                    style={{ borderColor: g.color, boxShadow: `5px 5px 0px ${g.color}` }}
                  >
                    <div className="w-3 h-3 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: g.color }} />
                    <div>
                      <p className="font-heading font-extrabold text-jubla-dark text-base">{g.name}</p>
                      <p className="font-body font-medium text-jubla-dark/70 text-sm">{g.age}</p>
                      {g.note && <p className="font-body text-jubla-dark/50 text-xs italic">{g.note}</p>}
                    </div>
                  </div>
                ))}
              </div>

              {/* How to register */}
              <h3 className="font-heading font-extrabold text-2xl text-primary mb-5">✦ So meldest du dich an</h3>
              <ol className="space-y-4 font-body font-semibold text-jubla-dark/80 mb-8">
                {[
                  'Lade das Anmeldeformular als PDF herunter',
                  'Fülle es vollständig aus und unterschreibe es',
                  'Sende es per WhatsApp an Jil, Noel oder Linus',
                ].map((step, i) => {
                  const stepColors = ['#2D3491', '#4A7C59', '#C8873A']
                  return (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className="flex-shrink-0 w-7 h-7 text-white rounded-full flex items-center justify-center text-sm font-heading font-extrabold mt-0.5 -rotate-3"
                        style={{ backgroundColor: stepColors[i] }}
                      >
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  )
                })}
              </ol>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <motion.a
                  href="/Anmeldung-Gruppenstunde-Stand-2026-Google-Docs.pdf"
                  download
                  whileHover={{ scale: 1.05, rotate: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-heading font-bold text-lg px-6 py-4 rounded-full transition-all duration-200 shadow-sticker"
                >
                  <HiDownload size={20} />
                  Formular herunterladen
                </motion.a>
                <motion.a
                  href="https://wa.me/41794513581"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, rotate: 1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-heading font-bold text-lg px-6 py-4 rounded-full transition-all duration-200 shadow-sticker"
                >
                  <FaWhatsapp size={20} />
                  WhatsApp Jil / Noel / Linus
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Sommerlager teaser */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-earth rounded-3xl border-[3px] border-jubla-dark/85 shadow-sticker-lg overflow-hidden rotate-1"
          >
            <div className="p-8 flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none select-none text-white/10">
                <span className="absolute top-4 right-8 text-5xl rotate-12">⛺</span>
              </div>
              <div className="flex-1 relative z-10">
                <span className="inline-block bg-white text-earth font-heading font-bold text-xs px-3 py-1 rounded-full -rotate-2 shadow-sticker mb-3">
                  11. – 18. Juli 2026
                </span>
                <h2 className="font-heading font-extrabold text-2xl md:text-3xl text-white leading-none">Anmeldung Sommerlager 2026</h2>
                <p className="font-body font-semibold text-white/90 mt-3 text-sm leading-relaxed">
                  Sedrun, Graubünden – Ustria Planatsch. Anmeldeschluss 20. Juni 2026.
                </p>
              </div>
              <Link to="/lager" className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 bg-white text-earth-dark font-heading font-bold text-lg px-6 py-4 rounded-full transition-all duration-200 shadow-sticker whitespace-nowrap"
                >
                  Zur Sola-Anmeldung
                  <HiChevronRight size={18} />
                </motion.div>
              </Link>
            </div>
          </motion.div>

        </div>
      </section>
    </main>
  )
}
