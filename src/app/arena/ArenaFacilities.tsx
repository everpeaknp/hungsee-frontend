/* eslint-disable @next/next/no-img-element -- Render Unsplash crops directly, as on the homepage. */
import type { CSSProperties } from 'react'
import ArenaFacilityReveals from './ArenaFacilityReveals'
import { facilities } from './arena-content'
import styles from './Arena.module.css'

export default function ArenaFacilities() {
  return (
    <ArenaFacilityReveals>
      <header className={styles.intro}>
        <h2 id="facilities-title">Inside the Arena</h2>
        <p className={styles.description}>Explore the spaces for training and recovery during your visit.</p>
      </header>

      <div className={styles.facilityStack} style={{ '--facility-count': facilities.length } as CSSProperties}>
        {facilities.map(({ id, title, description, photo, layout }, index) => (
          <article
            key={id}
            id={id}
            className={styles.facility}
            data-layout={layout}
            aria-labelledby={`${id}-title`}
            style={{ '--facility-index': index } as CSSProperties}
          >
            <div className={styles.facilityCopy}>
              <h3 id={`${id}-title`}>{title}</h3>
              <p className={styles.description}>{description}</p>
            </div>

            <div className={styles.facilityPhoto} data-facility-photo>
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
            </div>
          </article>
        ))}
      </div>

      <p className={styles.photoCredit}>Illustrative photography from Unsplash</p>
    </ArenaFacilityReveals>
  )
}
