import { HiDownload, HiPhone } from 'react-icons/hi'
import { FaWhatsapp } from 'react-icons/fa'
import PageHeader from '../components/PageHeader'
import { Heading, Paper, Polaroid, Steps } from '../components/Scrapbook'

const groups = [
  { name: 'Jublinis', age: '1. Kindergarten – 1. Klasse', note: 'Nach Absprache früher möglich', leaders: ['Tina', 'Noel', 'Nina'], photo: '/fotos/foto1.png', rotate: -2, tape: 'blue' },
  { name: 'Wülchli', age: '2. – 5. Klasse', note: 'Mädchengruppe', leaders: ['Valentina', 'Seraina', 'Jay'], photo: '/fotos/foto2.png', rotate: 2, tape: 'green' },
  { name: 'Glitzer Füchsli', age: '2. – 5. Klasse', note: 'Mädchengruppe', leaders: ['Livia', 'Jil', 'Yannis'], photo: '/fotos/foto5.png', rotate: -1, tape: 'pink' },
  { name: 'Kaugummischlangä', age: '2. – 5. Klasse', note: 'Jungsgruppe', leaders: ['Lars', 'Matteo', 'Marlon G.'], photo: '/fotos/foto7.png', rotate: 2, tape: 'beige' },
  { name: '15ner', age: '6. Klasse – 3. Oberstufe', note: 'Für junge Jugendliche', leaders: ['Melvin', 'Linus', 'Robin', 'Alisha', 'Marlon'], photo: '/fotos/foto10.png', rotate: -2, tape: 'green' },
]

const facts = [
  { title: 'Alle 2 Wochen', sub: 'Samstag, 14:00 – 16:00 Uhr', tone: 'bg-mist' },
  { title: 'CHF 50.–', sub: 'Jahresbeitrag', tone: 'bg-blush' },
  { title: 'Alle willkommen', sub: '', tone: 'bg-blush' },
]

const contacts = [
  { name: 'Jil Grabner', phone: '+41 79 451 35 81', wa: 'https://wa.me/41794513581' },
  { name: 'Noel von Däniken', phone: '+41 76 544 40 95', wa: 'https://wa.me/41765444095' },
  { name: 'Linus Kreis', phone: '+41 76 574 82 23', wa: 'https://wa.me/41765748223' },
]

export default function Gruppenstunde() {
  return (
    <main>
      <PageHeader title="Gruppenstunde" subtitle="Alle zwei Wochen zusammen spielen, lachen und Freunde finden." image="/fotos/foto7.png" />

      <section className="page-ruled py-20">
        <div className="container-page space-y-16">
          <div className="grid sm:grid-cols-3 gap-8">
            {facts.map((f, i) => (
              <Paper key={f.title} tone={f.tone} rotate={i % 2 ? 2 : -2} tape="beige" className="text-center">
                <p className="font-title text-4xl text-ink">{f.title}</p>
                <p className="font-hand text-2xl">{f.sub}</p>
              </Paper>
            ))}
          </div>

          <div>
            <Heading note="Fünf Gruppen, ein Jahresprogramm voller Ideen.">Unsere Gruppen</Heading>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {groups.map((g, i) => (
                <Polaroid
                  key={g.name} src={g.photo} rotate={g.rotate} tape={g.tape} delay={(i % 3) * 0.1}
                  caption={
                    <>
                      <span className="block font-title text-3xl">{g.name}</span>
                      <span className="block text-pencil">{g.age}</span>
                      <span className="block text-marker text-xl">{g.note}</span>
                      <span className="block text-xl text-pencil border-t-2 border-dotted border-ink/20 mt-2 pt-1">mit {g.leaders.join(', ')}</span>
                    </>
                  }
                />
              ))}
            </div>
          </div>

          <Paper tape="pink" rotate={-1} className="page-ruled">
            <h2 className="text-4xl mb-2">Anmeldung</h2>
            <p className="mb-6">Formular herunterladen, ausfüllen und per WhatsApp an Jil, Noel oder Linus senden.</p>
            <Steps steps={[
              'Anmeldeformular als PDF herunterladen',
              'Vollständig ausfüllen und unterschreiben',
              'Per WhatsApp an Jil, Noel oder Linus senden',
            ]} />
            <a href="/Anmeldung-Gruppenstunde-Stand-2026-Google-Docs.pdf" download className="btn-ink mt-8"><HiDownload /> Formular herunterladen</a>
          </Paper>

          <Paper tape="blue" rotate={1}>
            <h3 className="text-4xl mb-5">Fragen? Meld dich bei uns!</h3>
            <div className="grid sm:grid-cols-3 gap-6">
              {contacts.map((p) => (
                <div key={p.name}>
                  <p className="font-title text-2xl text-ink">{p.name}</p>
                  <a href={`tel:${p.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 link-pen mb-3"><HiPhone /> {p.phone}</a>
                  <a href={p.wa} target="_blank" rel="noopener noreferrer" className="btn bg-[#1F8F4E] text-white !text-xl"><FaWhatsapp /> WhatsApp</a>
                </div>
              ))}
            </div>
          </Paper>
        </div>
      </section>
    </main>
  )
}
