'use client'

import { useLayoutEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Classes.module.css'

export default function ClassesMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (!root.current) return

    gsap.registerPlugin(ScrollTrigger)
    const motion = gsap.matchMedia(root.current)

    motion.add({ animated: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 50rem) and (min-height: 40rem)' }, context => {
      if (!context.conditions?.animated) return
      const select = context.selector!
      const openingPhoto = select('[data-classes-opening-photo]')[0] as HTMLElement
      const alternate = select('[data-classes-alternate]')[0] as HTMLElement
      const imageListener = new AbortController()

      if (!window.location.hash && window.scrollY < 40) {
        gsap.timeline({ defaults: { ease: 'power3.out' } })
          .from(select('[data-classes-line]'), { yPercent: 110, stagger: .08, duration: .64 })
          .from(openingPhoto, { clipPath: 'inset(0 0 0 100%)', duration: .78 }, .18)
      }

      if (context.conditions.desktop) {
        const alternateImage = alternate.querySelector('img')
        const showAlternate = context.add('showAlternate', () => {
          gsap.fromTo(alternate, { visibility: 'visible', clipPath: 'inset(0 0 0 100%)' }, {
            clipPath: 'inset(0 0 0 0%)',
            ease: 'none',
            scrollTrigger: { trigger: openingPhoto, start: 'top 10%', end: 'top -15%', scrub: .35 },
          })
        })

        if (alternateImage?.naturalWidth) showAlternate()
        else alternateImage?.addEventListener('load', () => showAlternate(), {
          once: true,
          signal: imageListener.signal,
        })

        select('[data-classes-parallax]').forEach((layer: HTMLElement) => {
          gsap.fromTo(layer, { yPercent: -2.5 }, {
            yPercent: 2.5,
            ease: 'none',
            scrollTrigger: { trigger: layer.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })
      }

      select('[data-classes-photo]').forEach((photo: HTMLElement, index: number) => {
        if (photo.getBoundingClientRect().top < window.innerHeight * .88) return
        gsap.from(photo, {
          clipPath: index % 2 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)',
          duration: .7,
          delay: index % 2 ? .09 : 0,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: photo, start: 'top 95%', once: true },
        })
      })

      return () => imageListener.abort()
    })

    return () => motion.revert()
  }, [])

  return <main id="classes-main" className={styles.page} ref={root} tabIndex={-1}>{children}</main>
}
