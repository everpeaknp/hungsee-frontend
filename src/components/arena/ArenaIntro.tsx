'use client'

/* eslint-disable @next/next/no-img-element -- Render Unsplash crops directly, as on the homepage. */
import { useEffect, useRef } from 'react'
import { arenaIntroPhoto } from '@/data/arena-content'
import arena from './Arena.module.css'
import styles from './ArenaExplore.module.css'

export default function ArenaIntro() {
  const introRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const intro = introRef.current
    if (!intro) return

    if (!('IntersectionObserver' in window)) {
      intro.dataset.visible = 'true'
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          intro.dataset.visible = 'true'
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(intro)

    return () => observer.disconnect()
  }, [])

  return (
    <header ref={introRef} className={styles.intro}>
      <div className={styles.introCopy}>
        <div className={styles.titleMask}>
          <h2 id="facilities-title" className={styles.title}>Inside the Arena</h2>
        </div>
        <p className={`${arena.description} ${styles.introDescription}`}>
          Explore the spaces for training and recovery during your visit.
        </p>
      </div>
      <div className={styles.introPhoto} data-intro-photo>
        <img src={arenaIntroPhoto.src} alt={arenaIntroPhoto.alt} loading="lazy" decoding="async" />
      </div>
    </header>
  )
}
