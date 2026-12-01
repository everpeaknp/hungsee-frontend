'use client'

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import styles from './ArenaExplore.module.css'

export default function ArenaTrainingZoneMotion({ children, zones }: {
  children: ReactNode
  zones: readonly { id: string; title: string }[]
}) {
  const stage = useRef<HTMLDivElement>(null)
  const [currentZone, setCurrentZone] = useState(0)
  const zoneCount = zones.length

  useEffect(() => {
    const stageElement = stage.current
    const section = stageElement?.parentElement
    if (!stageElement || !section || zoneCount < 2) return

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (min-height: 28rem)')
    let frame = 0
    let nearViewport = false
    let lastPosition = -1
    let lastZone = -1

    const update = () => {
      frame = 0

      const bounds = section.getBoundingClientRect()
      const travel = bounds.height - stageElement.offsetHeight
      if (travel <= 0) return

      const end = zoneCount - 1
      const distance = Math.max(0, Math.min(1, -bounds.top / travel)) * end
      // Ease in and out of the sticky stage while keeping travel between zones linear.
      const edgeDistance = Math.min(distance, end - distance)
      const edgeProgress = Math.min(1, edgeDistance / .28)
      const easedEdge = edgeDistance * edgeProgress * (2 - edgeProgress)
      const position = distance <= end / 2 ? easedEdge : end - easedEdge
      if (position === lastPosition) return

      lastPosition = position
      stageElement.style.setProperty('--zone-position', String(position))

      const index = Math.round(position)
      if (index !== lastZone) {
        lastZone = index
        setCurrentZone(index)
      }
    }

    const scheduleUpdate = () => {
      if (nearViewport && !frame) frame = requestAnimationFrame(update)
    }

    const visibility = new IntersectionObserver(([entry]) => {
      nearViewport = entry.isIntersecting
      scheduleUpdate()
    }, { rootMargin: '30% 0px' })
    const resize = new ResizeObserver(scheduleUpdate)

    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      nearViewport = false
      visibility.disconnect()
      resize.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
    }

    const syncMotion = () => {
      stop()
      section.toggleAttribute('data-pinned', motion.matches)

      if (motion.matches) {
        update()
        visibility.observe(section)
        resize.observe(stageElement)
        window.addEventListener('scroll', scheduleUpdate, { passive: true })
      } else {
        lastPosition = -1
        stageElement.style.removeProperty('--zone-position')
      }
    }

    motion.addEventListener('change', syncMotion)
    syncMotion()

    return () => {
      stop()
      motion.removeEventListener('change', syncMotion)
      section.removeAttribute('data-pinned')
      stageElement.style.removeProperty('--zone-position')
    }
  }, [zoneCount])

  function goToZone(index: number) {
    const stageElement = stage.current
    const section = stageElement?.parentElement
    if (!stageElement || !section || zoneCount < 2) return

    const bounds = section.getBoundingClientRect()
    const travel = bounds.height - stageElement.offsetHeight
    window.scrollTo({ top: window.scrollY + bounds.top + travel * index / (zoneCount - 1), behavior: 'smooth' })
  }

  return (
    <div ref={stage} className={styles.zoneStage}>
      {children}
      <nav className={styles.zoneNavigation} aria-label="Training zones">
        {zones.map(({ id, title }, index) => (
          <button
            key={id}
            type="button"
            aria-current={index === currentZone ? 'true' : undefined}
            onClick={() => goToZone(index)}
          >
            {title}
          </button>
        ))}
      </nav>
    </div>
  )
}
