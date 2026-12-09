'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './HomePhotoCollage.module.css'

export default function HomePhotoCollageIntro() {
  const copy = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const content = copy.current
    if (!content) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(content)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      if (content.getBoundingClientRect().bottom <= 0) return

      gsap.from(content.querySelectorAll('[data-intro-reveal]'), {
        y: 16,
        opacity: 0,
        duration: .55,
        stagger: .085,
        ease: 'power2.out',
        scrollTrigger: { trigger: content, start: 'top 85%', once: true },
        clearProps: 'transform,opacity',
      })
    })

    return () => media.revert()
  }, [])

  return (
    <header data-nav-theme="light" className={styles.intro}>
      <div ref={copy} className={styles.introCopy}>
        <h2 id="home-collage-intro" className={styles.introTitle}>
          <span data-intro-reveal>Train hard.</span>{' '}
          <span data-intro-reveal>Grow together.</span>
        </h2>
        <p className={styles.introDescription} data-intro-reveal>
          At Monster Gym, there’s room to train at your own pace and people to push you further.
          Find your rhythm on the gym floor or in a group class.
        </p>
      </div>
    </header>
  )
}
