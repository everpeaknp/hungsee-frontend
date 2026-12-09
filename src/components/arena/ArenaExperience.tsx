import Image from 'next/image'
import Link from 'next/link'
import { routes } from '@/data/navigation'
import { arenaExperiencePhoto, arenaRecoveryPhoto } from '@/data/arena-content'
import arena from './Arena.module.css'
import styles from './ArenaExplore.module.css'

export default function ArenaExperience() {
  return (
    <section data-nav-theme="light" className={styles.experience} aria-labelledby="arena-experience" data-arena-experience>
      <div className={`${arena.container} ${styles.experienceGrid}`}>
        <header className={styles.experienceHeading}>
          <h2 id="arena-experience" className={styles.experienceTitle}>
            <span><span data-arena-experience-line>The Arena</span></span>{' '}
            <span><span data-arena-experience-line>Experience</span></span>
          </h2>
        </header>

        <div className={styles.experienceCopy}>
          <p className={arena.description}>From moving in sync during group fitness to stretching on the mats, see how people use the turf at Monster Gym.</p>
          <Link className={styles.galleryLink} href={routes.gallery}>View the gallery</Link>
        </div>

        <figure className={`${styles.experienceImage} ${styles.experienceGroup}`} data-arena-reveal>
          <Image src={arenaExperiencePhoto.src} alt={arenaExperiencePhoto.alt} fill sizes="(max-width: 767px) 94vw, 64vw" />
        </figure>

        <figure className={`${styles.experienceImage} ${styles.experienceDetail}`} data-arena-reveal>
          <Image src={arenaRecoveryPhoto.src} alt={arenaRecoveryPhoto.alt} fill sizes="(max-width: 767px) 62vw, 36vw" />
        </figure>
      </div>
    </section>
  )
}
