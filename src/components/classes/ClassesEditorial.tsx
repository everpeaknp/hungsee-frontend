import Link from 'next/link'
import { sectionLinks, sections } from '@/data/navigation'
import VisibleTrainingFilm from '@/components/shared/VisibleTrainingFilm'
import { groupFilm } from './classes-content'
import styles from './Classes.module.css'

export function GroupExperience() {
  return (
    <section data-nav-theme="light" className={styles.experience} aria-labelledby="group-training">
      <div className={`${styles.container} ${styles.experienceGrid}`}>
        <div className={styles.experiencePhoto} data-classes-photo>
          <div className={styles.photoLayer} data-classes-parallax>
            <VisibleTrainingFilm film={groupFilm} className={styles.photoImage} />
          </div>
        </div>
        <div className={styles.experienceCopy}>
          <p className={styles.eyebrow}>The group experience</p>
          <h2 className={`${styles.sectionTitle} scroll-mt-24`} id="group-training">Find your<br /> rhythm.</h2>
          <p>Follow the instructor through a step sequence and use the group’s pace as a reference. Adjust the range and pace to suit you.</p>
        </div>
      </div>
    </section>
  )
}

export function FirstClassGuide() {
  return (
    <section data-nav-theme="light" className={styles.guide} aria-labelledby="first-class">
      <div className={`${styles.container} ${styles.guideGrid}`}>
        <h2 className={styles.sectionTitle} id="first-class">Your first<br /> class.</h2>
        <div>
          <ol className={styles.steps}>
            <li><h3>Choose your pace</h3><p>Compare the class formats and intensity in the timetable. If you’re new, a lower-intensity session can be a good place to start.</p></li>
            <li><h3>Bring the basics</h3><p>Bring water, a towel and clothes you can move in. Check with the gym if you’re unsure about footwear or equipment for your class.</p></li>
            <li><h3>Check in with your instructor</h3><p>Give yourself time to get settled. Let your instructor know it’s your first session and ask about adjustments if you need them.</p></li>
          </ol>
          <div className={styles.faq}>
            <details>
              <summary>Which memberships include classes?</summary>
              <p>Group classes are listed under the Pro and Elite plans. See the <Link href={sectionLinks.memberships}>membership options</Link> for details.</p>
            </details>
            <details>
              <summary>Where do I book?</summary>
              <p>Use the Book link next to a session in the <Link href={`#${sections.timetable}`}>timetable</Link> to open its booking page. The timetable shows sample sessions.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  )
}
