'use client'

import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Arena.module.css'

export default function ArenaMotion({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const main = mainRef.current
    if (!main) return

    gsap.registerPlugin(ScrollTrigger)
    const navbars = Array.from(document.querySelectorAll<HTMLElement>('[data-public-navbar]'))
    const heights = new Map(navbars.map(nav => [nav, nav.offsetHeight]))
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let refreshTimer: number | undefined
    let measureFrame: number | undefined
    let lastHeight = 68

    const measureNavbar = () => {
      const height = Math.round(Math.max(0, ...heights.values()))
      if (!height || height === lastHeight) return false
      lastHeight = height
      main.style.setProperty('--arena-nav', `${height}px`)
      return true
    }

    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        const nav = entry.target as HTMLElement
        heights.set(nav, entry.borderBoxSize[0]?.blockSize ?? nav.offsetHeight)
      }
      if (measureFrame !== undefined) return
      measureFrame = window.requestAnimationFrame(() => {
        measureFrame = undefined
        if (!measureNavbar() || reducedMotion.matches) return
        window.clearTimeout(refreshTimer)
        refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120)
      })
    })
    for (const nav of navbars) observer.observe(nav, { box: 'border-box' })
    measureNavbar()

    const media = gsap.matchMedia(main)
    media.add({ animated: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 64rem)' }, ({ conditions }) => {
      if (!conditions?.animated) return
      const wide = conditions.wide
      const hero = main.querySelector<HTMLElement>('[data-arena-hero]')
      const film = main.querySelector<HTMLElement>('[data-arena-film]')
      const experience = main.querySelector<HTMLElement>('[data-arena-experience]')

      if (hero) {
        if (!window.location.hash && window.scrollY <= 40) {
          gsap.timeline({ defaults: { ease: 'power3.out' } })
            .from('[data-arena-opening]', { yPercent: 110, duration: wide ? .58 : .42, stagger: wide ? .075 : .055 })
            .fromTo('[data-arena-hero-image]', { '--hero-photo-reveal': .92 }, { '--hero-photo-reveal': 0, duration: wide ? .88 : .65 }, .22)
        }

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
          scrollTrigger: { trigger: film, start: 'top 85%', end: wide ? 'top 26%' : 'top 55%', scrub: true },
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
          if (wide) {
            gsap.fromTo(image, { yPercent: index ? 3 : -3, scale: 1.09 }, {
              yPercent: index ? -3 : 3,
              scale: 1.09,
              ease: 'none',
              scrollTrigger: { trigger: figure, start: 'top bottom', end: 'bottom top', scrub: true },
            })
          }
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

  return <main ref={mainRef} data-nav-theme="dark" id="main-content" className={styles.arena} tabIndex={-1}>{children}</main>
}
