'use client'

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMediaVisibility } from '@/components/shared/useMediaVisibility'
import { playVideo } from '@/components/shared/useVisibleVideo'
import { selectTrainingVideo } from '@/components/shared/responsive-video'
import { sections } from '@/data/navigation'
import { classHeroSlides } from './classes-hero-content'
import ClassesHeroMedia, { classesPhoneFraming, type PlaybackStatus } from './ClassesHeroMedia'
import shared from './Classes.module.css'
import styles from './ClassesHero.module.css'

const transitionDuration = 240
const rotationInterval = 2600
const videoId = (slide: number) => `classes-training-film-${slide}`

export default function ClassesHero() {
  const hero = useRef<HTMLElement>(null)
  const film = useRef<HTMLDivElement>(null)
  const filmSilhouette = useId()
  const { visible, allowMotion } = useMediaVisibility(film, .15)
  const [{ current, outgoing, pending }, setSlides] = useState({ current: 0, outgoing: -1, pending: -1 })
  const activeMedia = classHeroSlides[current].media
  const [preference, setPreference] = useState<'auto' | 'play' | 'pause'>('auto')
  const paused = preference === 'pause'
  const [focusWithin, setFocusWithin] = useState(false)
  const [playback, setPlayback] = useState<PlaybackStatus>('paused')
  const dragStart = useRef<{ x: number; y: number } | null>(null)
  const playing = visible && !paused && (allowMotion || preference === 'play')
  const canRotate = classHeroSlides.length > 1 && visible && allowMotion && !paused && !focusWithin

  const advance = useCallback((step: number) => {
    const next = (current + step + classHeroSlides.length) % classHeroSlides.length
    if (playing) {
      setSlides(slides => ({ ...slides, pending: next }))
    } else {
      setPlayback('paused')
      setSlides({ current: next, outgoing: allowMotion ? current : -1, pending: -1 })
    }
  }, [allowMotion, current, playing])

  useEffect(() => {
    if (!canRotate) return
    const timer = window.setTimeout(() => advance(1), rotationInterval)
    return () => window.clearTimeout(timer)
  }, [advance, canRotate])

  const commitSlide = useCallback((next: number) => {
    setPlayback('paused')
    setSlides(slides => slides.pending === next
      ? { current: next, outgoing: allowMotion ? slides.current : -1, pending: -1 }
      : slides)
  }, [allowMotion])

  useEffect(() => {
    if (pending === -1) return
    // Keep the carousel moving with a still when the next clip buffers slowly.
    const timer = window.setTimeout(() => commitSlide(pending), 1200)
    return () => window.clearTimeout(timer)
  }, [commitSlide, pending])

  useEffect(() => {
    if (outgoing === -1) return
    const timer = window.setTimeout(() => {
      setSlides(slides => slides.outgoing === outgoing ? { ...slides, outgoing: -1 } : slides)
    }, transitionDuration)
    return () => window.clearTimeout(timer)
  }, [current, outgoing])

  function togglePlayback() {
    const media = film.current?.querySelector<HTMLVideoElement>('[data-current] video')
    if (!media || media.error) return
    const source = media.getAttribute('src') ?? selectTrainingVideo(activeMedia, classesPhoneFraming, media)
    if (!source) return
    if (media.paused) {
      setPreference('play')
      playVideo(media, source)
    } else {
      setPreference('pause')
      media.pause()
    }
  }

  useLayoutEffect(() => {
    const header = hero.current
    const media = header?.querySelector('[data-hero-media]')
    if (!header || !media) return

    gsap.registerPlugin(ScrollTrigger)
    const motion = gsap.matchMedia()

    motion.add({ animated: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 64rem)' }, ({ conditions }) => {
      if (!conditions?.animated) return
      const wide = conditions.wide
      const heading = header.querySelector('[data-hero-heading]')
      const footage = header.querySelector('[data-hero-footage]')
      if (!heading || !footage) return

      if (!window.location.hash && window.scrollY < 40) {
        const eyebrow = header.querySelector('[data-hero-eyebrow]')
        const frame = header.querySelector('[data-hero-frame]')
        const lines = heading.querySelectorAll('[data-active] [data-hero-line]')
        const details = header.querySelectorAll('[data-hero-detail]')

        if (eyebrow && frame && lines.length && details.length) {
          const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } })
            .from(eyebrow, { opacity: 0, duration: .38 })
            .from(lines, { yPercent: 110, stagger: wide ? .12 : .07, duration: wide ? .68 : .48 }, .09)
            .fromTo(frame, { clipPath: 'ellipse(0% 0% at 70% 46%)' }, {
              clipPath: 'ellipse(95% 114% at 70% 46%)', duration: wide ? 1.02 : .65, clearProps: 'clipPath',
            }, .15)
          if (wide) {
            entrance
              .from(media, { scale: 1.025, duration: 1.05, clearProps: 'transform' }, .15)
              .from(details, { opacity: 0, y: 12, stagger: .08, duration: .42 }, .72)
          }
        }
      }

      if (!wide) return
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: header, start: 'top top', end: 'bottom 30%', scrub: .35 },
      })
        .to(heading, { y: -18 }, 0)
        .to(footage, { yPercent: 3 }, 0)
    })

    return () => motion.revert()
  }, [])

  useLayoutEffect(() => {
    const labels = hero.current?.querySelectorAll<HTMLElement>(`.${styles.lineText}`)
    if (!labels?.length) return

    const fitLines = () => {
      for (const label of labels) {
        if (!label.parentElement || !label.offsetWidth) continue
        const scale = Math.min(1, (label.parentElement.clientWidth - 1) / label.offsetWidth)
        label.style.setProperty('--line-scale', String(scale))
      }
    }

    // Fit longer words inside the original line boxes and keep their height fixed.
    const observer = new ResizeObserver(fitLines)
    for (const label of labels) {
      observer.observe(label)
      if (label.parentElement) observer.observe(label.parentElement)
    }
    fitLines()
    return () => observer.disconnect()
  }, [])

  return (
    <header
      data-nav-theme="dark"
      className={styles.hero}
      style={{ '--transition-duration': `${transitionDuration}ms` } as React.CSSProperties}
      ref={hero}
      aria-labelledby="classes-title"
      onFocus={() => setFocusWithin(true)}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false) }}
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        advance(event.key === 'ArrowRight' ? 1 : -1)
      }}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest('a, button')) return
        dragStart.current = { x: event.clientX, y: event.clientY }
      }}
      onPointerUp={event => {
        if (!event.isPrimary) return
        const start = dragStart.current
        dragStart.current = null
        if (!start) return
        const dx = event.clientX - start.x
        const dy = event.clientY - start.y
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) advance(dx < 0 ? 1 : -1)
      }}
      onPointerCancel={() => { dragStart.current = null }}
      onPointerLeave={() => { dragStart.current = null }}
    >
      <div className={`${shared.container} ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`${shared.eyebrow} ${styles.slideStack}`} data-hero-eyebrow>
            {classHeroSlides.map(({ id, name }, index) => (
              <span key={id} className={styles.slideCopy} data-active={index === current || undefined} aria-hidden={index !== current}>
                <span className={styles.lineText}>Monster Gym <span className={styles.slash}>/</span> {name}</span>
              </span>
            ))}
          </p>
          <h1 className={`${styles.title} ${styles.slideStack}`} id="classes-title" data-hero-heading>
            {classHeroSlides.map(({ id, headline: [lead, emphasis] }, index) => {
              const hasPeriod = emphasis.endsWith('.')
              return (
                <span key={id} className={styles.slideCopy} data-active={index === current || undefined} aria-hidden={index !== current}>
                  <span className={styles.titleLead}>
                    <span data-hero-line><span className={styles.lineText}>{lead}</span></span>
                  </span>{' '}
                  <span className={styles.titleFinal}>
                    <span data-hero-line>
                      <span className={styles.lineText}>
                        {hasPeriod ? emphasis.slice(0, -1) : emphasis}
                        {hasPeriod && <span className={styles.period}>.</span>}
                      </span>
                    </span>
                  </span>
                </span>
              )
            })}
          </h1>
          <div className={styles.slideStack} data-hero-detail>
            {classHeroSlides.map(({ id, description }, index) => (
              <p
                key={id}
                className={`${styles.description} ${styles.slideCopy}`}
                data-active={index === current || undefined}
                aria-hidden={index !== current}
              >
                {description}
              </p>
            ))}
          </div>
          <div className={styles.actions} data-hero-detail>
            <Link className={shared.primaryLink} href={`#${sections.classDiscovery}`}>Explore classes <span aria-hidden="true">↘</span></Link>
            <Link className={styles.timetableLink} href={`#${sections.timetable}`}>View timetable</Link>
            <button
              type="button"
              className={styles.playback}
              style={{ visibility: playback !== 'unavailable' ? undefined : 'hidden' }}
              aria-controls={videoId(current)}
              aria-keyshortcuts="ArrowLeft ArrowRight"
              onClick={togglePlayback}
            >
              {playback === 'playing' ? 'Pause training video' : 'Play training video'}
            </button>
          </div>
        </div>
        <div className={styles.film} ref={film} data-hero-frame>
          <svg className={styles.clipDefinition} aria-hidden="true" focusable="false">
            <defs>
              <clipPath id={filmSilhouette} clipPathUnits="objectBoundingBox">
                <path d="M .25,.11 C .41,.008 .59,.053 .73,.064 C .86,.075 .94,.025 1,0 L 1,.96 C .88,.96 .81,.88 .67,.875 C .51,.87 .39,.983 .24,.95 C .104,.92 .028,.83 .038,.706 C .047,.589 -.003,.525 .023,.408 C .052,.278 .135,.184 .25,.11 Z" />
              </clipPath>
            </defs>
          </svg>
          <div className={styles.frame} style={{ clipPath: `url("#${filmSilhouette}")` }}>
            <div className={styles.footage} data-hero-footage>
              <div className={styles.media} data-hero-media>
                {classHeroSlides.map((slide, index) => {
                  const active = index === current
                  const preparing = playing && index === pending
                  if (!active && index !== outgoing && !preparing) return null
                  return (
                    <div
                      key={slide.id}
                      className={styles.media}
                      style={{
                        '--media-position': slide.position,
                        '--media-position-mobile': slide.mobilePosition,
                        '--media-position-phone': slide.phonePosition,
                      } as CSSProperties}
                      data-current={active || undefined}
                      data-preparing={preparing && index !== outgoing || undefined}
                      data-entering={active && outgoing !== -1 || undefined}
                      aria-hidden={!active}
                    >
                      <ClassesHeroMedia
                        slide={slide}
                        videoId={videoId(index)}
                        preparing={preparing}
                        onReady={preparing ? () => commitSlide(index) : undefined}
                        onFailure={preparing ? () => commitSlide(index) : undefined}
                        playing={active && playing}
                        onPlayback={active ? setPlayback : undefined}
                      />
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
