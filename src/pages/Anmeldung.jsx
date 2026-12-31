import { Link } from 'react-router-dom'
import { HiDownload } from 'react-icons/hi'
import { FaWhatsapp } from 'react-icons/fa'
import PageHeader from '../components/PageHeader'
import { Paper, Steps } from '../components/Scrapbook'

const groups = [
  { name: 'Jublinis', age: '1. Kindergarten – 1. Klasse', note: 'Nach Absprache früher möglich' },
  { name: 'Wildi Füchsli', age: '2. – 5. Klasse', note: 'Mädchengruppe' },
  { name: 'Kaugummischlangä', age: '2. – 5. Klasse', note: 'Jungsgruppe' },
  { name: '15ner', age: '6. Klasse – 3. Oberstufe', note: '' },
]

export default function Anmeldung() {
  return (
    <main>
      <PageHeader title="Anmeldung" subtitle="Jetzt anmelden und Teil der Jubla Embrachertal werden!" />

      <section className="page-ruled py-20">
        <div className="container-page !max-w-4xl space-y-14">
          <Paper tape="beige" rotate={-1} className="page-ruled">
            <p className="font-hand text-2xl text-marker">Ganzjährig</p>
            <h2 className="text-4xl sm:text-5xl mb-2">Anmeldung Gruppenstunde</h2>
            <p className="mb-5">Einmal im Monat gemeinsam spielen, lachen und neue Freunde finden.</p>
            <p className="font-hand text-3xl text-ink mb-8">1× pro Monat, 14:00 – 16:00 Uhr · CHF 50.– Jahresbeitrag · Alle willkommen, kein Glauben nötig</p>

            <h3 className="text-3xl mb-3">Unsere Gruppen</h3>
            <ul className="mb-8">
              {groups.map((g) => (
                <li key={g.name} className="flex flex-wrap items-baseline gap-x-3 border-b-2 border-dotted border-ink/30 py-2">
                  <span className="font-title text-2xl text-ink">{g.name}</span>
                  <span className="font-semibold">{g.age}</span>
                  <span className="font-hand text-xl text-marker">{g.note}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-3xl mb-4">So meldest du dich an</h3>
            <Steps steps={[
              'Lade das Anmeldeformular als PDF herunter',
              'Fülle es vollständig aus und unterschreibe es',
              'Sende es per WhatsApp an Jil, Noel oder Linus',
            ]} />
            <div className="flex flex-wrap gap-4 mt-8">
              <a href="/Anmeldung-Gruppenstunde-Stand-2026-Google-Docs.pdf" download className="btn-ink"><HiDownload /> Formular herunterladen</a>
              <a href="https://wa.me/41794513581" target="_blank" rel="noopener noreferrer" className="btn bg-[#1F8F4E] text-white"><FaWhatsapp /> WhatsApp</a>
            </div>
          </Paper>

          <Paper tape="pink" rotate={1} tone="bg-mist">
            <p className="font-hand text-2xl text-marker">11. – 18. Juli 2026</p>
            <h2 className="text-4xl mb-2">Anmeldung Sommerlager 2026</h2>
            <p className="mb-6">Sedrun, Graubünden – Ustria Planatsch. Anmeldeschluss 20. Juni 2026.</p>
            <Link to="/lager" className="btn-paper">Zur Sola-Anmeldung →</Link>
          </Paper>
        </div>
      </section>
    </main>
  )
}
