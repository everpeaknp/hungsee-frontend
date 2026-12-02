'use client'

import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Gallery.module.css'

export default function useGalleryMotion(collection: RefObject<HTMLElement | null>, showExhibition: boolean) {
  useLayoutEffect(() => {
    if (!collection.current || !showExhibition) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(collection.current)
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      wide: '(min-width: 900px) and (min-height: 600px)',
    }, context => {
      if (!context.conditions?.motion) return
      const wide = context.conditions.wide
      const select = context.selector!

      select('[data-gallery-spread]').forEach((spread: HTMLElement, index: number) => {
        const firstPhoto = spread.querySelector(`.${styles.photoMedia}`)
        if (!firstPhoto || firstPhoto.getBoundingClientRect().top < window.innerHeight * .83) return

        gsap.from(spread.querySelectorAll(`.${styles.photoMedia}`), {
          clipPath: wide && index % 2 ? 'inset(0 0 0 70%)' : 'inset(0 0 56% 0)',
          duration: wide ? .67 : .48,
          stagger: .075,
          clearProps: 'clipPath',
          ease: 'power3.out',
          scrollTrigger: { trigger: firstPhoto, start: 'top 93%', once: true },
        })
      })

      if (!wide) return

      const panorama = select('[data-gallery-panorama]')[0] as HTMLElement
      const frame = panorama.querySelector('[data-gallery-panorama-frame]')
      const caption = panorama.querySelector('[data-gallery-panorama-caption]')
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: frame, start: 'top 82%', end: 'top 19%', scrub: .24 },
      })

      timeline
        .fromTo(panorama, { '--panorama-expansion': 0 }, { '--panorama-expansion': 1, duration: 1 }, 0)
        .fromTo(caption, { clipPath: 'inset(100% 0 0 0)', yPercent: 22 }, {
          clipPath: 'inset(0% 0 0 0)', yPercent: 0, duration: .32,
        }, .68)

      const parallaxTargets = [...select('[data-gallery-parallax]'), frame].filter(Boolean) as HTMLElement[]
      for (const target of parallaxTargets) {
        gsap.fromTo(target.querySelector('img'), { scale: 1.09, yPercent: -2.6 }, {
          scale: 1.09,
          yPercent: 2.6,
          ease: 'none',
          scrollTrigger: { trigger: target, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      }
    })

    return () => media.revert()
  }, [collection, showExhibition])
}
