'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'
import { useInterludeScroll } from './useInterludeScroll'
import styles from './HomeTrainIntent.module.css'

function animateTitle(section: HTMLElement) {
  const title = section.querySelector('h2')
  if (!title) return

  gsap.fromTo(title, { '--entrance': 1 }, {
    '--entrance': 0,
    ease: 'power1.inOut',
    scrollTrigger: {
      trigger: section,
      start: 'top 88%',
      end: 'bottom 72%',
      scrub: .35,
    },
  })
}

export default function HomeTrainIntent() {
  const section = useRef<HTMLElement>(null)
  useInterludeScroll(section, animateTitle)

  return (
    <section ref={section} className={styles.section} data-nav-theme="dark" aria-labelledby="home-train-intent">
      <div className={styles.inner}>
        <h2 id="home-train-intent" className={styles.title}>
          <span className={styles.lead} data-interlude-width>Train with</span>{' '}
          <span className={styles.accent} data-interlude-width>Intent.</span>
        </h2>
      </div>
    </section>
  )
}
