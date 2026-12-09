'use client'

import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function useInterludeScroll(
  section: RefObject<HTMLElement | null>,
  setup: (element: HTMLElement) => void | (() => void),
) {
  useLayoutEffect(() => {
    const element = section.current
    if (!element) return

    const heading = element.querySelector('h2')
    const words = element.querySelectorAll<HTMLElement>('[data-interlude-width]')
    if (!heading || !words.length) return

    // Font fallback may be wider than Anton. Fit the painted text while preserving the line boxes.
    const fitText = () => {
      const widest = Math.max(...Array.from(words, word => word.offsetWidth))
      if (widest) heading.style.setProperty('--type-fit', String(Math.min(1, heading.clientWidth / widest)))
    }

    fitText()
    const sizing = new ResizeObserver(fitText)
    sizing.observe(heading)
    words.forEach(word => sizing.observe(word))

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(element)

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const cleanup = setup(element)
      let active = true

      if (document.fonts.status === 'loading') {
        void document.fonts.ready.then(() => {
          if (active) ScrollTrigger.refresh(true)
        })
      }

      return () => {
        active = false
        cleanup?.()
      }
    })

    return () => {
      media.revert()
      sizing.disconnect()
      heading.style.removeProperty('--type-fit')
    }
  }, [section, setup])
}
