import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import WanderLogo from './WanderLogo'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Wer sind wir?', to: '/wer-sind-wir' },
  { label: 'Lager', to: '/lager' },
  { label: 'Gruppenstunde', to: '/gruppenstunde' },
  { label: 'Bilder', to: '/bilder' },
  { label: 'Team', to: '/team' },
  { label: 'Kontakt', to: '/kontakt' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const logoPlatz = useRef(null)

  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <>
    <nav className="fixed top-0 inset-x-0 z-50 bg-ink shadow-zettel border-b-4 border-sky">
      <div className="container-page h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center">
          <span ref={logoPlatz} className="block h-12 shrink-0" />
          <span className="font-title text-xl min-[360px]:text-2xl text-white leading-none">Jubla<br className="sm:hidden" /> Embrachertal</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={pathname === link.to ? 'page' : undefined}
              className={`font-hand text-2xl font-bold px-3 py-0.5 transition-transform hover:-rotate-3 ${
                pathname === link.to ? 'bg-sky text-ink -rotate-2' : 'text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Menü schliessen' : 'Menü öffnen'}
          aria-expanded={menuOpen}
          className="lg:hidden p-2 text-white"
        >
          {menuOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden page-ruled h-[calc(100dvh-4rem)] overflow-y-auto px-8 py-8">
          <p className="font-hand text-2xl text-marker mb-4">Inhaltsverzeichnis</p>
          {navLinks.map((link, i) => (
            <Link key={link.to} to={link.to} className="flex items-baseline gap-3 py-2 font-title text-3xl text-ink">
              <span>{link.label}</span>
              <span className="flex-1 border-b-2 border-dotted border-ink/30" />
              <span className="font-hand text-2xl">S. {i + 1}</span>
            </Link>
          ))}
        </div>
      )}
    </nav>
    {/* nach der Kopfzeile, damit ihr Platz schon da ist. Bei offenem Menü gleich oben zeigen. */}
    <WanderLogo platz={logoPlatz} immer={menuOpen} />
    </>
  )
}
