import { Heading, Paper } from './Scrapbook'

const stats = [
  { value: 30, label: 'Teilnehmer', desc: 'aktive Mitglieder', tone: 'bg-white', rotate: -3 },
  { value: 17, label: 'Leitende', desc: 'engagierte Leitpersonen', tone: 'bg-blush', rotate: 2 },
  { value: 20, label: 'Sommerlager', desc: 'unvergessliche Erlebnisse', tone: 'bg-white', rotate: -2 },
  { value: 1, label: 'Lager pro Jahr', desc: 'das grosse Sommerlager', tone: 'bg-blush', rotate: 3 },
]

export default function Stats() {
  return (
    <section className="bg-sky pt-10">
      <div className="container-page">
        <Heading center>Das sind wir</Heading>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
          {stats.map((s, i) => (
            <Paper key={s.label} tone={s.tone} rotate={s.rotate} delay={i * 0.1} tape={i % 2 ? 'green' : 'pink'} className="text-center !px-3">
              <p className="font-title text-7xl text-ink leading-none">{s.value}</p>
              <p className="font-title text-2xl text-ink mt-1">{s.label}</p>
              <p className="font-hand text-xl leading-tight">{s.desc}</p>
            </Paper>
          ))}
        </div>
      </div>
      <div className="welt welt-mittel mt-10" aria-hidden="true" />
    </section>
  )
}
