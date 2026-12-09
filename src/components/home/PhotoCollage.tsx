'use client'

import { type CSSProperties, useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './PhotoCollage.module.css'

const compactLayout = '(max-width: 1023px)'

type Frame = readonly [
  left: number,
  top: number,
  width: number,
  ratio: string,
  focus: string,
]

type PhotoCollageProps = {
  photos: readonly {
    src: string
    anchor?: boolean
    grayscale?: boolean
    desktop: Frame
    portrait?: Frame
    landscape?: Frame
  }[]
  heading: {
    id: string
    opening: string
    closing: string
  }
}

// Mirror the field bounds, including its height cap and the anchor's animated opening scale.
const desktopField = 'min(102vw, 120rem, calc((100svh - 80px - 2 * clamp(.75rem, 2svh, 1.25rem)) / .52))'
const portraitField = 'min(101vw, 29rem, calc((100svh - 2 * clamp(.75rem, 2svh, 1.25rem)) / 1.62))'
const landscapeField = 'min(101vw, calc((100svh - 2 * clamp(.75rem, 2svh, 1.25rem)) / .38))'

function collageSizes(src: string, desktop: Frame, portrait = desktop, landscape = desktop, anchor = false) {
  const imageRatio = src.includes('-portrait-') ? 2 / 3 : 3 / 2
  function slot(frame: Frame, field: string, openingScale: number) {
    const [width, height] = frame[3].split('/').map(Number)
    const fraction = frame[2] / 100 * Math.max(1, imageRatio * height / width)
    return `calc(${Number((fraction * (anchor ? openingScale : 1)).toFixed(4))} * ${field})`
  }

  return `${compactLayout} and (orientation: landscape) ${slot(landscape, landscapeField, 1.16)}, ${compactLayout} ${slot(portrait, portraitField, 1.28)}, ${slot(desktop, desktopField, 1.95)}`
}

function frameVariables(layout: string, [left, top, width, ratio, focus]: Frame) {
  return {
    [`--${layout}-left`]: left,
    [`--${layout}-top`]: top,
    [`--${layout}-width`]: width,
    [`--${layout}-ratio`]: ratio,
    [`--${layout}-focus`]: focus,
  }
}

export default function PhotoCollage({ photos, heading }: PhotoCollageProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const anchorRef = useRef<HTMLDivElement>(null)
  const openingRef = useRef<HTMLSpanElement>(null)
  const closingRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const track = trackRef.current
    const stage = stageRef.current
    const anchor = anchorRef.current
    const opening = openingRef.current
    const closing = closingRef.current
    if (!track || !stage || !anchor || !opening || !closing) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(track)

    media.add(
      { motion: '(prefers-reduced-motion: no-preference)', compact: compactLayout },
      ({ conditions }) => {
        if (!conditions?.motion) return

        const selector = conditions.compact
          ? '[data-collage-tile][data-compact][data-anchor="false"]'
          : '[data-collage-tile][data-anchor="false"]'
        const surrounding = stage.querySelectorAll<HTMLElement>(selector)
        const reveal = conditions.compact
          ? { start: 0.13, window: 0.65, duration: 0.24 }
          : { start: 0.15, window: 0.67, duration: 0.19 }

        track.setAttribute('data-scroll-motion', '')
        const timeline = gsap.timeline({ paused: true })
        timeline
          .to(anchor, {
            '--opening-progress': 1,
            duration: conditions.compact ? 0.68 : 0.75,
            ease: 'power2.out',
          }, 0)
          .to(opening, {
            opacity: 0,
            yPercent: -85,
            duration: 0.13,
            ease: 'sine.inOut',
          }, 0.08)
          .fromTo(closing, { opacity: 0, yPercent: 85 }, {
            opacity: 1,
            yPercent: 0,
            duration: 0.14,
            ease: 'sine.inOut',
          }, 0.11)

        if (surrounding.length) {
          timeline.to(surrounding, {
            opacity: 1,
            scale: 1,
            duration: reveal.duration,
            stagger: { amount: reveal.window },
            ease: 'sine.out',
          }, reveal.start)
        }

        const entryLead = () => Math.min(72, stage.offsetHeight * 0.14)
        const stickyInset = () => parseFloat(getComputedStyle(stage).top)
        const pinTravel = () => track.offsetHeight - stage.offsetHeight

        const trigger = ScrollTrigger.create({
          id: 'training-collage',
          trigger: track,
          start: () => `top ${stickyInset() + entryLead()}px`,
          // Leave the completed collage on screen briefly before CSS sticky releases.
          end: () => `+=${entryLead() + pinTravel() * 0.85}`,
          animation: timeline,
          scrub: true,
        })

        const measure = () => [
          Math.round(track.getBoundingClientRect().top + window.scrollY),
          track.offsetHeight,
          stage.offsetWidth,
          stage.offsetHeight,
        ].join(':')
        let geometry = measure()
        let refreshFrame: number | undefined
        const observer = new ResizeObserver(() => {
          if (refreshFrame !== undefined) return
          refreshFrame = requestAnimationFrame(() => {
            refreshFrame = undefined
            const next = measure()
            if (next === geometry) return
            geometry = next
            trigger.refresh()
          })
        })

        observer.observe(track)
        observer.observe(stage)
        const main = track.closest('main')
        if (main) observer.observe(main)

        return () => {
          observer.disconnect()
          if (refreshFrame !== undefined) cancelAnimationFrame(refreshFrame)
          track.removeAttribute('data-scroll-motion')
        }
      }
    )

    return () => media.revert()
  }, [photos])

  return (
    <div ref={trackRef} data-nav-theme="light" className={styles.track}>
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.field}>
          {photos.map(({ src, anchor, grayscale, desktop, portrait, landscape }) => (
            <div
              key={src}
              ref={anchor ? anchorRef : undefined}
              className={styles.tile}
              data-collage-tile
              data-anchor={Boolean(anchor)}
              data-compact={portrait && landscape ? '' : undefined}
              data-grayscale={grayscale}
              style={{
                ...frameVariables('desktop', desktop),
                ...(portrait && frameVariables('portrait', portrait)),
                ...(landscape && frameVariables('landscape', landscape)),
              } as CSSProperties}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes={collageSizes(src, desktop, portrait, landscape, anchor)}
              />

              {anchor && (
                <h2
                  id={heading.id}
                  className={styles.heading}
                  aria-label={`${heading.opening} ${heading.closing}`}
                >
                  <span className={styles.headingMask} aria-hidden="true">
                    <span ref={openingRef} data-collage-opening>{heading.opening}</span>
                    <span ref={closingRef} data-collage-closing>{heading.closing}</span>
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
