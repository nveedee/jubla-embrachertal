import Sommerlager from '../components/Sommerlager'
import PageHeader from '../components/PageHeader'

export default function Lager() {
  return (
    <main>
      <PageHeader
        title="Sommerlager"
        subtitle="Das unvergesslichste Erlebnis des Jahres – zwei Wochen Abenteuer in den Alpen."
        waveFill="#2D3491"
        image="/hero.jpg"
        imagePosition="center 35%"
        accent="#232a75"
      />
      <Sommerlager />
    </main>
  )
}
