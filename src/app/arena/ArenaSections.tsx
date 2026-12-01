import ArenaEquipment from './ArenaEquipment'
import ArenaExperience from './ArenaExperience'
import ArenaFacilities from './ArenaFacilities'
import ArenaHeader from './ArenaHeader'
// import ArenaTrainingZones from './ArenaTrainingZones'
import styles from './Arena.module.css'

export default function ArenaSections() {
  return (
    <main id="main-content" className={styles.arena} tabIndex={-1}>
      <ArenaHeader />
      <ArenaFacilities />
      {/* <ArenaTrainingZones /> */}
      <ArenaEquipment />
      <ArenaExperience />
    </main>
  )
}
