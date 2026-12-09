'use client'

import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

export function useMediaVisibility(target: RefObject<HTMLElement | null>, threshold: number) {
  const [inView, setInView] = useState(false)
  const [documentVisible, setDocumentVisible] = useState(false)
  const [allowMotion, setAllowMotion] = useState(false)

  useEffect(() => {
    const element = target.current
    if (!element) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateVisibility = () => setDocumentVisible(!document.hidden)
    const updateMotion = () => setAllowMotion(!motion.matches)
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting && entry.intersectionRatio >= threshold)
    }, { threshold })

    observer.observe(element)
    updateVisibility()
    updateMotion()
    document.addEventListener('visibilitychange', updateVisibility)
    motion.addEventListener('change', updateMotion)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', updateVisibility)
      motion.removeEventListener('change', updateMotion)
    }
  }, [target, threshold])

  return { visible: inView && documentVisible, allowMotion }
}
