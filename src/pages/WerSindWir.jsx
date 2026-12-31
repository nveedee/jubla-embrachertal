import AboutUs from '../components/AboutUs'
import PageHeader from '../components/PageHeader'

export default function WerSindWir() {
  return (
    <main>
      <PageHeader
        title="Wer sind wir?"
        subtitle="Mehr als ein Verein – eine Gemeinschaft fürs Leben."
        image="/fotos/foto11.png"
        imagePosition="center 60%"
        accent="#2D3491"
        align="left"
      />
      <AboutUs />
    </main>
  )
}
