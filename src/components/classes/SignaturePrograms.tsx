import Link from 'next/link'
import { sections } from '@/data/navigation'
import ClassProgramMedia from './ClassProgramMedia'
import { trainingPrograms } from './classes-content'
import styles from './Classes.module.css'

export default function SignaturePrograms({ onSelectCategory }: { onSelectCategory: (category: string) => void }) {
  return (
    <section data-nav-theme="dark" className={styles.programs} aria-labelledby="signature-programs">
      <div className={styles.container}>
        <header className={styles.sectionHeading}>
          <h2 className={styles.sectionTitle} id="signature-programs">Signature<br /> programs.</h2>
          <p>Choose a discipline to come back to and build on what you learn each time you train.</p>
        </header>
        <ul className={styles.programGrid}>
          {trainingPrograms.map(program => (
            <li key={program.id} className={styles.program} data-program={program.id}>
              <div className={styles.programPhoto} data-classes-photo>
                <div className={styles.photoLayer} data-classes-parallax>
                  <ClassProgramMedia program={program} sizes="(width < 38rem) 90vw, 40vw" />
                </div>
              </div>
              <div className={styles.programCopy}>
                <p className={styles.eyebrow}>{program.category}</p>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <Link href={`#${sections.timetable}`} onNavigate={() => onSelectCategory(program.timetableCategory ?? 'All')}>View timetable <span aria-hidden="true">↗</span></Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
