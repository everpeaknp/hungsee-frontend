'use client'

/* eslint-disable @next/next/no-img-element -- Render the existing Unsplash crops directly. */
import { useState } from 'react'
import Link from 'next/link'
import { CLASSES, PROGRAMS, TRAINERS } from '@/data/mock-data'
import { trainingZones } from '@/data/arena-content'
import styles from './Classes.module.css'

const dates = [...new Set(CLASSES.map(session => session.date))]
const categories = ['All', ...new Set(PROGRAMS.map(program => program.category))]
const categoryByProgram = new Map(PROGRAMS.map(program => [program.id, program.category]))
const trainerNames = new Map(TRAINERS.map(trainer => [trainer.id, trainer.name]))
const yogaPhoto = trainingZones.find(zone => zone.id === 'mobility')?.photo

export default function ClassSchedule({ keepLoginFlag }: { keepLoginFlag: boolean }) {
  const [activeDate, setActiveDate] = useState(dates[0])
  const [activeCategory, setActiveCategory] = useState('All')

  const sessions = CLASSES.filter(session => session.date === activeDate && (
    activeCategory === 'All' || categoryByProgram.get(session.programId) === activeCategory
  ))

  function discoverCategory(category: string) {
    setActiveCategory(category)
    if (!CLASSES.some(session => session.date === activeDate && categoryByProgram.get(session.programId) === category)) {
      const nextDate = CLASSES.find(session => categoryByProgram.get(session.programId) === category)?.date
      if (nextDate) setActiveDate(nextDate)
    }
  }

  return (
    <>
      <section className={styles.discovery} aria-labelledby="class-discovery">
        <div className={styles.container}>
          <h2 id="class-discovery" className={styles.discoveryTitle}>Find your <span>class</span></h2>
          <ul className={styles.programs}>
            {PROGRAMS.map((program, index) => (
              <li key={program.id} className={styles.program} data-program={program.id}>
                <a
                  className={styles.programLink}
                  href="#class-timetable"
                  aria-label={`View ${program.category.toLowerCase()} sessions, including ${program.title}`}
                  onClick={() => discoverCategory(program.category)}
                >
                  <div className={styles.programPhoto}>
                    <img
                      src={program.id === 'vinyasa-yoga' ? yogaPhoto?.src ?? program.image : program.image}
                      alt=""
                      loading={index < 2 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : undefined}
                      decoding="async"
                    />
                  </div>
                  <div className={styles.programCaption}>
                    <div>
                      <p>{program.category}</p>
                      <h3>{program.title}</h3>
                    </div>
                    <span className={styles.programArrow} aria-hidden="true">↘</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="class-timetable" className={styles.timetable} aria-labelledby="timetable-heading" tabIndex={-1}>
        <div className={styles.container}>
          <div className={styles.timetableHeading}>
            <h2 id="timetable-heading">Class timetable</h2>
            <p>Sample schedule</p>
          </div>

          <div className={styles.controls}>
            <div className={styles.dates} role="group" aria-label="Class date">
              {dates.map(date => {
                const [weekday, calendarDate] = date.split(', ')
                return (
                  <button
                    key={date}
                    type="button"
                    aria-pressed={activeDate === date}
                    aria-controls="timetable-results"
                    aria-label={date}
                    onClick={() => setActiveDate(date)}
                  >
                    <span>{weekday}</span> {calendarDate}
                  </button>
                )
              })}
            </div>
            <div className={styles.filters} role="group" aria-label="Class category">
              {categories.map(category => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  aria-controls="timetable-results"
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <p className="sr-only" role="status">
            {sessions.length} {activeCategory === 'All' ? '' : `${activeCategory.toLowerCase()} `}sessions for {activeDate}
          </p>
          <div id="timetable-results">
            {sessions.length ? (
              <>
                <div className={styles.columnLabels} aria-hidden="true">
                  <span>Time</span><span>Class / Coach</span><span>Availability</span>
                </div>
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
                      </div>
                      <span className={styles.availability} data-full={session.slots === 0 ? '' : undefined}>
                        {session.slots === 0 ? 'Class full' : `${session.slots} ${session.slots === 1 ? 'spot' : 'spots'} left`}
                      </span>
                      {session.slots > 0 && (
                        <Link
                          className={styles.bookLink}
                          href={`/book/${session.id}${keepLoginFlag ? '?loggedIn=true' : ''}`}
                          aria-label={`Book ${session.name} at ${session.time} on ${session.date}`}
                        >
                          Book <span aria-hidden="true">→</span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className={styles.empty}>
                <p>No {activeCategory.toLowerCase()} classes on {activeDate}.</p>
                <button type="button" onClick={() => setActiveCategory('All')}>Show all classes for this date</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
