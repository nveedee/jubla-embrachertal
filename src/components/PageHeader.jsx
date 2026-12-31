import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

/**
 * Shared page-header shell: breadcrumb, title, wave divider.
 * `image` gives each section page its own visual identity while keeping
 * the same structural language (wave + dotted texture as fallback).
 */
export default function PageHeader({
  title,
  subtitle,
  waveFill = '#F5F0E8',
  image,
  imagePosition = 'center',
  accent = '#2D3491',
  align = 'center',
}) {
  const isLeft = align === 'left'

  return (
    <div className="relative overflow-hidden" style={{ minHeight: image ? '360px' : '280px' }}>
      <div className="absolute inset-0" style={{ backgroundColor: accent }} />

      {image ? (
        <>
          <img
            src={image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: imagePosition }}
          />
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(180deg, ${accent}CC 0%, ${accent}99 45%, ${accent}E6 100%)` }}
          />
        </>
      ) : (
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        />
      )}

      <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none" />

      {/* faint emblem watermark for quiet Jubla presence */}
      <img
        src="/logo.png"
        alt=""
        aria-hidden="true"
        className="absolute -bottom-6 right-4 md:right-10 opacity-[0.08] w-40 h-40 object-cover pointer-events-none select-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`relative z-10 flex flex-col px-4 pb-14 ${image ? 'pt-32 md:pt-36' : 'pt-28'} ${
          isLeft
            ? 'items-start text-left max-w-5xl mx-auto w-full'
            : 'items-center text-center'
        }`}
      >
        <div className="flex items-center gap-2 text-white/60 text-sm font-body mb-4">
          <Link to="/" className="hover:text-white transition-colors duration-200">
            Home
          </Link>
          <span>/</span>
          <span className="text-white">{title}</span>
        </div>

        <h1 className="font-heading font-black text-4xl md:text-5xl text-white mb-2">
          {title}
        </h1>
        {subtitle && (
          <p className={`font-body text-white/80 text-lg mt-2 ${isLeft ? 'max-w-lg' : 'max-w-xl'}`}>
            {subtitle}
          </p>
        )}
      </motion.div>

      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ transform: 'translateZ(0)' }}
      >
        <svg
          viewBox="0 0 1440 60"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
          style={{ display: 'block', verticalAlign: 'bottom', overflow: 'visible' }}
        >
          {/*
            Visible curve (M0,30 … 1440,30) is untouched. Only the invisible
            flat base below it is extended a few viewBox units past y=60 —
            with overflow:visible this bleeds a couple of CSS px past the
            SVG's own fractional-height box, so sub-pixel rounding of that
            box can never expose a gap: there is always more same-colour
            fill available right up to (and slightly past) the real edge.
          */}
          <path
            d="M0,30 Q360,60 720,30 Q1080,0 1440,30 L1440,68 L0,68 Z"
            fill={waveFill}
          />
        </svg>
      </div>
    </div>
  )
}
