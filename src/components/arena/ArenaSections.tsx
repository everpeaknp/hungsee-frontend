import ArenaEquipment from './ArenaEquipment'
import ArenaExperience from './ArenaExperience'
import ArenaFacilities from './ArenaFacilities'
import ArenaFilm from './ArenaFilm'
import ArenaHeader from './ArenaHeader'
import ArenaMotion from './ArenaMotion'

export default function ArenaSections() {
  return (
    <ArenaMotion>
      <ArenaHeader />
      <ArenaFacilities />
      <ArenaFilm />
      <ArenaEquipment />
      <ArenaExperience />
    </ArenaMotion>
  )
}
