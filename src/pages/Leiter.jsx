import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { Paper } from '../components/Scrapbook'
import { abmelden, anmelden, fotoUrl, hochladen, istAngemeldet, ladeFotos, loeschen } from '../api/fotos'

const feld = 'w-full border-2 border-ink rounded-md bg-white px-3 py-2 text-base'

function Login({ onDrin }) {
  const [passwort, setPasswort] = useState('')
  const [fehler, setFehler] = useState('')
  const [wartet, setWartet] = useState(false)

  const senden = async (e) => {
    e.preventDefault()
    setWartet(true)
    setFehler('')
    try {
      await anmelden(passwort)
      onDrin()
    } catch (err) {
      setFehler(err.message)
      setWartet(false)
    }
  }

  return (
    <Paper tape="blue" rotate={-1} className="max-w-md mx-auto">
      <form onSubmit={senden}>
        <h2 className="text-4xl mb-4">Nur für Leiter</h2>
        <label className="block font-bold mb-1" htmlFor="passwort">Leiter-Passwort</label>
        <input id="passwort" type="password" autoComplete="current-password" required className={feld}
          value={passwort} onChange={(e) => setPasswort(e.target.value)} />
        {fehler && <p role="alert" className="mt-3 font-bold text-ink">{fehler}</p>}
        <button type="submit" disabled={wartet} className="btn-ink mt-5 disabled:opacity-60">Einloggen</button>
      </form>
    </Paper>
  )
}

function Verwaltung({ onRaus }) {
  const [fotos, setFotos] = useState([])
  const [auswahl, setAuswahl] = useState([])
  const [titel, setTitel] = useState('')
  const [stand, setStand] = useState('')
  const [wartet, setWartet] = useState(false)
  const [fragt, setFragt] = useState(null) // Foto, dessen Löschen noch bestätigt werden muss
  const [eingabe, setEingabe] = useState(0) // leert das Dateifeld nach dem Hochladen

  useEffect(() => { ladeFotos().then(setFotos).catch((e) => setStand(e.message)) }, [])

  const senden = async (e) => {
    e.preventDefault()
    setWartet(true)
    const fehler = []
    for (const [i, datei] of auswahl.entries()) {
      setStand(`Lade Foto ${i + 1} von ${auswahl.length} hoch …`)
      try {
        const foto = await hochladen(datei, titel)
        setFotos((alle) => [foto, ...alle])
      } catch (err) {
        fehler.push(`${datei.name}: ${err.message}`)
      }
    }
    setStand(fehler.length ? fehler.join(' · ') : `Fertig – ${auswahl.length} Foto(s) sind online.`)
    setAuswahl([])
    setEingabe((n) => n + 1)
    setWartet(false)
  }

  const weg = async (datei) => {
    try {
      await loeschen(datei)
      setFotos((alle) => alle.filter((f) => f.datei !== datei))
      setStand('Foto gelöscht.')
    } catch (err) {
      setStand(err.message)
    }
    setFragt(null)
  }

  return (
    <>
      <Paper tape="green" rotate={1} className="max-w-xl mx-auto mb-12">
        <form onSubmit={senden}>
          <h2 className="text-4xl mb-4">Fotos hochladen</h2>
          <label className="block font-bold mb-1" htmlFor="titel">Titel (z. B. Sola 2027)</label>
          <input id="titel" maxLength={60} className={feld} value={titel} onChange={(e) => setTitel(e.target.value)} />
          <label className="block font-bold mt-4 mb-1" htmlFor="fotos">Fotos</label>
          <input key={eingabe} id="fotos" type="file" multiple accept="image/jpeg,image/png,image/webp" className={feld}
            onChange={(e) => setAuswahl([...e.target.files])} />
          <p className="text-sm mt-3">Die Fotos sind sofort für alle sichtbar. Lade nur Bilder hoch, auf denen alle damit einverstanden sind.</p>
          <button type="submit" disabled={wartet || !auswahl.length} className="btn-ink mt-4 disabled:opacity-60">Hochladen</button>
          <p role="status" className="mt-3 font-bold">{stand}</p>
        </form>
      </Paper>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {fotos.map((f) => (
          <figure key={f.datei} className="bg-white p-3 shadow-zettel text-center">
            <img src={fotoUrl(f.datei)} alt={f.titel || 'Foto'} loading="lazy" className="w-full aspect-square object-cover" />
            <figcaption className="font-hand text-xl my-1">{f.titel || 'ohne Titel'}</figcaption>
            {fragt === f.datei ? (
              <span className="flex justify-center gap-3">
                <button type="button" onClick={() => weg(f.datei)} className="font-bold underline">Ja, löschen</button>
                <button type="button" onClick={() => setFragt(null)} className="underline">Nein</button>
              </span>
            ) : (
              <button type="button" onClick={() => setFragt(f.datei)} className="underline">Löschen</button>
            )}
          </figure>
        ))}
      </div>

      <p className="text-center mt-12">
        <Link to="/bilder" className="link-pen mr-6">Zu den Bildern</Link>
        <button type="button" onClick={() => abmelden().finally(onRaus)} className="link-pen">Ausloggen</button>
      </p>
    </>
  )
}

export default function Leiter() {
  const [drin, setDrin] = useState(null) // null = wird noch geprüft

  useEffect(() => { istAngemeldet().then(setDrin).catch(() => setDrin(false)) }, [])

  return (
    <main>
      <PageHeader title="Leiter-Ecke" subtitle="Fotos für die Seite hochladen." />
      <section className="page-ruled py-16">
        <div className="container-page">
          {drin === true && <Verwaltung onRaus={() => setDrin(false)} />}
          {drin === false && <Login onDrin={() => setDrin(true)} />}
        </div>
      </section>
    </main>
  )
}
