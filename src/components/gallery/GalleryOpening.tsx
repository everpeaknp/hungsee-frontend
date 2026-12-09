import styles from './Gallery.module.css'

export default function GalleryOpening() {
  return (
    <header className={`${styles.container} ${styles.opening}`}>
      <div className={styles.openingHeading}>
        <h1 className={styles.title}>Gallery</h1>
        <p className={styles.openingCopy}>Training, movement and the people in between.</p>
      </div>
    </header>
  )
}
