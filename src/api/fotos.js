// Gegenstück zu public/api/fotos.php
const URL_API = '/api/fotos.php'

async function rufen(aktion, daten) {
  // Zeitstempel: sonst liefert der Server eine alte, zwischengespeicherte Antwort
  const antwort = await fetch(`${URL_API}?aktion=${aktion}&t=${Date.now()}`, daten && {
    method: 'POST',
    headers: { 'X-Jubla': '1' },
    body: daten,
  })
  const json = await antwort.json().catch(() => null)
  if (!antwort.ok || !json) throw new Error(json?.fehler || 'Der Server antwortet nicht richtig.')
  return json
}

const formular = (felder) => {
  const f = new FormData()
  Object.entries(felder).forEach(([name, wert]) => f.append(name, wert))
  return f
}

export const fotoUrl = (datei) => `/uploads/${datei}`
export const ladeFotos = () => rufen('liste').then((j) => j.fotos)
export const istAngemeldet = () => rufen('status').then((j) => j.angemeldet)
export const anmelden = (passwort) => rufen('login', formular({ passwort }))
export const abmelden = () => rufen('logout', formular({}))
export const loeschen = (datei) => rufen('loeschen', formular({ datei }))
export const hochladen = async (datei, titel) =>
  rufen('hochladen', formular({ foto: await verkleinern(datei), titel })).then((j) => j.foto)

// Schon im Handy verkleinern: lädt schneller, und Standortdaten verlassen das Gerät gar nicht.
async function verkleinern(datei) {
  const bild = await createImageBitmap(datei, { imageOrientation: 'from-image' }).catch(() => {
    throw new Error('Dieses Bildformat geht nicht. Bitte als JPG speichern.')
  })
  const f = Math.min(1, 1400 / Math.max(bild.width, bild.height))
  const flaeche = document.createElement('canvas')
  flaeche.width = Math.round(bild.width * f)
  flaeche.height = Math.round(bild.height * f)
  const stift = flaeche.getContext('2d')
  stift.fillStyle = '#fff'
  stift.fillRect(0, 0, flaeche.width, flaeche.height)
  stift.drawImage(bild, 0, 0, flaeche.width, flaeche.height)
  const klein = await new Promise((fertig) => flaeche.toBlob(fertig, 'image/jpeg', 0.8))
  return new File([klein], 'foto.jpg', { type: 'image/jpeg' })
}
