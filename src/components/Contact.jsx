import { HiPhone } from 'react-icons/hi'
import { FaWhatsapp } from 'react-icons/fa'
import { Heading, Paper, Tape, Reveal } from './Scrapbook'

const contacts = [
  { name: 'Jil Grabner', role: 'Scharleitung', phone: '+41 79 451 35 81', whatsapp: 'https://wa.me/41794513581', image: 'jil.jpeg' },
  { name: 'Noel von Däniken', role: 'Scharleitung', phone: '+41 76 544 40 95', whatsapp: 'https://wa.me/41765444095', image: 'noel.jpeg' },
  { name: 'Linus Kreis', role: 'Scharleitung', phone: '+41 76 574 82 23', whatsapp: 'https://wa.me/41765748223', image: 'linus.jpeg' },
]

export default function Contact() {
  return (
    <section className="page-ruled py-20">
      <div className="container-page">
        <Heading center note="Fragen, Ideen oder Anmeldungen – wir freuen uns auf deine Nachricht!">Melde dich bei uns!</Heading>
        <div className="grid sm:grid-cols-3 gap-8 mb-16">
          {contacts.map((p, i) => (
            <Reveal key={p.name} rotate={i % 2 ? 2 : -2} delay={i * 0.1}>
              <div className="relative bg-white p-4 shadow-zettel text-center">
                <Tape color={['beige', 'pink', 'green'][i]} />
                <img src={`/${p.image}`} alt={p.name} className="w-full aspect-square object-cover" />
                <h3 className="text-3xl mt-3">{p.name}</h3>
                <p className="font-hand text-2xl">{p.role}</p>
                <a href={`tel:${p.phone.replace(/\s/g, '')}`} className="flex justify-center items-center gap-2 my-3 font-bold link-pen">
                  <HiPhone /> {p.phone}
                </a>
                <a href={p.whatsapp} target="_blank" rel="noopener noreferrer" className="btn bg-[#1F8F4E] text-white w-full">
                  <FaWhatsapp size={20} /> WhatsApp {p.name.split(' ')[0]}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <Paper tape="blue" rotate={1}>
          <h3 className="text-3xl mb-4">Steinackerweg 22, 8424 Embrach</h3>
          <iframe
            title="Jubla Embrachertal Standort"
            src="https://maps.google.com/maps?q=Steinackerweg+22,+8424+Embrach,+Schweiz&output=embed&z=15"
            className="w-full h-72 border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Paper>
      </div>
    </section>
  )
}
