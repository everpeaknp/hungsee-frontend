'use client'

import { useRef, useState } from 'react'

export function useHomeRail() {
  const rail = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)

  function syncIndex() {
    const track = rail.current
    const first = track?.firstElementChild
    const second = first?.nextElementSibling
    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement) || !track) return

    const step = second.offsetLeft - first.offsetLeft
    if (step > 0) setCurrent(Math.round(track.scrollLeft / step))
  }

  function goTo(index: number) {
    const track = rail.current
    const first = track?.firstElementChild
    const card = track?.children[index]
    if (!(first instanceof HTMLElement) || !(card instanceof HTMLElement) || !track) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: card.offsetLeft - first.offsetLeft, behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  function reset() {
    rail.current?.scrollTo({ left: 0, behavior: 'instant' })
    setCurrent(0)
  }

  return { rail, current, syncIndex, goTo, reset }
}
