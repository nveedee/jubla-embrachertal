import Sommerlager from '../components/Sommerlager'
import PageHeader from '../components/PageHeader'

export default function Lager() {
  return (
    <main>
      <PageHeader
        title="Sommerlager"
        subtitle="Das unvergesslichste Erlebnis des Jahres – Abenteuer in den Alpen."
        image="/hero.jpg"
      />
      <Sommerlager />
    </main>
  )
}
