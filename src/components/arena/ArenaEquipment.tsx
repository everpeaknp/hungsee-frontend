'use client'

import Image from 'next/image'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { equipmentCategories } from '@/data/arena-content'
import { arenaDesktopMotion, navbarHeight } from './arena-motion'
import arena from './Arena.module.css'
import styles from './ArenaEquipment.module.css'

const desktopExhibition = `${arenaDesktopMotion} and (pointer: fine), ${arenaDesktopMotion} and (pointer: none)`
const lastIndex = equipmentCategories.length - 1
const initialImageSizes = '(width < 40rem) 86vw, min(82vw, 92rem)'

function panelStep(track: HTMLOListElement) {
  const [first, second] = Array.from(track.children)
  if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return 0
  return second.offsetLeft - first.offsetLeft
}

function formatIndex(index: number) {
  return String(index + 1).padStart(2, '0')
}

export default function ArenaEquipment() {
  const [active, setActive] = useState(0)
  const [imageSizes, setImageSizes] = useState(initialImageSizes)
  const activeRef = useRef(0)
  const progressRef = useRef<HTMLSpanElement>(null)
  const nativeGeometry = useRef({ travel: 0, step: 0 })
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLOListElement>(null)

  function updateActive(index: number) {
    if (activeRef.current === index) return
    activeRef.current = index
    setActive(index)
  }

  useLayoutEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    const progress = progressRef.current
    if (!section || !viewport || !track || !progress) return

    const measureNative = () => {
      if (section.hasAttribute('data-equipment-motion')) return
      nativeGeometry.current = {
        travel: Math.max(0, viewport.scrollWidth - viewport.clientWidth),
        step: panelStep(track),
      }
    }

    const image = track.querySelector('img')
    const observer = new ResizeObserver(() => {
      measureNative()
      // offsetWidth includes the pinned image's overscan and excludes GSAP transforms.
      if (image?.offsetWidth) setImageSizes(`${image.offsetWidth}px`)
    })
    observer.observe(viewport)
    observer.observe(track)
    if (image) observer.observe(image)
    measureNative()

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(section)
    media.add(desktopExhibition, () => {
      section.setAttribute('data-equipment-motion', '')
      progress.style.removeProperty('transform')
      viewport.scrollLeft = 0
      let travel = 0
      let step = 0
      let top = 68
      const showProgress = gsap.quickSetter(progress, 'scaleX')

      function measure() {
        if (!section || !track || !viewport) return
        const nextTravel = Math.max(0, track.scrollWidth - viewport.clientWidth)
        step = panelStep(track)
        top = navbarHeight(section)
        if (travel === nextTravel) return
        travel = nextTravel
        section.style.setProperty('--equipment-travel', `${travel}px`)
      }

      measure()
      ScrollTrigger.addEventListener('refreshInit', measure)

      const move = gsap.to(track, {
        x: () => -travel,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: () => `top top+=${top}`,
          end: () => `+=${travel}`,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: trigger => {
            const offset = trigger.progress * travel
            updateActive(step ? Math.min(lastIndex, Math.round(offset / step)) : 0)
            showProgress(trigger.progress)
          },
        },
      })

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 86%',
          end: () => `top top+=${top}`,
          scrub: true,
        },
      })
        .fromTo('[data-equipment-heading]', { yPercent: 95 }, { yPercent: 0, ease: 'power2.out', duration: .65 }, 0)
        .fromTo(viewport, { '--equipment-entrance': 1 }, { '--equipment-entrance': 0, ease: 'power2.out', duration: .72 }, .18)

      track.querySelectorAll<HTMLElement>('[data-equipment-panel]').forEach((panel, index) => {
        const image = panel.querySelector('img')
        const title = panel.querySelector('[data-equipment-title]')
        const caption = panel.querySelector('[data-equipment-caption]')
        if (image) {
          gsap.fromTo(image, { xPercent: -2.5 }, {
            xPercent: 2.5,
            ease: 'none',
            scrollTrigger: { trigger: panel, containerAnimation: move, start: 'left right', end: 'right left', scrub: true },
          })
        }
        if (index > 0 && title) {
          gsap.fromTo(title, { yPercent: 98 }, {
            yPercent: 0,
            ease: 'power2.out',
            scrollTrigger: { trigger: panel, containerAnimation: move, start: 'left 72%', end: 'left 57%', scrub: true },
          })
        }
        if (index < lastIndex && caption) {
          gsap.fromTo(caption, { '--caption-exit': 0 }, {
            '--caption-exit': 1,
            ease: 'none',
            scrollTrigger: { trigger: panel, containerAnimation: move, start: 'left 6%', end: 'left 1%', scrub: true },
          })
        }
      })

      return () => {
        ScrollTrigger.removeEventListener('refreshInit', measure)
        section.removeAttribute('data-equipment-motion')
        section.style.removeProperty('--equipment-travel')
        progress.style.removeProperty('transform')
        updateActive(0)
        measureNative()
      }
    })

    return () => {
      media.revert()
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      section.querySelectorAll('img').forEach(image => { image.loading = 'eager' })
      observer.disconnect()
    }, { rootMargin: '1100px 0px' })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  function updateNativeProgress() {
    const section = sectionRef.current
    const viewport = viewportRef.current
    if (!section || !viewport || section.hasAttribute('data-equipment-motion')) return
    const { step, travel } = nativeGeometry.current
    const offset = viewport.scrollLeft
    const index = step ? Math.round(offset / step) : 0
    const atEnd = travel > 0 && offset >= travel - 1
    updateActive(atEnd ? lastIndex : Math.min(lastIndex, index))
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${travel > 0 ? Math.min(1, offset / travel) : 0})`
    }
  }

  function moveNative(direction: number) {
    const viewport = viewportRef.current
    if (!viewport) return
    const next = Math.max(0, Math.min(lastIndex, active + direction))
    viewport.scrollTo({
      left: next * nativeGeometry.current.step,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return (
    <section ref={sectionRef} data-nav-theme="light" className={styles.equipment} aria-labelledby="arena-equipment" data-arena-equipment>
      <div className={styles.stage} data-equipment-stage>
        <header className={`${arena.container} ${styles.header}`}>
          <div>
            <p className={styles.label}>The Arena</p>
            <h2 id="arena-equipment" className={styles.headingMask}>
              <span data-equipment-heading>Equipment showcase</span>
            </h2>
          </div>
          <div className={styles.navigation}>
            <span className={styles.counter} aria-label={`Equipment ${active + 1} of ${equipmentCategories.length}`}>
              {formatIndex(active)} <span aria-hidden="true">/</span> {formatIndex(lastIndex)}
            </span>
            <span className={styles.progress} aria-hidden="true">
              <span ref={progressRef} />
            </span>
            <div className={styles.controls}>
              <button type="button" aria-label="Previous equipment" disabled={active === 0} onClick={() => moveNative(-1)}>‹</button>
              <button type="button" aria-label="Next equipment" disabled={active === lastIndex} onClick={() => moveNative(1)}>›</button>
            </div>
          </div>
        </header>
        <div
          ref={viewportRef}
          className={styles.viewport}
          role="region"
          aria-label="Equipment exhibition"
          tabIndex={0}
          onScroll={updateNativeProgress}
        >
          <ol ref={trackRef} className={styles.track} data-equipment-track>
            {equipmentCategories.map(({ id, title, description, photo }, index) => (
              <li className={styles.panel} key={id} data-equipment-panel data-equipment={id}>
                <figure className={styles.photo}>
                  <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={imageSizes} fetchPriority="low" />
                </figure>
                <div className={styles.caption} data-equipment-caption>
                  <span className={styles.index} aria-hidden="true">{formatIndex(index)}</span>
                  <h3 className={styles.titleMask}><span data-equipment-title>{title}</span></h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
