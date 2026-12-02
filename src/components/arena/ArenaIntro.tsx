import styles from './Arena.module.css'

export default function ArenaIntro() {
  return (
    <header className={styles.intro}>
      <h2 id="facilities-title" className={styles.introTitle}>
        Room to train.<br />
        Room to recover.
      </h2>
      <p className={styles.description}>
        Start on the open gym floor, work through your strength or cardio session, then make time for the sauna, an ice bath or a stretch.
      </p>
    </header>
  )
}
