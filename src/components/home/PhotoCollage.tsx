
'use client'

import { useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './PhotoCollage.module.css'

const anchorIndex = 7
const portraitMobile = '(max-width: 767px) and (orientation: portrait)'

type PhotoCollageProps = {
  photos: readonly {
    src: string
    grayscale?: boolean
  }[]
  heading: {
    id: string
    opening: string
    closing: string
  }
}

function distanceFromCenter(index: number, columns: number) {
  const column = index % columns - anchorIndex % columns
  const row =
    Math.floor(index / columns) -
    Math.floor(anchorIndex / columns)

  return column ** 2 + row ** 2
}

export default function PhotoCollage({
  photos,
  heading,
}: PhotoCollageProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const fieldRef = useRef<HTMLDivElement>(null)
  const openingRef = useRef<HTMLSpanElement>(null)
  const closingRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const track = trackRef.current
    const stage = stageRef.current
    const field = fieldRef.current
    const opening = openingRef.current
    const closing = closingRef.current

    if (!track || !stage || !field || !opening || !closing)
      return

    const tiles = Array.from(
      field.querySelectorAll<HTMLElement>(
        '[data-collage-tile]'
      )
    )

    const anchor = tiles[anchorIndex]

    if (!anchor) return

    gsap.registerPlugin(ScrollTrigger)

    const media = gsap.matchMedia()

    media.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        portraitMobile,
      },
      ({ conditions }) => {
        if (!conditions?.motion) return

        const columns = conditions.portraitMobile ? 3 : 5
        const surrounding = tiles
          .map((tile, index) => ({
            tile,
            index,
            distance: distanceFromCenter(index, columns),
          }))
          .filter(({ index }) => index !== anchorIndex)
          .sort((a, b) => a.distance - b.distance)

        track.setAttribute('data-scroll-motion', '')

        const timeline = gsap.timeline({
          paused: true,
        })

        // Opening text transition
        timeline
          .fromTo(
            opening,
            {
              opacity: 1,
              yPercent: 0,
            },
            {
              opacity: 0,
              yPercent: -30,
              duration: 0.14,
              ease: 'sine.inOut',
            },
            0.08
          )

          // Closing text transition
          .fromTo(
            closing,
            {
              opacity: 0,
              yPercent: 30,
            },
            {
              opacity: 1,
              yPercent: 0,
              duration: 0.15,
              ease: 'sine.inOut',
            },
            0.12
          )

          // Scale down the central photograph
          .fromTo(
            anchor,
            {
              scale: () =>
                Math.min(
                  field.clientWidth < 640 ? 3.4 : 2.6,
                  (0.9 * stage.clientWidth) / anchor.offsetWidth,
                  (0.84 * stage.clientHeight) /
                    anchor.offsetHeight
                ),
            },
            {
              scale: 1,
              duration: 0.54,
              ease: 'power2.inOut',
            },
            0.28
          )

        // Reveal surrounding photographs
        const firstReveal = 0.38
        const lastReveal = 0.78

        const stagger =
          (lastReveal - firstReveal) /
          Math.max(1, surrounding.length - 1)

        for (const [step, { tile }] of surrounding.entries()) {
          timeline.fromTo(
            tile,
            {
              scale: 0.24,
              opacity: 0,
            },
            {
              scale: 1,
              opacity: 1,
              duration: 0.22,
              ease: 'sine.inOut',
            },
            firstReveal + step * stagger
          )
        }

        // Synchronize animation with sticky positioning
        const trigger = ScrollTrigger.create({
          trigger: track,
          start: () =>
            `top ${getComputedStyle(stage).top}`,
          end: 'bottom bottom',
          animation: timeline,
          scrub: 0.75,
          invalidateOnRefresh: true,
        })

        // Recalculate when the layout changes
        let refreshFrame = 0

        const observer = new ResizeObserver(() => {
          cancelAnimationFrame(refreshFrame)

          refreshFrame = requestAnimationFrame(() => {
            trigger.refresh()
          })
        })

        observer.observe(track)
        observer.observe(stage)

        const page = track.parentElement?.parentElement

        if (page) observer.observe(page)

        return () => {
          cancelAnimationFrame(refreshFrame)
          observer.disconnect()
          track.removeAttribute('data-scroll-motion')
        }
      }
    )

    return () => media.revert()
  }, [photos])

  return (
    <div ref={trackRef} className={styles.track}>
      <div ref={stageRef} className={styles.stage}>
        <div ref={fieldRef} className={styles.field}>
          {photos.map(({ src, grayscale }, index) => (
            <div
              key={src}
              className={styles.tile}
              data-collage-tile
              data-anchor={index === anchorIndex}
              data-grayscale={grayscale}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes={
                  index === anchorIndex
                    ? `${portraitMobile} 90vw, 75vw`
                    : `${portraitMobile} 30vw, (max-width: 767px) 18vw, 16vw`
                }
                unoptimized={!src.startsWith('/')}
              />

              {index === anchorIndex && (
                <h2
                  id={heading.id}
                  className={styles.heading}
                  aria-label={`${heading.opening} ${heading.closing}`}
                >
                  <span
                    className={styles.headingMask}
                    aria-hidden="true"
                  >
                    <span
                      ref={openingRef}
                      data-collage-opening
                    >
                      {heading.opening}
                    </span>

                    <span ref={closingRef}>
                      {heading.closing}
                    </span>
                  </span>
                </h2>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
