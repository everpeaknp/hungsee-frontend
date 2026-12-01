import PageHeader from '@/components/shared/PageHeader'
import { arenaHeaderPhoto } from '@/data/arena-content'

export default function ArenaHeader() {
  return (
    <PageHeader
      title="Arena Facilities"
      description="Explore the gym floor, lockers and sauna."
      photo={{ src: arenaHeaderPhoto, width: 2000, height: 1200 }}
    />
  )
}
