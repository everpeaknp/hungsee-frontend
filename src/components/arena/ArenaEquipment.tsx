'use client'

/* eslint-disable @next/next/no-img-element -- Render Unsplash crops directly, as on the homepage. */
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, UIEvent } from 'react'
import { equipmentCategories } from '@/data/arena-content'
import styles from './ArenaExplore.module.css'

const equipmentCount = equipmentCategories.length
const categoryScrollBuffer = .07
const pinnedShowcase = '(min-width: 56rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)'

function scrollRange(track: HTMLDivElement, stage: HTMLDivElement) {
  const bounds = track.getBoundingClientRect()
  const inset = parseFloat(getComputedStyle(stage).top)
  return { start: bounds.top + window.scrollY - inset, travel: bounds.height - stage.offsetHeight }
}

function getSwipeIndex(list: HTMLUListElement) {
  const nextSlide = list.children[1]
  if (!(nextSlide instanceof HTMLElement) || nextSlide.offsetLeft <= 0) return 0

  const index = Math.round(list.scrollLeft / nextSlide.offsetLeft)
  return Math.max(0, Math.min(index, equipmentCount - 1))
}

export default function ArenaEquipment() {
  const track = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const photos = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const [swipeIndex, setSwipeIndex] = useState(0)

  useEffect(() => {
    const trackElement = track.current
    const stageElement = stage.current
    if (!trackElement || !stageElement) return

    const motion = window.matchMedia(pinnedShowcase)
    let frame = 0
    let lastProgress = -1
    let lastIndex = -1

    const update = () => {
      frame = 0

      if (!motion.matches) {
        if (lastIndex >= 0) {
          setActive(null)
          if (photos.current) setSwipeIndex(getSwipeIndex(photos.current))
        }
        lastProgress = -1
        lastIndex = -1
        trackElement.style.removeProperty('--equipment-parallax')
        return
      }

      const { start, travel } = scrollRange(trackElement, stageElement)
      if (travel <= 0) return

      const progress = Math.max(0, Math.min(1, (window.scrollY - start) / travel))
      if (progress === lastProgress) return
      lastProgress = progress
      trackElement.style.setProperty('--equipment-parallax', `${(progress - .5) * 32}px`)

      const position = progress * equipmentCount
      const index = Math.min(equipmentCount - 1, Math.floor(position))
      if (index === lastIndex) return

      // Hold the current category through small reversals near its boundary.
      const boundary = index > lastIndex ? lastIndex + 1 : lastIndex
      if (lastIndex >= 0 && Math.abs(position - boundary) < categoryScrollBuffer) return

      lastIndex = index
      setActive(index)
    }

    function scheduleUpdate() {
      if (!frame && (motion.matches || lastProgress >= 0)) frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    motion.addEventListener('change', scheduleUpdate)
    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(trackElement)
    scheduleUpdate()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      motion.removeEventListener('change', scheduleUpdate)
      observer.disconnect()
    }
  }, [])

  function updateSwipeIndex(event: UIEvent<HTMLUListElement>) {
    if (active === null) setSwipeIndex(getSwipeIndex(event.currentTarget))
  }

  const current = (active ?? swipeIndex) + 1

  return (
    <section className={styles.section} aria-labelledby="arena-equipment">
      <div ref={track} className={styles.equipmentTrack} style={{ '--equipment-count': equipmentCount } as CSSProperties}>
        <div ref={stage} className={styles.equipmentStage}>
          <header className={styles.equipmentHeader}>
            <h2 id="arena-equipment" className={styles.equipmentTitle}>Equipment showcase</h2>
            <div className={styles.equipmentIndicator}>
              <span className="sr-only">Category {current} of {equipmentCount}</span>
              <span aria-hidden="true">{String(current).padStart(2, '0')}</span>
              <span className={styles.equipmentRule} aria-hidden="true" />
              <span aria-hidden="true">{String(equipmentCount).padStart(2, '0')}</span>
            </div>
          </header>

          <ul
            ref={photos}
            className={styles.equipmentPhotos}
            aria-label="Equipment categories"
            tabIndex={active === null ? 0 : undefined}
            onScroll={updateSwipeIndex}
          >
            {equipmentCategories.map(({ id, title, photo }, index) => (
              <li
                key={id}
                className={styles.equipmentPhoto}
                data-equipment={id}
                data-active={index === (active ?? 0)}
                aria-hidden={active !== null && index !== active ? true : undefined}
              >
                <div className={styles.equipmentFrame}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                </div>
                <div className={styles.equipmentCaption}><h3>{title}</h3></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
