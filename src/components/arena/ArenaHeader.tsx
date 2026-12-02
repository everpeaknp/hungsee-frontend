/* eslint-disable @next/next/no-img-element -- Use the existing Arena photo directly. */
import { arenaHeaderPhoto } from '@/data/arena-content'
import styles from './Arena.module.css'

export default function ArenaHeader() {
  return (
    <header className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.heroMask}>
          <p className={styles.heroLocation} data-arena-opening>Monster Gym <span>·</span> Pokhara</p>
        </div>
        <div className={styles.heroHeading}>
          <h1 className={styles.heroTitle}>
            <span><span data-arena-opening>The</span></span>{' '}
            <span><span data-arena-opening>Arena</span></span>
          </h1>
          <div className={styles.heroMask}>
            <p className={styles.heroDescription} data-arena-opening>
              The training floor, equipment and recovery spaces at Monster Gym.
            </p>
          </div>
        </div>
      </div>
      <figure className={styles.heroPhoto} data-arena-hero>
        <div className={styles.heroImage} data-arena-hero-image>
          <img
            src={arenaHeaderPhoto}
            alt="Squat racks and colorful weight plates on an open gym floor."
            width={2000}
            height={1200}
            fetchPriority="high"
          />
        </div>
      </figure>
    </header>
  )
}
