'use client'

import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './About.module.css'
import { animateAboutHero } from './about-hero-motion'

export default function AboutMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const main = root.current
    if (!main) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(main)

    media.add({
      animated: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 64rem) and (pointer: fine)',
    }, ({ conditions }) => {
      if (!conditions?.animated) return
      const { desktop } = conditions

      const cleanUpHero = animateAboutHero(main, Boolean(desktop))

      main.querySelectorAll('[data-about-spread]').forEach(spread => {
        spread.querySelectorAll<HTMLElement>('[data-about-reveal]').forEach((photo, index) => {
          if (photo.getBoundingClientRect().top < window.innerHeight * .9) return

          gsap.fromTo(photo, { clipPath: desktop ? 'inset(0% 0% 18% 0%)' : 'inset(0% 0% 9% 0%)', opacity: .72 }, {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: desktop ? .72 : .46,
            delay: (desktop ? .09 : .04) * index,
            ease: 'power3.out',
            clearProps: 'clipPath,opacity',
            scrollTrigger: { trigger: photo, start: 'top 94%', once: true, fastScrollEnd: true },
          })
        })
      })

      if (desktop) {
        main.querySelectorAll<HTMLElement>('[data-about-parallax]').forEach(layer => {
          const drift = Number(layer.dataset.aboutParallax)
          gsap.fromTo(layer, { yPercent: -drift }, {
            yPercent: drift,
            ease: 'none',
            scrollTrigger: { trigger: layer.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })
      }

      const emphasis = main.querySelector('[data-about-emphasis]')
      if (emphasis) {
        gsap.from(emphasis, {
          color: '#cbd5e1',
          ease: 'none',
          scrollTrigger: {
            trigger: emphasis,
            start: desktop ? 'top 86%' : 'top 90%',
            end: desktop ? 'top 49%' : 'top 67%',
            scrub: true,
          },
        })
      }
      return cleanUpHero
    })

    return () => media.revert()
  }, [])

  return <main className={styles.about} id="about-main" tabIndex={-1} ref={root}>{children}</main>
}
