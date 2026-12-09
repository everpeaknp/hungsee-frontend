'use client'

import { useState } from 'react'
import Link from 'next/link'
import { publicBookingPath, sections } from '@/data/navigation'
import { CLASSES, PROGRAMS, TRAINERS } from '@/data/mock-data'
import SignaturePrograms from './SignaturePrograms'
import TrainingDiscovery from './TrainingDiscovery'
import styles from './Classes.module.css'

const dates = [...new Set(CLASSES.map(session => session.date))]
const categories = ['All', ...new Set(PROGRAMS.map(program => program.category))]
const categoryByProgram = new Map(PROGRAMS.map(program => [program.id, program.category]))
const trainerNames = new Map(TRAINERS.map(trainer => [trainer.id, trainer.name]))

export default function ClassSchedule({ keepLoginFlag }: { keepLoginFlag: boolean }) {
  const [activeDate, setActiveDate] = useState(dates[0])
  const [activeCategory, setActiveCategory] = useState('All')

  const sessions = CLASSES.filter(session => session.date === activeDate && (
    activeCategory === 'All' || categoryByProgram.get(session.programId) === activeCategory
  ))

  function discoverCategory(category: string) {
    setActiveCategory(category)
    const matching = CLASSES.filter(session => categoryByProgram.get(session.programId) === category)
    if (matching.length && !matching.some(session => session.date === activeDate)) {
      setActiveDate(matching[0].date)
    }
  }

  return (
    <>
      <TrainingDiscovery onSelectCategory={discoverCategory} />
      <section id={sections.timetable} data-nav-theme="light" className={styles.timetable} aria-labelledby="timetable-heading" tabIndex={-1}>
        <div className={styles.container}>
          <header className={styles.sectionHeading}>
            <h2 className={styles.sectionTitle} id="timetable-heading">Class timetable.</h2>
            <div className={styles.scheduleNote}>
              <p className={styles.eyebrow}>Sample schedule</p>
              <p>Explore a sample week of classes, instructors and session times.</p>
            </div>
          </header>
          <div className={styles.schedule}>
            <div className={styles.dates} role="group" aria-label="Class date">
              {dates.map(date => {
                const [weekday, calendarDate] = date.split(', ')
                return (
                  <button key={date} type="button" aria-pressed={activeDate === date}
                    aria-controls="timetable-results" onClick={() => setActiveDate(date)}>
                    <span>{weekday}</span>
                    <span>{calendarDate}</span>
                  </button>
                )
              })}
            </div>
            <div className={styles.filterBar}>
              <p className={styles.eyebrow}>Training style</p>
              <div className={styles.filters} role="group" aria-label="Class category">
                {categories.map(category => (
                  <button key={category} type="button" aria-pressed={activeCategory === category}
                    aria-label={category === 'All' ? 'All classes' : undefined}
                    aria-controls="timetable-results" onClick={() => setActiveCategory(category)}>
                    {category}
                  </button>
                ))}
              </div>
            </div>
            <p className="sr-only" role="status">
              {sessions.length} {activeCategory === 'All' ? '' : `${activeCategory.toLowerCase()} `}sessions for {activeDate}
            </p>
            <div id="timetable-results" className={styles.results}>
              <div className={styles.columnLabels} aria-hidden="true">
                <span>Start / Duration</span><span>Class / Instructor</span><span>Intensity</span><span>Booking</span>
              </div>
              <div className={styles.resultContent} key={`${activeDate}-${activeCategory}`}>
                {sessions.length ? (
                  <ul className={styles.sessions} aria-label={`Sessions for ${activeDate}`}>
                    {sessions.map(session => (
                      <li key={session.id} className={styles.session}>
                        <div className={styles.sessionTime}>
                          <span>{session.time}</span>
                          <span className={styles.sessionDetail}>{session.duration.toLowerCase()}</span>
                        </div>
                        <div className={styles.sessionName}>
                          <h3>{session.name}</h3>
                          <span className={styles.sessionDetail}>{trainerNames.get(session.trainerId)}</span>
                          <span className={styles.mobileIntensity}>{session.intensity} intensity</span>
                        </div>
                        <span className={styles.intensity}><span className="sr-only">Intensity </span>{session.intensity}</span>
                        {session.slots > 0 ? (
                          <Link className={styles.bookLink}
                            href={{ pathname: publicBookingPath(session.id), query: keepLoginFlag ? { loggedIn: 'true' } : undefined }}
                            aria-label={`Book ${session.name} at ${session.time} on ${session.date}`}>
                            Book <span aria-hidden="true">↗</span>
                          </Link>
                        ) : <span className={styles.classFull}>Full in sample</span>}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className={styles.empty}>
                    <p>No {activeCategory === 'All' ? '' : `${activeCategory.toLowerCase()} `}classes on {activeDate}.</p>
                    {activeCategory !== 'All' && <button type="button" onClick={() => setActiveCategory('All')}>Show all classes</button>}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      <SignaturePrograms onSelectCategory={discoverCategory} />
    </>
  )
}
