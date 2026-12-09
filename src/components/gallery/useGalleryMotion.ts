'use client'

import { useEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { GalleryCategory } from './gallery-content'

export default function useGalleryMotion(grid: RefObject<HTMLDivElement | null>, category: GalleryCategory) {
  useEffect(() => {
    const mosaic = grid.current
    if (!mosaic) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(mosaic)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const viewport = window.innerHeight
      const tiles = Array.from(mosaic.querySelectorAll<HTMLElement>('[data-gallery-tile]'))
        .filter(tile => tile.getBoundingClientRect().top >= viewport)
      const active = new Set<gsap.core.Tween>()
      let disposed = false
      let lastY = window.scrollY
      let lastUpdate = performance.now()

      function finishOnFastScroll() {
        const now = performance.now()
        const y = window.scrollY
        if (active.size && Math.abs(y - lastY) > Math.max(45, (now - lastUpdate) * 2.1)) {
          active.forEach(tween => tween.progress(1))
        }
        lastY = y
        lastUpdate = now
      }

      // Mask a tile only once it is near the viewport and its image is available.
      // On a jump or a fast fling, already-painted tiles stay visible.
      ScrollTrigger.batch(tiles, {
        start: 'top 107%',
        interval: .04,
        batchMax: 4,
        once: true,
        onEnter(batch, triggers) {
          if (disposed) return
          const masks = batch.flatMap((tile, index) => {
            const mask = tile.querySelector<HTMLElement>('[data-gallery-media]')
            const image = mask?.querySelector('img')
            const nearEntry = tile.getBoundingClientRect().top > window.innerHeight * .68
            const fast = Math.abs(triggers[index].getVelocity()) > 2100
            return mask && image?.complete && image.naturalWidth && nearEntry && !fast ? [mask] : []
          })
          if (!masks.length) return

          const tween = gsap.fromTo(masks, {
            clipPath: 'inset(100% 0% 0% 0%)',
            '--photo-zoom': 1.08,
          }, {
            clipPath: 'inset(0% 0% 0% 0%)',
            '--photo-zoom': 1,
            duration: .92,
            stagger: .08,
            ease: 'power3.out',
            clearProps: 'clipPath,--photo-zoom',
            onComplete: () => { active.delete(tween) },
          })
          active.add(tween)
        },
      })

      window.addEventListener('scroll', finishOnFastScroll, { passive: true })
      return () => {
        disposed = true
        window.removeEventListener('scroll', finishOnFastScroll)
        active.forEach(tween => tween.revert())
        active.clear()
      }
    })

    return () => media.revert()
  }, [grid, category])
}
