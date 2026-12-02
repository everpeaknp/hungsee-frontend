'use client'

/* eslint-disable @next/next/no-img-element -- Preserve the existing Arena photography. */
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { equipmentCategories } from '@/data/arena-content'
import { arenaDesktopMotion, navbarHeight } from './arena-motion'
import arena from './Arena.module.css'
import styles from './ArenaEquipment.module.css'

const desktopExhibition = `${arenaDesktopMotion} and (pointer: fine), ${arenaDesktopMotion} and (pointer: none)`
const lastIndex = equipmentCategories.length - 1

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
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLOListElement>(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!section || !viewport || !track) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(section)
    media.add(desktopExhibition, () => {
      section.setAttribute('data-equipment-motion', '')
      section.style.removeProperty('--native-progress')
      viewport.scrollLeft = 0
      let travel = 0
      let step = 0
      let refreshFrame: number | undefined

      function measure() {
        if (!section || !track || !viewport) return
        travel = Math.max(0, track.scrollWidth - viewport.clientWidth)
        step = panelStep(track)
        section.style.setProperty('--equipment-travel', `${travel}px`)
      }

      function refresh() {
        if (refreshFrame !== undefined) return
        refreshFrame = window.requestAnimationFrame(() => {
          refreshFrame = undefined
          ScrollTrigger.refresh()
        })
      }

      measure()
      ScrollTrigger.addEventListener('refreshInit', measure)

      const move = gsap.to(track, {
        x: () => -travel,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: () => `top top+=${navbarHeight(section)}`,
          end: () => `+=${travel}`,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: trigger => {
            const offset = trigger.progress * travel
            setActive(step ? Math.min(lastIndex, Math.round(offset / step)) : 0)
            section.style.setProperty('--equipment-progress', String(trigger.progress))
          },
        },
      })

      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 86%',
          end: () => `top top+=${navbarHeight(section)}`,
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

      const observer = new ResizeObserver(refresh)
      observer.observe(viewport)
      observer.observe(track)
      track.addEventListener('load', refresh, true)
      refresh()

      return () => {
        observer.disconnect()
        track.removeEventListener('load', refresh, true)
        ScrollTrigger.removeEventListener('refreshInit', measure)
        if (refreshFrame !== undefined) window.cancelAnimationFrame(refreshFrame)
        section.removeAttribute('data-equipment-motion')
        section.style.removeProperty('--equipment-travel')
        section.style.removeProperty('--equipment-progress')
        setActive(0)
      }
    })

    return () => media.revert()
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
    const track = trackRef.current
    if (!section || !viewport || !track || section.hasAttribute('data-equipment-motion')) return
    const step = panelStep(track)
    const travel = viewport.scrollWidth - viewport.clientWidth
    const index = step ? Math.round(viewport.scrollLeft / step) : 0
    const atEnd = travel > 0 && viewport.scrollLeft >= travel - 1
    setActive(atEnd ? lastIndex : Math.min(lastIndex, index))
    section.style.setProperty('--native-progress', String(travel > 0 ? Math.min(1, viewport.scrollLeft / travel) : 0))
  }

  function moveNative(direction: number) {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return
    const next = Math.max(0, Math.min(lastIndex, active + direction))
    viewport.scrollTo({
      left: next * panelStep(track),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return (
    <section ref={sectionRef} className={styles.equipment} aria-labelledby="arena-equipment" data-arena-equipment>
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
              <span />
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
                  <img src={photo.src} alt={photo.alt} loading={index < 2 ? 'eager' : 'lazy'} fetchPriority="low" decoding="async" />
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
