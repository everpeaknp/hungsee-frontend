/* eslint-disable @next/next/no-img-element -- Use the existing Arena photos directly. */
import Link from 'next/link'
import { arenaExperiencePhoto, trainingZones } from '@/data/arena-content'
import arena from './Arena.module.css'
import styles from './ArenaExplore.module.css'

export default function ArenaExperience() {
  const recoveryPhoto = trainingZones[2].photo

  return (
    <section className={styles.experience} aria-labelledby="arena-experience" data-arena-experience>
      <div className={`${arena.container} ${styles.experienceGrid}`}>
        <header className={styles.experienceHeading}>
          <h2 id="arena-experience" className={styles.experienceTitle}>
            <span><span data-arena-experience-line>The Arena</span></span>{' '}
            <span><span data-arena-experience-line>Experience</span></span>
          </h2>
        </header>

        <div className={styles.experienceCopy}>
          <p className={arena.description}>A session can start with a group workout and end with a quiet stretch. See what training and recovery look like at Monster Gym.</p>
          <Link className={styles.galleryLink} href="/gallery">View the gallery</Link>
        </div>

        <figure className={`${styles.experienceImage} ${styles.experienceGroup}`} data-arena-reveal>
          <img src={arenaExperiencePhoto.src} alt={arenaExperiencePhoto.alt} loading="lazy" decoding="async" />
        </figure>

        <figure className={`${styles.experienceImage} ${styles.experienceDetail}`} data-arena-reveal>
          <img src={recoveryPhoto.src} alt={recoveryPhoto.alt} loading="lazy" decoding="async" />
        </figure>

        <p className={styles.photoCredit}>Illustrative photography from Unsplash</p>
      </div>
    </section>
  )
}
