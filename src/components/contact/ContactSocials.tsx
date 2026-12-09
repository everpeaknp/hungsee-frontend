'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { business } from '@/data/business'
import styles from './ContactSocials.module.css'

export default function ContactSocials() {
  const headingId = useId()
  const section = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = section.current
    if (!root) return

    gsap.registerPlugin(ScrollTrigger)
    const motion = gsap.matchMedia(root)

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      if (root.getBoundingClientRect().top < window.innerHeight * .88) return

      gsap.timeline({
        scrollTrigger: { trigger: root, start: 'top 88%', once: true, fastScrollEnd: true },
      })
        .from('[data-social-title]', {
          yPercent: 108,
          duration: .65,
          stagger: .065,
          ease: 'power3.out',
          clearProps: 'transform',
        }, 0)
        .from('[data-social-link]', {
          y: 12,
          opacity: .65,
          duration: .42,
          stagger: .075,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }, .14)
    })

    return () => motion.revert()
  }, [])

  return (
    <section ref={section} className={styles.section} aria-labelledby={headingId} data-nav-theme="dark">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Stay connected</p>
          <h2 id={headingId} className={styles.title}>
            <span className={styles.mask}><span data-social-title>Follow the</span></span>{' '}
            <span className={styles.mask}><span className={styles.accent} data-social-title>grind.</span></span>
          </h2>
          <p className={styles.description}>Beyond the gym. Stay part of the community.</p>
        </div>
        <ul className={styles.links} role="list">
          <li data-social-link>
            <a className={styles.link} href={business.instagramUrl} target="_blank" rel="noreferrer">
              <span className={styles.instagram} aria-hidden="true" />
              Instagram<span className="sr-only"> (opens in a new tab)</span>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
