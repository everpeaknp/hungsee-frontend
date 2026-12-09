'use client'

import { useState } from 'react'
import Link from 'next/link'
import { sections } from '@/data/navigation'
import ClassProgramMedia from './ClassProgramMedia'
import { trainingPrograms } from './classes-content'
import styles from './Classes.module.css'

export default function TrainingDiscovery({ onSelectCategory }: { onSelectCategory: (category: string) => void }) {
  const [selected, setSelected] = useState(trainingPrograms[0].id)
  const [hovered, setHovered] = useState<string | null>(null)
  const active = hovered ?? selected

  return (
    <section data-nav-theme="light" className={styles.discovery} aria-labelledby={sections.classDiscovery}>
      <div className={styles.container}>
        <header className={styles.sectionHeading}>
          <h2 className={styles.sectionTitle} id={sections.classDiscovery}>Find your<br /> training style.</h2>
          <p>Explore the training you can see on the gym floor, from barbell work to boxing drills.</p>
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
                <ClassProgramMedia program={program} sizes="(width < 50rem) 82vw, 45vw" />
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
                  <Link href={`#${sections.timetable}`} onNavigate={() => onSelectCategory(program.timetableCategory ?? 'All')}>
                    View timetable <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
