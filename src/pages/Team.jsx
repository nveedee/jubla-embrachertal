import TeamComponent from '../components/Team'
import PageHeader from '../components/PageHeader'

export default function TeamPage() {
  return (
    <main>
      <PageHeader
        title="Team"
        subtitle="Die engagierten Leitenden hinter der Jubla Embrachertal."
        waveFill="#EFE7D6"
        image="/gruppenfoto.png"
        imagePosition="center 25%"
        accent="#2D3491"
        align="left"
      />
      <TeamComponent />
    </main>
  )
}
