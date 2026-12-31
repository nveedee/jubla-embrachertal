import { Link } from 'react-router-dom'
import { Paper, Polaroid, Stamp } from './Scrapbook'

const highlights = ['Freunde fürs Leben', 'Abenteuer', 'Gemeinschaft', 'Persönlich wachsen']

export default function AboutUs() {
  return (
    <section className="page-ruled py-20">
      <div className="container-page grid lg:grid-cols-2 gap-12 items-start">
        <Paper tape="beige" rotate={-1}>
          <h2 className="text-5xl mb-5">Mehr als ein <span className="highlight">Verein</span></h2>
          <p className="text-lg leading-relaxed mb-4">
            Die Jubla Embrachertal ist ein Ort, wo <strong className="text-ink">Lebensfreu(n)de</strong> entsteht.
            Seit über 20 Jahren begleiten wir Kinder und Jugendliche auf ihrem Weg –
            mit Abenteuer, Kreativität und echter Gemeinschaft.
          </p>
          <p className="text-lg leading-relaxed">
            Bei uns entstehen <strong className="text-ink">Freunde fürs Leben</strong>.
            Durch hochwertige Freizeitgestaltung, spannende Lager und gemeinsame
            Erlebnisse wachsen Kinder zu selbstständigen, empathischen Menschen heran.
          </p>
          <div className="flex flex-wrap gap-3 my-7">
            {highlights.map((h) => <Stamp key={h} className="!text-lg">{h}</Stamp>)}
          </div>
          <Link to="/gruppenstunde" className="btn-ink">Mach mit!</Link>
        </Paper>
        <Polaroid
          src="/Gruppenfoto.jpeg" alt="Jubla Embrachertal Team" caption="30+ Mitglieder · 20+ Jahre Jubla"
          rotate={2} tape="green"
        />
      </div>
    </section>
  )
}
