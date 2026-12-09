import styles from './Arena.module.css'

export default function ArenaIntro() {
  return (
    <header className={styles.intro}>
      <h2 id="facilities-title" className={styles.introTitle}>
        Room to train.<br />
        Room to recover.
      </h2>
      <p className={styles.description}>
        Move from the strength floor to the indoor turf, with room for group drills, mat work and cooldowns.
      </p>
    </header>
  )
}
