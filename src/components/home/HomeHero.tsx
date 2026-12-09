'use client'

import { useCallback, useContext, useEffect, useRef, useState, type CSSProperties } from 'react'
import Link from 'next/link'
import { useMediaVisibility } from '@/components/shared/useMediaVisibility'
import HomeHeroMedia, { prepareHeroPoster } from './HomeHeroMedia'
import { HomeIntroPending } from './HomeIntroContext'
import { SLIDES } from './home-content'
import styles from './HomeHero.module.css'

export default function HomeHero() {
  const hero = useRef<HTMLElement>(null)
  const introPending = useContext(HomeIntroPending)
  const { visible, allowMotion } = useMediaVisibility(hero, .1)
  const [{ currentSlide, outgoingSlide }, setSlides] = useState({ currentSlide: 0, outgoingSlide: -1 })
  const [focusWithin, setFocusWithin] = useState(false)
  const selection = useRef(0)
  const activeSlide = useRef(0)
  const indicators = useRef<(HTMLButtonElement | null)[]>([])
  const dragStartX = useRef<number | null>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const isDragging = useRef(false)
  const [isGrabbing, setIsGrabbing] = useState(false)
  const playing = visible && allowMotion
  const rotating = playing && !introPending && !focusWithin

  const goToSlide = useCallback(async (next: number, focus = false, isCanceled?: () => boolean) => {
    const request = ++selection.current
    if (next === activeSlide.current) return
    try {
      await prepareHeroPoster(SLIDES[next].media)
    } catch {
      // Leave the current slide visible if the replacement poster cannot load.
      return
    }
    if (isCanceled?.() || request !== selection.current) return

    hero.current?.querySelector<HTMLVideoElement>('[data-home-hero-active] video')?.pause()
    const outgoing = activeSlide.current
    activeSlide.current = next
    setSlides({ currentSlide: next, outgoingSlide: outgoing })
    if (focus && document.activeElement?.parentElement?.contains(indicators.current[next])) {
      indicators.current[next]?.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => () => { selection.current += 1 }, [])

  useEffect(() => {
    if (!rotating) return
    let canceled = false
    const next = (currentSlide + 1) % SLIDES.length
    const prepare = window.setTimeout(() => { void prepareHeroPoster(SLIDES[next].media).catch(() => {}) }, 3200)
    const advance = window.setTimeout(() => { void goToSlide(next, false, () => canceled) }, 5000)
    return () => {
      window.clearTimeout(prepare)
      window.clearTimeout(advance)
      canceled = true
    }
  }, [currentSlide, goToSlide, rotating])

  useEffect(() => {
    if (outgoingSlide === -1) return
    const timeout = window.setTimeout(() => setSlides(slides => ({ ...slides, outgoingSlide: -1 })), allowMotion ? 1000 : 0)
    return () => window.clearTimeout(timeout)
  }, [currentSlide, outgoingSlide, allowMotion])

  // ── Drag / Swipe handlers ──
  const SWIPE_THRESHOLD = 50

  const handleDragStart = (clientX: number) => {
    dragStartX.current = clientX
    isDragging.current = false
    setIsGrabbing(true)
  }

  const handleDragMove = (clientX: number) => {
    if (dragStartX.current === null) return
    if (Math.abs(clientX - dragStartX.current) > 5) isDragging.current = true
  }

  const handleDragEnd = (clientX: number) => {
    setIsGrabbing(false)
    if (dragStartX.current === null || !isDragging.current) { dragStartX.current = null; return }
    const delta = dragStartX.current - clientX
    if (delta > SWIPE_THRESHOLD) void goToSlide((currentSlide + 1) % SLIDES.length)
    else if (delta < -SWIPE_THRESHOLD) void goToSlide((currentSlide - 1 + SLIDES.length) % SLIDES.length)
    dragStartX.current = null
    isDragging.current = false
  }

  return (
    <section
      ref={hero}
      data-nav-theme="dark"
      aria-labelledby="home-title"
      onFocus={() => setFocusWithin(true)}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false) }}
      className={`${styles.hero} relative h-screen min-h-[700px] overflow-hidden bg-[#000000]`}
      style={{ cursor: isGrabbing ? 'grabbing' : 'grab', userSelect: 'none' }}
      onMouseDown={e => handleDragStart(e.clientX)}
      onMouseMove={e => { if (dragStartX.current !== null) handleDragMove(e.clientX) }}
      onMouseUp={e => handleDragEnd(e.clientX)}
      onMouseLeave={() => { if (dragStartX.current !== null) { setIsGrabbing(false); dragStartX.current = null } }}
      onTouchStart={event => {
        const touch = event.touches[0]
        touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
      }}
      onTouchCancel={() => { touchStart.current = null }}
      onTouchEnd={event => {
        const start = touchStart.current
        touchStart.current = null
        if (!start) return
        const touch = event.changedTouches[0]
        const distance = touch.clientX - start.x
        if (Math.abs(distance) <= SWIPE_THRESHOLD || Math.abs(distance) <= Math.abs(touch.clientY - start.y) * 1.25) return
        const step = distance < 0 ? 1 : -1
        void goToSlide((currentSlide + step + SLIDES.length) % SLIDES.length)
      }}
    >
      <h1 id="home-title" className="sr-only">Monster Gym in Pokhara | Strength Training and Group Fitness</h1>
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          aria-hidden="true"
          className={`${styles.background} absolute inset-0 ${i === currentSlide || i === outgoingSlide ? 'opacity-100' : 'opacity-0'}`}
          style={{ zIndex: i === currentSlide ? 10 : 0 }}
          data-home-hero-background
          data-home-hero-active={i === currentSlide || undefined}
          data-entering-slide={i === currentSlide && outgoingSlide !== -1 && allowMotion || undefined}
        >
          {(i === currentSlide || i === outgoingSlide) && (
            <HomeHeroMedia media={slide.media} initial={i === 0} playing={playing && i === currentSlide} />
          )}
          <div className="absolute inset-0 z-0" data-home-hero-shade={i === 0 || undefined}>
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.6) 40%, transparent 100%)' }} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,23,42,1) 0%, transparent 20%)' }} />
          </div>
        </div>
      ))}

      <div data-home-hero-entry className={`${styles.copy} relative z-20 h-full flex flex-col justify-center px-8 md:px-16 max-w-[1400px] mx-auto pt-20 pointer-events-none`}>
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            inert={i !== currentSlide}
            className={`${styles.slide} absolute transition-[opacity,transform] duration-700 motion-reduce:transition-none`}
            style={{
              opacity: i === currentSlide ? 1 : 0,
              transform: i === currentSlide ? 'translateX(0)' : 'translateX(-40px)',
              pointerEvents: i === currentSlide ? 'auto' : 'none'
            }}
          >
            <p className={styles.eyebrow} style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.25em', color: '#facc15', textTransform: 'uppercase' }}>{slide.eyebrow}</p>
            <h2 className={styles.title}>{slide.headline}</h2>
            <p className={styles.description}>{slide.sub}</p>

            <div className="flex flex-col sm:flex-row items-start gap-6 pointer-events-auto w-full max-w-[280px] sm:max-w-none">
              <Link
                href={slide.href}
                className="w-full sm:w-[280px] py-4 sm:py-5 flex items-center justify-center gap-4 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#0f172a] bg-white transition-colors duration-300 hover:bg-[#93c5fd]"
              >
                {slide.cta} <span className="text-xl leading-none">→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div data-home-hero-entry className={`${styles.controls} absolute bottom-12 left-1/2 -translate-x-1/2 md:translate-x-0 md:bottom-16 md:left-auto md:right-16 z-30 flex items-center gap-4 sm:gap-6 pointer-events-auto`}>
        <span
          aria-hidden="true"
          className={styles.currentIndex}
          style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', letterSpacing: '0.2em', color: '#cbd5e1' }}
        >0{currentSlide + 1}</span>
        <div className={`${styles.indicators} flex gap-2`} role="group" aria-label="Choose a hero slide">
          {SLIDES.map((slide, i) => (
            <button
              key={i}
              ref={element => { indicators.current[i] = element }}
              type="button"
              onClick={() => void goToSlide(i)}
              onKeyDown={event => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
                event.preventDefault()
                const step = event.key === 'ArrowRight' ? 1 : -1
                void goToSlide((i + step + SLIDES.length) % SLIDES.length, true)
              }}
              tabIndex={i === currentSlide ? 0 : -1}
              aria-current={i === currentSlide ? 'true' : undefined}
              className={`${styles.indicator} transition-[width,background-color] duration-300 motion-reduce:transition-none`}
              style={{ '--indicator-width': i === currentSlide ? '3rem' : '1rem', '--indicator-color': i === currentSlide ? '#ffffff' : 'rgba(255,255,255,0.3)' } as CSSProperties}
              aria-label={`Slide ${i + 1}: ${slide.headline}`}
            />
          ))}
        </div>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', letterSpacing: '0.2em', color: '#64748b' }}>0{SLIDES.length}</span>
      </div>
    </section>
  )
}
