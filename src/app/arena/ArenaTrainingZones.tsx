/* eslint-disable @next/next/no-img-element -- Render Unsplash crops directly, as on the homepage. */
import type { CSSProperties } from 'react'
import { trainingZones } from './arena-content'
import ArenaTrainingZoneMotion from './ArenaTrainingZoneMotion'
import styles from './ArenaExplore.module.css'

export default function ArenaTrainingZones() {
  return (
    <section
      className={styles.zones}
      aria-labelledby="arena-zones"
      style={{ '--zone-count': trainingZones.length } as CSSProperties}
    >
      <h2 id="arena-zones" className="sr-only">Explore the training zones</h2>
      <ArenaTrainingZoneMotion zones={trainingZones}>
        <div className={styles.zoneTrack}>
          {trainingZones.map(({ id, title, description, photo }, index) => (
            <article
              key={id}
              className={styles.zone}
              data-zone={id}
              aria-labelledby={`arena-zone-${id}`}
              style={{ '--zone-index': index } as CSSProperties}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
              <div className={styles.zoneCopy}>
                <div className={styles.zoneTitleMask}>
                  <h3 id={`arena-zone-${id}`} className={styles.zoneTitle}>{title}</h3>
                </div>
                <p className={styles.zoneDescription}>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </ArenaTrainingZoneMotion>
    </section>
  )
}
