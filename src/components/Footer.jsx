import { Link } from 'react-router-dom'
import { FaInstagram } from 'react-icons/fa'
import { Badge } from './Scrapbook'

const navLinks = [
  ['Wer sind wir?', '/wer-sind-wir'], ['Lager', '/lager'], ['Gruppenstunde', '/gruppenstunde'],
  ['Bilder', '/bilder'], ['Team', '/team'], ['Kontakt', '/kontakt'], ['Anmeldung', '/anmeldung'],
]

export default function Footer() {
  return (
    <footer className="bg-ink text-paper pb-8">
      {/* Jubla-Welt: genau einmal, über die ganze Breite (nicht kacheln) */}
      <img src="/welt-dunkel.webp" alt="" width="2400" height="771" className="block w-full h-auto bg-paper -mb-px" />
      <div className="container-page grid gap-10 md:grid-cols-3 pt-4">
        <div>
          <Badge className="w-32 h-32 mb-4 -rotate-3" />
          <p className="font-title text-4xl">Jubla Embrachertal</p>
          <p className="font-hand text-2xl text-sky mt-1">Lebensfreu(n)de erleben.</p>
          <p className="text-paper/70 text-sm mt-3">
            Seit über 20 Jahren begleiten wir Kinder und Jugendliche im Embrachertal auf ihrem Weg zu Freunden fürs Leben.
          </p>
          <a
            href="https://www.instagram.com/jubla_embrachertal/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 font-hand text-2xl hover:text-sky"
          >
            <FaInstagram size={20} /> @jubla_embrachertal
          </a>
        </div>

        <ul className="font-hand text-2xl columns-2 md:justify-self-center">
          {navLinks.map(([label, to]) => (
            <li key={to}><Link to={to} className="hover:text-sky">{label}</Link></li>
          ))}
        </ul>

        <div className="text-sm space-y-2">
          <p>Embrach, Kanton Zürich</p>
          <p><a href="mailto:infos@jublaembrachertal.ch" className="underline hover:text-sky">infos@jublaembrachertal.ch</a></p>
          <p>Teil der <a href="https://www.jubla.ch/" target="_blank" rel="noopener noreferrer" className="underline hover:text-sky">Jubla Schweiz</a></p>
          <p><a href="/Datenschutz_Embrachertal.pdf" target="_blank" rel="noopener noreferrer" className="underline hover:text-sky">Datenschutzerklärung</a></p>
        </div>
      </div>
      <p className="container-page mt-10 text-xs text-paper/50">
        © {new Date().getFullYear()} Jubla Embrachertal. Alle Rechte vorbehalten. · Gemacht mit ♥ im Embrachertal
      </p>
    </footer>
  )
}
