'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Classes.module.css'

export default function ClassesMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const main = root.current
    if (!main) return

    gsap.registerPlugin(ScrollTrigger)
    const motion = gsap.matchMedia(main)

    motion.add({ animated: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 50rem) and (min-height: 40rem)' }, context => {
      if (!context.conditions?.animated) return

      const threshold = window.innerHeight * .88
      const photoReveals = Array.from(main.querySelectorAll<HTMLElement>('[data-classes-photo]'), photo =>
        photo.getBoundingClientRect().top >= threshold ? photo : null,
      )

      if (context.conditions.desktop) {
        main.querySelectorAll<HTMLElement>('[data-classes-parallax]').forEach(layer => {
          const frame = layer.parentElement
          if (!frame) return

          gsap.fromTo(layer, { yPercent: -2.5 }, {
            yPercent: 2.5,
            ease: 'none',
            scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })
      }

      photoReveals.forEach((photo, index) => {
        if (!photo) return
        gsap.from(photo, {
          clipPath: index % 2 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)',
          duration: .7,
          delay: index % 2 ? .09 : 0,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: photo, start: 'top 95%', once: true },
        })
      })
    })

    return () => motion.revert()
  }, [])

  return <main id="classes-main" className={styles.page} ref={root} tabIndex={-1}>{children}</main>
}
