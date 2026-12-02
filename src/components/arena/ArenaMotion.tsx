'use client'

import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { arenaDesktopMotion, navbarHeight } from './arena-motion'
import styles from './Arena.module.css'

export default function ArenaMotion({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const main = mainRef.current
    if (!main) return

    gsap.registerPlugin(ScrollTrigger)
    const nav = document.querySelector<HTMLElement>('nav[aria-label="Main navigation"]')
    let refreshTimer: number | undefined
    let measureFrame: number | undefined
    let lastHeight = 0
    const measureNavbar = () => {
      const height = Math.round(nav?.getBoundingClientRect().height ?? 0)
      if (!height || height === lastHeight) return
      lastHeight = height
      main.style.setProperty('--arena-nav', `${height}px`)
      window.clearTimeout(refreshTimer)
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120)
    }
    const observer = new ResizeObserver(() => {
      window.cancelAnimationFrame(measureFrame ?? 0)
      measureFrame = window.requestAnimationFrame(measureNavbar)
    })
    if (nav) observer.observe(nav, { box: 'border-box' })
    measureNavbar()

    const media = gsap.matchMedia(main)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const hero = main.querySelector<HTMLElement>('[data-arena-hero]')
      const film = main.querySelector<HTMLElement>('[data-arena-film]')
      const experience = main.querySelector<HTMLElement>('[data-arena-experience]')

      if (hero) {
        gsap.timeline({ defaults: { ease: 'power3.out' } })
          .from('[data-arena-opening]', { yPercent: 110, duration: .58, stagger: .075 })
          .fromTo('[data-arena-hero-image]', { '--hero-photo-reveal': .92 }, { '--hero-photo-reveal': 0, duration: .88 }, .22)

        gsap.fromTo(hero, { '--hero-inset': 1 }, {
          '--hero-inset': 0,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 0, end: 'top 21%', scrub: true },
        })
      }

      if (film) {
        gsap.fromTo('[data-arena-film-frame]', { '--film-inset': 1 }, {
          '--film-inset': 0,
          ease: 'none',
          scrollTrigger: { trigger: film, start: 'top 85%', end: 'top 26%', scrub: true },
        })
      }

      if (experience) {
        gsap.fromTo('[data-arena-experience-line]', { yPercent: 72 }, {
          yPercent: 0,
          stagger: .13,
          ease: 'power2.out',
          scrollTrigger: { trigger: experience, start: 'top 86%', end: 'top 28%', scrub: true },
        })

        experience.querySelectorAll<HTMLElement>('[data-arena-reveal]').forEach((figure, index) => {
          const image = figure.querySelector('img')
          if (!image) return
          gsap.fromTo(figure, { '--experience-mask': 1 }, {
            '--experience-mask': 0,
            ease: 'none',
            scrollTrigger: { trigger: figure, start: 'top 94%', end: 'top 56%', scrub: true },
          })
          gsap.fromTo(image, { yPercent: index ? 3 : -3, scale: 1.09 }, {
            yPercent: index ? -3 : 3,
            scale: 1.09,
            ease: 'none',
            scrollTrigger: { trigger: figure, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })
      }
    })

    media.add(arenaDesktopMotion, () => {
      const panels = main.querySelectorAll<HTMLElement>('[data-arena-panel]')
      for (let index = 1; index < panels.length; index++) {
        const previous = panels[index - 1].querySelector('[data-arena-panel-surface]')
        if (!previous) continue
        gsap.fromTo(previous, { scale: 1 }, {
          scale: .955,
          ease: 'none',
          scrollTrigger: {
            trigger: panels[index],
            start: 'top 77%',
            end: () => `top top+=${navbarHeight(main) + 40}`,
            scrub: true,
          },
        })
      }
    })

    return () => {
      media.revert()
      observer.disconnect()
      window.cancelAnimationFrame(measureFrame ?? 0)
      window.clearTimeout(refreshTimer)
    }
  }, [])

  return <main ref={mainRef} id="main-content" className={styles.arena} tabIndex={-1}>{children}</main>
}
