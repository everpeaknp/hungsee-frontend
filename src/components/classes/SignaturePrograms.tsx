import ClassPhotography from './ClassPhotography'
import { trainingPrograms } from './classes-content'
import styles from './Classes.module.css'

export default function SignaturePrograms({ onSelectCategory }: { onSelectCategory: (category: string) => void }) {
  return (
    <section className={styles.programs} aria-labelledby="signature-programs">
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
                  <ClassPhotography photo={'featurePhoto' in program ? program.featurePhoto : program.photo}
                    sizes="(max-width: 50rem) 100vw, 52vw" />
                </div>
              </div>
              <div className={styles.programCopy}>
                <p className={styles.eyebrow}>{program.category}</p>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <a href="#class-timetable" aria-label={`Find ${program.category.toLowerCase()} sessions for ${program.title}`}
                  onClick={() => onSelectCategory(program.category)}>Find sessions <span aria-hidden="true">↗</span></a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
