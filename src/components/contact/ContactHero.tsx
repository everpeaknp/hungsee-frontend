'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './ContactHero.module.css'

export default function ContactHero() {
  const header = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = header.current
    if (!root) return

    gsap.registerPlugin(ScrollTrigger)
    const motion = gsap.matchMedia(root)

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { duration: 1, ease: 'none' },
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: .3 },
      })
        .to('[data-contact-hero-first]', { yPercent: -10 }, 0)
        .to('[data-contact-hero-second]', { yPercent: -17 }, 0)
        .to('[data-contact-hero-support]', { y: -9 }, 0)
    })

    return () => motion.revert()
  }, [])

  return (
    <header ref={header} className={styles.hero} data-nav-theme="dark">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Get in touch</p>
        <h1 className={styles.title}>
          <span className={`${styles.mask} ${styles.first}`} data-contact-hero-first>
            <span>Your next</span>
          </span>{' '}
          <span className={`${styles.mask} ${styles.second}`} data-contact-hero-second>
            <span>move.</span>
          </span>
        </h1>
        <p className={styles.statement} data-contact-hero-support>
          <span>Memberships, training or something else? We&apos;re here to help.</span>
        </p>
        <span className={styles.arrow} data-contact-hero-support aria-hidden="true">
          <span>↓</span>
        </span>
      </div>
    </header>
  )
}
