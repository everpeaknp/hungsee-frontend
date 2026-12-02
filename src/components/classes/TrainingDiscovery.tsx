'use client'

import { useState } from 'react'
import ClassPhotography from './ClassPhotography'
import { trainingPrograms } from './classes-content'
import styles from './Classes.module.css'

export default function TrainingDiscovery({ onSelectCategory }: { onSelectCategory: (category: string) => void }) {
  const [selected, setSelected] = useState(trainingPrograms[0].id)
  const [hovered, setHovered] = useState<string | null>(null)
  const active = hovered ?? selected

  return (
    <section className={styles.discovery} aria-labelledby="class-discovery">
      <div className={styles.container}>
        <header className={styles.sectionHeading}>
          <h2 className={styles.sectionTitle} id="class-discovery">Find your<br /> training style.</h2>
          <p>Pick a format that fits how you want to move, then find a session in the timetable.</p>
        </header>
        <ul className={styles.panels} onPointerLeave={() => setHovered(null)}>
          {trainingPrograms.map(program => (
            <li className={styles.panel} key={program.id} data-active={active === program.id} data-program={program.id}
              onPointerEnter={event => {
                if (event.pointerType === 'mouse') setHovered(program.id)
              }}
              onFocusCapture={() => {
                setHovered(null)
                setSelected(program.id)
              }}>
              <div className={styles.panelPhoto}>
                <ClassPhotography photo={program.photo} sizes="(max-width: 50rem) 80vw, (max-width: 100rem) 55vw, 760px" decorative />
              </div>
              <div className={styles.panelCaption}>
                <button
                  type="button"
                  className={styles.panelToggle}
                  aria-expanded={active === program.id}
                  aria-controls={`training-${program.id}`}
                  onClick={() => {
                    setSelected(program.id)
                    setHovered(null)
                  }}
                >
                  {program.category}<span aria-hidden="true">{active === program.id ? '↗' : '+'}</span>
                </button>
                <div className={styles.panelDetail} id={`training-${program.id}`}>
                  <p className={`${styles.eyebrow} ${styles.mobileCategory}`}>{program.category}</p>
                  <h3>{program.title}</h3>
                  <p>{program.summary}</p>
                  <a href="#class-timetable" aria-label={`View ${program.category.toLowerCase()} sessions`} onClick={() => onSelectCategory(program.category)}>
                    View sessions <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
