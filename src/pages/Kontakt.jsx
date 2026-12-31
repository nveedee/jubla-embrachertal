import Contact from '../components/Contact'
import PageHeader from '../components/PageHeader'

export default function Kontakt() {
  return (
    <main>
      <PageHeader
        title="Kontakt"
        subtitle="Wir freuen uns auf deine Nachricht!"
        waveFill="#EFE7D6"
        accent="#4A7C59"
        align="left"
      />
      <Contact />
    </main>
  )
}
