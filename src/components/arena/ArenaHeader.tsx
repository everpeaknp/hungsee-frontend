import Image from 'next/image'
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
              See the training floor, indoor turf and equipment at Monster Gym.
            </p>
          </div>
        </div>
      </div>
      <figure className={styles.heroPhoto} data-arena-hero>
        <div className={styles.heroImage} data-arena-hero-image>
          <Image
            src={arenaHeaderPhoto.src}
            alt={arenaHeaderPhoto.alt}
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </figure>
    </header>
  )
}
