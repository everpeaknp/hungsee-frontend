'use client'

import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import styles from './Arena.module.css'

export default function ArenaFacilityReveals({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = section.current
    if (!element || !('IntersectionObserver' in window)) return

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    if (!motion.matches) return

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        if (motion.matches) {
          const revealTarget = entry.target.closest('article') ?? entry.target
          revealTarget.setAttribute('data-revealed', '')
        }
      }
    }, { threshold: .15 })

    element.querySelectorAll('[data-facility-photo]').forEach(photo => observer.observe(photo))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={section} id="equipment" className={`${styles.container} ${styles.facilities}`} aria-labelledby="facilities-title">
      {children}
    </section>
  )
}
