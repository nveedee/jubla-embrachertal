import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { HiX, HiChevronLeft, HiChevronRight, HiZoomIn } from 'react-icons/hi'

// Fotos hier einfach nummerieren — foto1.png, foto2.png, usw.
const FOTO_COUNT = 12

const galleryItems = Array.from({ length: FOTO_COUNT }, (_, i) => ({
  id: i + 1,
  image: `foto${i + 1}.png`,
}))

// Highlight tiles (by 1-indexed photo id) span two columns/rows in the editorial grid
const HIGHLIGHT_IDS = [1, 9]
const TALL_IDS = [5, 11]

function tileClass(id) {
  if (HIGHLIGHT_IDS.includes(id)) return 'col-span-2 row-span-2'
  if (TALL_IDS.includes(id)) return 'row-span-2'
  return ''
}

function GalleryItem({ item, onClick, index, inView }) {
  const [hovered, setHovered] = useState(false)
  const [imgError, setImgError] = useState(false)

  if (imgError) return null

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ scale: 1.03, rotate: 0 }}
      className={`relative overflow-hidden rounded-3xl cursor-pointer group bg-white border-[3px] border-jubla-dark/80 shadow-sticker h-full min-h-[140px] ${tileClass(item.id)} ${item.id % 2 ? 'rotate-1' : '-rotate-1'}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(item.id)}
    >
      <img
        src={`/fotos/${item.image}`}
        alt={`Foto ${item.id}`}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        onError={() => setImgError(true)}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: hovered ? 1 : 0 }}
        className="absolute inset-0 bg-black/30 flex items-center justify-center"
      >
        <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
          <HiZoomIn size={18} className="text-primary" />
        </div>
      </motion.div>
    </motion.div>
  )
}

function Lightbox({ items, activeIndex, onClose, onPrev, onNext }) {
  const item = items[activeIndex]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative max-w-4xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={`/fotos/${item.image}`}
          alt={`Foto ${item.id}`}
          className="w-full max-h-[80vh] object-contain rounded-2xl"
        />

        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-jubla-light transition-colors"
        >
          <HiX size={18} />
        </button>
        <button
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors"
        >
          <HiChevronLeft size={18} />
        </button>
        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors"
        >
          <HiChevronRight size={18} />
        </button>

        <div className="text-center text-white/50 text-sm mt-4 font-body">
          {activeIndex + 1} / {items.length}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Gallery() {
  const { ref, inView } = useInView({ threshold: 0.1 })
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const openLightbox = (id) => {
    setLightboxIndex(galleryItems.findIndex(i => i.id === id))
  }
  const closeLightbox = () => setLightboxIndex(null)
  const prevItem = () => setLightboxIndex(i => (i - 1 + galleryItems.length) % galleryItems.length)
  const nextItem = () => setLightboxIndex(i => (i + 1) % galleryItems.length)

  return (
    <section id="galerie" className="py-24 bg-jubla-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-secondary text-white font-heading font-bold text-sm px-4 py-1.5 rounded-full -rotate-2 shadow-sticker mb-5">
            ✦ Eindrücke
          </span>
          <h2 className="font-heading font-extrabold text-4xl md:text-6xl text-primary leading-none mb-4">Galerie</h2>
          <p className="font-body font-semibold text-jubla-dark/70 text-lg max-w-2xl mx-auto">
            Einblicke in unsere unvergesslichen Momente – Lager, Ausflüge und gemeinsame Abenteuer.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[140px] md:auto-rows-[160px] gap-4">
          {galleryItems.map((item, i) => (
            <GalleryItem
              key={item.id}
              item={item}
              onClick={openLightbox}
              index={i}
              inView={inView}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10"
        >
          <p className="font-body text-jubla-gray text-sm mb-4">
            Folge uns auf Instagram für noch mehr Eindrücke
          </p>
          <a
            href="https://www.instagram.com/jubla_embrachertal/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Instagram öffnen
          </a>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            items={galleryItems}
            activeIndex={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevItem}
            onNext={nextItem}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
