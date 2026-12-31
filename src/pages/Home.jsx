import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Countdown from '../components/Countdown'
import { Heading, Polaroid } from '../components/Scrapbook'

const pages = [
  { to: '/wer-sind-wir', title: 'Wer sind wir?', desc: 'Lerne uns und unsere Werte kennen', img: '/fotos/foto11.png', rotate: -3, tape: 'beige' },
  { to: '/lager', title: 'Sommerlager', desc: 'Abenteuer in den Bergen', img: '/fotos/foto1.png', rotate: 2, tape: 'pink' },
  { to: '/gruppenstunde', title: 'Gruppenstunde', desc: 'Spielen, lachen, Freunde finden', img: '/fotos/foto7.png', rotate: -2, tape: 'green' },
  { to: '/bilder', title: 'Bilder', desc: 'Unsere unvergesslichen Momente', img: '/fotos/foto10.png', rotate: 3, tape: 'blue' },
  { to: '/team', title: 'Team', desc: 'Die Menschen hinter der Jubla', img: '/gruppenfoto.png', rotate: -1, tape: 'beige' },
  { to: '/kontakt', title: 'Kontakt', desc: 'Fragen, Anmeldung, Infos', img: '/fotos/foto2.png', rotate: 2, tape: 'pink' },
]

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <Countdown />
      <section className="page-ruled py-20">
        <div className="container-page">
          <Heading center note="einfach umblättern">Was steht im Tagebuch?</Heading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {pages.map((p, i) => (
              <Link key={p.to} to={p.to} className="block transition-transform hover:-translate-y-2">
                <Polaroid
                  src={p.img} rotate={p.rotate} tape={p.tape} delay={(i % 3) * 0.1}
                  caption={<><span className="block font-title text-3xl">{p.title}</span><span className="block text-xl text-pencil">{p.desc}</span></>}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
