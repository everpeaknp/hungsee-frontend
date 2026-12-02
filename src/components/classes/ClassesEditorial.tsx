import Link from 'next/link'
import ClassPhotography from './ClassPhotography'
import { groupPhoto, openingAlternate, openingPhoto } from './classes-content'
import styles from './Classes.module.css'

const heroSizes = '(max-width: 50rem) 100vw, (max-width: 100rem) 55vw, 870px'

export function ClassesOpening() {
  return (
    <section className={styles.opening} aria-labelledby="classes-title">
      <div className={`${styles.container} ${styles.openingGrid}`}>
        <div className={styles.openingCopy}>
          <p className={styles.eyebrow}>Group classes <span aria-hidden="true">/</span> Pokhara</p>
          <h1 id="classes-title" className={styles.heroTitle}>
            <span><span data-classes-line>Better</span></span>{' '}
            <span><span data-classes-line>When we</span></span>{' '}
            <span><span data-classes-line>Train.</span></span>
          </h1>
          <p className={styles.openingIntro}>Lift, find your rhythm, or go a round. Make time for training that feels better together.</p>
          <a className={styles.primaryLink} href="#class-timetable">Explore the timetable <span aria-hidden="true">↓</span></a>
        </div>
        <div className={styles.openingPhoto} data-classes-opening-photo>
          <ClassPhotography photo={openingPhoto} sizes={heroSizes} priority />
          <div className={styles.openingAlternate} data-classes-alternate aria-hidden="true">
            <ClassPhotography photo={openingAlternate} sizes={heroSizes} decorative />
          </div>
        </div>
      </div>
    </section>
  )
}

export function GroupExperience() {
  return (
    <section className={styles.experience} aria-labelledby="group-training">
      <div className={`${styles.container} ${styles.experienceGrid}`}>
        <div className={styles.experiencePhoto} data-classes-photo>
          <div className={styles.photoLayer} data-classes-parallax>
            <ClassPhotography photo={groupPhoto} sizes="(max-width: 50rem) 100vw, 62vw" />
          </div>
        </div>
        <div className={styles.experienceCopy}>
          <p className={styles.eyebrow}>The group experience</p>
          <h2 className={styles.sectionTitle} id="group-training">Find your<br /> rhythm.</h2>
          <p>Follow the instructor’s cues and use the group’s pace as a reference. Give yourself room to adjust the weight, effort or rest as you go.</p>
        </div>
      </div>
    </section>
  )
}

export function FirstClassGuide() {
  return (
    <section className={styles.guide} aria-labelledby="first-class">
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
              <p>Group classes are listed under the Pro and Elite plans. See the <Link href="/#memberships">membership options</Link> for details.</p>
            </details>
            <details>
              <summary>Where do I book?</summary>
              <p>Use the Book link next to a session in the <a href="#class-timetable">timetable</a> to open its booking page. The timetable shows sample sessions.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  )
}
