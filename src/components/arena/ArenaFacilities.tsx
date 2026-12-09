'use client'

import { useCallback, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { facilities } from '@/data/arena-content'
import { navbarHeight } from './arena-motion'
import ArenaIntro from './ArenaIntro'
import arena from './Arena.module.css'
import styles from './ArenaFacilities.module.css'

const editorialQuery = '(min-width: 58rem) and (min-height: 39rem) and (prefers-reduced-motion: no-preference)'
const transitions = [.5, 1.45]
const revealDuration = .48
const sequenceDuration = 2.55
const scrollStorageKey = 'arena:scroll-position'
const lastIndex = facilities.length - 1
const clamp = gsap.utils.clamp(0, 1)

function formatIndex(index: number) {
  return String(index + 1).padStart(2, '0')
}

export default function ArenaFacilities() {
  const root = useRef<HTMLElement>(null)
  const showcase = useRef<HTMLDivElement>(null)
  const rail = useRef<HTMLDivElement>(null)
  const progressBar = useRef<HTMLSpanElement>(null)
  const seek = useRef<((index: number, behavior: ScrollBehavior) => void) | null>(null)
  const isPinned = useRef(false)
  const checkedRestoration = useRef(false)
  const activeIndex = useRef(0)
  const [active, setActive] = useState(0)

  const showScene = useCallback((index: number) => {
    if (activeIndex.current === index) return
    activeIndex.current = index
    setActive(index)
  }, [])

  const updateRail = useCallback(() => {
    const section = root.current
    const track = rail.current
    if (!section || !track || isPinned.current) return
    const [first, second] = track.children
    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) return

    const step = second.offsetLeft - first.offsetLeft
    const travel = track.scrollWidth - track.clientWidth
    showScene(step > 0 ? Math.min(lastIndex, Math.max(0, Math.round(track.scrollLeft / step))) : 0)
    section.style.setProperty('--facility-progress', String(travel > 0 ? clamp(track.scrollLeft / travel) : 0))
  }, [showScene])

  useLayoutEffect(() => {
    const section = root.current
    const frame = showcase.current
    const track = rail.current
    const bar = progressBar.current
    if (!section || !frame || !track || !bar) return

    const photos = Array.from(track.querySelectorAll<HTMLElement>('[data-facility-scene]'))
    const titles = Array.from(section.querySelectorAll<HTMLElement>('[data-scene-title]'))
    const images = Array.from(track.querySelectorAll<HTMLImageElement>('img'))
    const observer = new ResizeObserver(updateRail)
    observer.observe(track)
    updateRail()

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(section)
    media.add(editorialQuery, context => {
      let canceled = false

      // A restored scroll position can start below the pin and its preload margin.
      // Keep the native rail available until the three photos are ready.
      for (const image of images) image.loading = 'eager'
      void Promise.all(images.map(image => image.decode())).then(() => {
        if (canceled) return
        context.add(() => {
          isPinned.current = true
          section.setAttribute('data-facility-editorial', '')
          track.scrollLeft = 0
          showScene(0)

          const fit = () => {
            const navbar = navbarHeight(section)
            const surrounding = section.offsetHeight - frame.offsetHeight
            frame.style.setProperty('--facility-stage-height', `${Math.max(1, window.innerHeight - navbar - surrounding)}px`)
            return navbar
          }
          fit()

          const timeline = gsap.timeline({
            paused: true,
            defaults: { ease: 'none' },
            onUpdate: () => {
              const time = timeline.time()
              showScene(transitions.filter(start => time >= start + revealDuration * .5).length)
            },
          })

          timeline.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: sequenceDuration }, 0)
          transitions.forEach((start, index) => {
            timeline
              .fromTo(photos[index + 1], { clipPath: 'inset(0% 0% 100% 0%)' }, {
                clipPath: 'inset(0% 0% 0% 0%)', duration: revealDuration, ease: 'power1.inOut',
              }, start)
              .set(titles[index + 1], { yPercent: 24, opacity: 0 }, 0)
              .to(titles[index], { yPercent: -24, opacity: 0, duration: .22, ease: 'power1.in' }, start + .03)
              .to(titles[index + 1], { yPercent: 0, opacity: 1, duration: .24, ease: 'power1.out' }, start + .22)
          })

          const trigger = ScrollTrigger.create({
            trigger: section,
            pin: section,
            // The photo decode creates this pin after downstream triggers register.
            refreshPriority: 1,
            animation: timeline,
            start: () => `top ${fit()}px`,
            end: () => `+=${gsap.utils.clamp(650, 1120, window.innerHeight * 1.1)}`,
            scrub: true,
          })
          ScrollTrigger.refresh()

          seek.current = (index, behavior) => {
            const time = index === 0 ? 0 : transitions[index - 1] + revealDuration
            const distance = (trigger.end - trigger.start) * time / sequenceDuration
            window.scrollTo({ top: trigger.start + distance, behavior })
          }

          let hashFrame = 0
          const followHash = () => {
            const index = photos.findIndex(photo => `#${photo.id}` === window.location.hash)
            if (index < 0) return
            cancelAnimationFrame(hashFrame)
            hashFrame = requestAnimationFrame(() => seek.current?.(index, 'instant'))
          }
          window.addEventListener('hashchange', followHash)

          const rememberScroll = () => {
            try {
              sessionStorage.setItem(scrollStorageKey, String(window.scrollY))
            } catch {
              // The browser can still perform its default restoration without storage.
            }
          }
          window.addEventListener('pagehide', rememberScroll)

          // The browser can clamp its saved position before the spacers exist.
          const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
          let savedScroll: string | null = null
          try {
            savedScroll = sessionStorage.getItem(scrollStorageKey)
            sessionStorage.removeItem(scrollStorageKey)
          } catch {
            // An unavailable store must not prevent the pin from mounting.
          }
          if (!checkedRestoration.current && navigation?.type === 'reload' && savedScroll !== null && Number.isFinite(Number(savedScroll))) {
            window.scrollTo({ top: Number(savedScroll), behavior: 'instant' })
            ScrollTrigger.update()
          } else {
            followHash()
          }
          checkedRestoration.current = true

          return () => {
            window.removeEventListener('hashchange', followHash)
            window.removeEventListener('pagehide', rememberScroll)
            cancelAnimationFrame(hashFrame)
            seek.current = null
            isPinned.current = false
            section.removeAttribute('data-facility-editorial')
            frame.style.removeProperty('--facility-stage-height')
            updateRail()
          }
        })
      }, () => {
        // Leave the unpinned rail available if a photo fails to load.
      })

      return () => {
        canceled = true
      }
    })

    return () => {
      observer.disconnect()
      media.revert()
      section.style.removeProperty('--facility-progress')
    }
  }, [showScene, updateRail])

  function showPhoto(index: number) {
    index = Math.min(lastIndex, Math.max(0, index))
    const track = rail.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = reduced ? 'instant' : 'smooth'
    if (seek.current) {
      seek.current(index, behavior)
      return
    }
    const photo = track?.children[index]
    const first = track?.firstElementChild
    if (photo instanceof HTMLElement && first instanceof HTMLElement) {
      track?.scrollTo({ left: photo.offsetLeft - first.offsetLeft, behavior })
    }
  }

  function browseWithKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    showPhoto(activeIndex.current + (event.key === 'ArrowRight' ? 1 : -1))
  }

  return (
    <section ref={root} id="equipment" data-nav-theme="light" className={`${arena.facilities} ${styles.section}`} aria-labelledby="facilities-title">
      <div className={arena.container}>
        <ArenaIntro />

        <div ref={showcase} className={styles.showcase}>
          <div className={styles.stage} role="region" aria-label="Training environments" tabIndex={0} onKeyDown={browseWithKeys}>
            <div ref={rail} className={styles.scenes} onScroll={updateRail}>
              {facilities.map(({ id, title, photo }, index) => (
                <figure key={id} id={id} className={styles.photo} data-facility-scene aria-label={title} aria-hidden={active !== index}>
                  <Image src={photo.src} alt={photo.alt} fill loading={index === 0 ? 'eager' : 'lazy'}
                    sizes="(width < 58rem) 82vw, min(62vw, 55rem)"
                    style={{ objectPosition: photo.position }} />
                </figure>
              ))}
            </div>
          </div>

          <div className={styles.metadata}>
            <div className={styles.titleMask}>
              {facilities.map(({ id, title }, index) => (
                <h3 key={id} className={styles.title} data-scene-title aria-hidden={active !== index}>{title}</h3>
              ))}
            </div>

            <div className={styles.descriptions}>
              {facilities.map(({ id, description }, index) => (
                <p key={id} aria-hidden={active !== index}>{description}</p>
              ))}
            </div>

            <div className={styles.progressGroup}>
              <div className={styles.controls} role="group" aria-label="Browse training environments">
                <button type="button" onClick={() => showPhoto(active - 1)} aria-label="Previous environment" aria-disabled={active === 0}>←</button>
                <output aria-label="Scene">{formatIndex(active)} <span>/</span> {formatIndex(lastIndex)}</output>
                <button type="button" onClick={() => showPhoto(active + 1)} aria-label="Next environment" aria-disabled={active === lastIndex}>→</button>
              </div>
              <div className={styles.progress} aria-hidden="true"><span ref={progressBar} /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
