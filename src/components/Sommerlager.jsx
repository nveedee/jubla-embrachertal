import { Link } from 'react-router-dom'
import { HiDownload, HiMail, HiPhone } from 'react-icons/hi'
import { Heading, Paper, Polaroid, Stamp, Steps } from './Scrapbook'

const keyInfo = [
  { label: 'Datum', value: '10. – 17. Juli 2027', sub: 'Samstag bis Samstag' },
  { label: 'Ort', value: 'Wird noch bekannt gegeben', sub: '' },
  { label: 'Kosten', value: 'Fr. 260.–', sub: 'Geschwister je Fr. 240.–' },
  { label: 'Alter', value: '1. Klasse – 17 Jahre', sub: 'Beschränkte Anzahl Plätze' },
]

const features = [
  { title: 'Unvergessliche Erlebnisse', desc: 'Coole Spiele, spannende Ausflüge und Lagerfeuer-Momente, die ein Leben lang bleiben.', tone: 'bg-mist' },
  { title: 'Echte Gemeinschaft', desc: 'Neue Freundschaften entstehen, alte vertiefen sich. Das Lager schweisst zusammen.', tone: 'bg-blush' },
  { title: 'Beste Betreuung', desc: 'Ausgebildete Leitende sorgen für Sicherheit und eine geborgene Atmosphäre.', tone: 'bg-blush' },
]

const leaders = [
  { name: 'Mia Sollberger', phone: '079 630 48 01', mail: 'mia-sollberger@bluewin.ch' },
  { name: 'Valentina Schäfer', phone: '077 479 71 95', mail: 'valentina.siena.schaefer@gmail.com' },
]

export default function Sommerlager() {
  return (
    <section className="page-ruled py-20">
      <div className="container-page space-y-16">
        <div className="text-center max-w-2xl mx-auto">
          <Stamp className="mb-5">Anmeldung offen</Stamp>
          <Heading center>Sommerlager 2027</Heading>
          <p className="text-lg mb-3">
            Unser Sommerlager 2026 war ein riesiges Abenteuer – wir haben zusammen gelacht,
            gespielt, Neues gelernt und jede Menge tolle Erinnerungen gesammelt.
          </p>
          <p className="text-lg">
            Jetzt geht es in die nächste Runde! Das Sommerlager 2027 steht vor der Tür –
            sichere dir jetzt deinen Platz und sei dabei!
          </p>
        </div>

        {/* Steckbrief */}
        <Paper tape="beige" rotate={-1} className="page-ruled">
          <h3 className="text-4xl mb-4">Lager-Steckbrief</h3>
          <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-5">
            {keyInfo.map((k) => (
              <div key={k.label} className="border-b-2 border-dotted border-ink/30 pb-2">
                <dt className="font-hand text-2xl text-marker">{k.label}</dt>
                <dd className="font-title text-3xl text-ink leading-tight">{k.value}</dd>
                {k.sub && <dd className="text-sm font-semibold">{k.sub}</dd>}
              </div>
            ))}
          </dl>
        </Paper>

        <div className="grid sm:grid-cols-3 gap-8">
          <Polaroid src="/fotos/foto9.png" alt="Lagerhaus im Sommerlager" rotate={-3} tape="green" />
          <Polaroid src="/fotos/foto1.png" alt="Lagerfeuer im Sommerlager" rotate={2} tape="pink" delay={0.1} />
          <Polaroid src="/fotos/foto5.png" alt="Gruppe im Sommerlager" rotate={-1} tape="blue" delay={0.2} />
        </div>

        <Paper tape="pink" rotate={1}>
          <p className="font-hand text-2xl text-marker">Anmeldeschluss 20. Juni 2026</p>
          <h3 className="text-4xl mb-5">So meldest du dich an</h3>
          <Steps steps={[
            'Lade das Anmeldeformular als PDF herunter',
            'Fülle es vollständig aus und unterschreibe es',
            'Scanne es ein und sende es per E-Mail zurück',
          ]} />
          <div className="flex flex-wrap gap-4 mt-8">
            <a href="/Anmeldung_Sola26.pdf" download className="btn-ink"><HiDownload /> Anmeldung herunterladen</a>
            <a href="mailto:mia-sollberger@bluewin.ch?subject=Anmeldung Sommerlager 2026" className="btn-paper"><HiMail /> Per Mail senden</a>
          </div>
        </Paper>

        <div className="grid md:grid-cols-2 gap-8">
          <Paper tape="blue" rotate={-2} tone="bg-mist">
            <p className="font-hand text-2xl text-marker">Für Neulinge</p>
            <h4 className="text-3xl mb-2">Schnupper-Sommerlager</h4>
            <p className="font-bold">Sa. 09. – So. 10. Mai 2026 (14:00 – 10:00 Uhr)</p>
            <p className="mb-4">Ein actionreiches Wochenende, um herauszufinden wie es ist, nicht zuhause zu schlafen.</p>
            <a href="tel:+41794513581" className="inline-flex items-center gap-2 font-bold link-pen"><HiPhone /> Jil Grabner – 079 451 35 81</a>
          </Paper>
          <Paper tape="green" rotate={2} tone="bg-mist">
            <p className="font-hand text-2xl text-marker">Obligatorisch – nicht vergessen!</p>
            <h4 className="text-3xl mb-2">Infoabend</h4>
            <p className="font-bold">04. Juni 2026, 19:30 Uhr</p>
            <p>Kath. Kirchenzentrum Embrach, Steinackerweg 22</p>
            <p>Für alle angemeldeten Kinder und deren Eltern.</p>
            <p className="font-hand text-2xl mt-3">Abgabe der Sola-Infozeitung</p>
          </Paper>
        </div>

        <Paper tape="beige" rotate={-1}>
          <h4 className="text-3xl mb-5">Lagerleitung & Auskünfte</h4>
          <div className="grid sm:grid-cols-2 gap-6">
            {leaders.map((p) => (
              <div key={p.name} className="break-all">
                <p className="font-title text-2xl text-ink">{p.name}</p>
                <a href={`tel:${p.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 link-pen"><HiPhone className="shrink-0" /> {p.phone}</a>
                <a href={`mailto:${p.mail}`} className="flex items-center gap-2 link-pen"><HiMail className="shrink-0" /> {p.mail}</a>
              </div>
            ))}
          </div>
          <p className="font-hand text-2xl mt-6">Der Lagerort für 2027 steht noch nicht fest und wird rechtzeitig bekannt gegeben.</p>
        </Paper>

        <div className="grid sm:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <Paper key={f.title} tone={f.tone} rotate={i % 2 ? 2 : -2} tape="beige">
              <h4 className="text-3xl mb-2 leading-tight">{f.title}</h4>
              <p>{f.desc}</p>
            </Paper>
          ))}
        </div>

        <div className="text-center">
          <Link to="/bilder" className="btn-ink">Lagerimpressionen ansehen →</Link>
        </div>
      </div>
    </section>
  )
}
