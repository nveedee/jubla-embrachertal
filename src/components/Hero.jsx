import { Link } from 'react-router-dom'
import { Badge, Polaroid, Reveal } from './Scrapbook'

export default function Hero() {
  return (
    <section className="page-ruled pt-24 overflow-hidden">
      <div className="container-page grid lg:grid-cols-2 gap-14 items-center">
        <Reveal>
          <div className="flex items-center gap-4">
            <Badge className="w-36 h-36 sm:w-44 sm:h-44 -rotate-6 shrink-0" />
            <p className="font-hand font-bold text-3xl text-azure -rotate-3 leading-tight">Unser<br />Lagertagebuch</p>
          </div>
          <h1 className="text-6xl sm:text-8xl leading-[0.9] mt-6">
            Jubla<br /><span className="text-azure">Embrachertal</span>
          </h1>
          <p className="font-hand font-bold text-4xl text-azure -rotate-2 mt-4">Lebensfreu(n)de erleben.</p>
          <p className="text-lg max-w-md mt-4">
            Abenteuer, Freundschaften und unvergessliche Erlebnisse für Kinder und Jugendliche.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Link to="/anmeldung" className="btn-pink">Jetzt anmelden</Link>
            <Link to="/wer-sind-wir" className="btn-paper">Mehr erfahren</Link>
          </div>
        </Reveal>

        <div className="relative max-w-lg w-full mx-auto">
          <Polaroid src="/hero.jpg" alt="Lagerfeuer am Abend" caption="ab ans Feuer!" rotate={2} tape="pink" />
          <Polaroid
            src="/fotos/foto5.png" alt="Gruppe im Sommerlager" caption="wir im Lager"
            rotate={-6} tape="green" delay={0.2} className="w-1/2 mt-1 -ml-2 relative"
          />
          <Polaroid
            src="/fotos/foto9.png" alt="Lagerhaus im Sommerlager" caption="unser Zuhause auf Zeit"
            rotate={5} tape="blue" delay={0.35} className="w-1/2 absolute right-0 -bottom-6"
          />
        </div>
      </div>
      <div className="welt welt-hell mt-6" aria-hidden="true" />
    </section>
  )
}
