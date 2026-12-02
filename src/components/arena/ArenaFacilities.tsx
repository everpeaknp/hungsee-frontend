/* eslint-disable @next/next/no-img-element -- Use the existing Arena photos directly. */
import ArenaIntro from './ArenaIntro'
import { facilities } from '@/data/arena-content'
import styles from './Arena.module.css'

export default function ArenaFacilities() {
  return (
    <section id="equipment" className={styles.facilities} aria-labelledby="facilities-title">
      <div className={styles.container}>
        <ArenaIntro />

        <div className={styles.facilityGrid}>
          {facilities.map(({ id, title, description, photo }, index) => (
            <article
              key={id}
              id={id}
              className={styles.facility}
              data-arena-panel
              data-panel-index={index}
              aria-labelledby={`${id}-title`}
            >
              <div className={styles.facilitySurface} data-arena-panel-surface>
                <figure className={styles.facilityPhoto}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                </figure>
                <div className={styles.facilityCopy}>
                  <span className={styles.facilityIndex} aria-hidden="true">0{index + 1} / 0{facilities.length}</span>
                  <h3 id={`${id}-title`}>{title}</h3>
                  <p className={styles.description}>{description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
