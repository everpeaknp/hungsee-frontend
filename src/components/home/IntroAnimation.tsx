'use client'

import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { gsap } from 'gsap'
import SmoothScrollProvider from '@/providers/SmoothScrollProvider'
import { HomeIntroPending } from './HomeIntroContext'
import styles from './IntroAnimation.module.css'

const sessionKey = 'monster-gym-intro-seen'
const reducedMotion = '(prefers-reduced-motion: reduce)'
const wordmark = 'MONSTER'
const fontSize = 100

// The browser runs this during the initial HTML parse. The cover fails open if hydration stalls.
const primeIntro = `(() => {
  const cover = document.getElementById('home-intro');
  if (!cover || location.hash || scrollY || document.hidden || matchMedia(${JSON.stringify(reducedMotion)}).matches) return;
  try { if (sessionStorage.getItem(${JSON.stringify(sessionKey)})) return; } catch { return; }
  cover.dataset.introPhase = 'boot';
  setTimeout(() => {
    if (cover.dataset.introPhase !== 'boot') return;
    delete cover.dataset.introPhase;
    cover.dispatchEvent(new Event('intro-boot-expired'));
  }, 450);
})()`

export default function IntroAnimation({ children }: { children: ReactNode }) {
  const overlay = useRef<HTMLDivElement>(null)
  const page = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const word = useRef<SVGTextElement>(null)
  const reveal = useRef<SVGRectElement>(null)
  const face = useRef<SVGUseElement>(null)
  const aperture = useRef<SVGUseElement>(null)
  const skip = useRef<HTMLButtonElement>(null)
  const dismiss = useRef<(() => void) | null>(null)
  const [pending, setPending] = useState(true)
  const id = useId()
  const typeId = `${id}-type`
  const wipeId = `${id}-wipe`
  const maskId = `${id}-mask`

  useEffect(() => {
    const cover = overlay.current
    const content = page.current
    const surface = svg.current
    const text = word.current
    const wipe = reveal.current
    const brand = face.current
    const windowMask = aperture.current
    const skipButton = skip.current
    if (!cover || !content || !surface || !text || !wipe || !brand || !windowMask || !skipButton) return

    const motion = matchMedia(reducedMotion)
    const poster = content.querySelector<HTMLImageElement>('[data-home-hero-poster]')
    const shade = content.querySelector<HTMLElement>('[data-home-hero-shade]')
    const entry = content.querySelectorAll<HTMLElement>('[data-home-hero-entry], [data-public-navbar]')
    let context: gsap.Context | undefined
    let resize: ResizeObserver | undefined
    let finished = false

    function clear() {
      context?.revert()
      resize?.disconnect()
      dismiss.current = null
      cover?.removeEventListener('intro-boot-expired', finish)
      motion.removeEventListener('change', finish)
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', onScroll)
    }

    function release() {
      cover?.removeAttribute('data-intro-phase')
      if (content) content.inert = false
    }

    function finish() {
      if (finished) return
      finished = true
      const restoreFocus = document.activeElement === skipButton
      clear()
      release()
      setPending(false)
      if (restoreFocus) content?.querySelector<HTMLElement>('main')?.focus({ preventScroll: true })
    }

    function onVisibility() {
      if (document.hidden) finish()
    }

    function onScroll() {
      if (scrollY) finish()
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      event.preventDefault()
      finish()
    }

    function dispose() {
      if (finished) return
      finished = true
      clear()
      // Leave the bootstrap cover available if React replays this effect before setup completes.
      if (cover?.dataset.introPhase === 'running') release()
    }

    if (cover.dataset.introPhase !== 'boot' || motion.matches || !poster || !shade || scrollY) {
      queueMicrotask(finish)
      return dispose
    }

    cover.addEventListener('intro-boot-expired', finish)
    motion.addEventListener('change', finish)
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', onScroll, { passive: true })
    dismiss.current = finish

    const canvas = document.createElement('canvas').getContext('2d')
    const [font] = getComputedStyle(text).fontFamily.split(',')
    const fontSpec = `${fontSize}px ${font}`

    void document.fonts.load(fontSpec, wordmark).then(fonts => {
      if (finished) return
      if (cover.dataset.introPhase !== 'boot' || !fonts.length || !canvas) {
        finish()
        return
      }

      canvas.font = fontSpec
      const ink = canvas.measureText(wordmark)
      const width = ink.actualBoundingBoxLeft + ink.actualBoundingBoxRight
      const height = ink.actualBoundingBoxAscent + ink.actualBoundingBoxDescent
      if (!width || !height) {
        finish()
        return
      }

      const left = -ink.actualBoundingBoxLeft
      const top = -ink.actualBoundingBoxAscent
      const teeWidth = canvas.measureText('T').width
      // This rectangle sits entirely inside Anton's T stem, clear of its edges and cap.
      const stemX = canvas.measureText('MONS').width + teeWidth / 2
      const stemY = top + height * .59
      const state = { reveal: 0, footage: 0, push: 0 }
      let frame = measure()

      function measure() {
        const { width: viewportWidth, height: viewportHeight } = surface!.getBoundingClientRect()
        const portrait = viewportWidth / viewportHeight < .82
        const wordWidth = viewportWidth * (portrait ? .9 : .88)
        const naturalHeight = wordWidth * height / width
        const wordHeight = Math.min(
          portrait ? Math.max(naturalHeight, viewportWidth * .34) : naturalHeight,
          viewportHeight * .38,
        )
        const scaleX = wordWidth / width
        const scaleY = wordHeight / height
        const x = (viewportWidth - wordWidth) / 2
        const y = (viewportHeight - wordHeight) / 2
        const pivotX = x + (stemX - left) * scaleX
        const pivotY = y + (stemY - top) * scaleY
        const finalScale = 1.1 * Math.max(
          Math.max(pivotX, viewportWidth - pivotX) / (teeWidth * .17 * scaleX),
          Math.max(pivotY, viewportHeight - pivotY) / (height * .20 * scaleY),
        )
        return { x, y, wordHeight, scaleX, scaleY, pivotX, pivotY, finalScale }
      }

      function render() {
        const { x, y, wordHeight, scaleX, scaleY, pivotX, pivotY, finalScale } = frame
        const wordTransform = `translate(${x} ${y}) scale(${scaleX} ${scaleY}) translate(${-left} ${-top})`
        const zoom = finalScale ** state.push
        brand!.setAttribute('transform', wordTransform)
        brand!.setAttribute('opacity', String(1 - state.footage))
        wipe!.setAttribute('y', String(y + wordHeight * (1 - state.reveal)))
        wipe!.setAttribute('height', String(wordHeight * state.reveal))
        windowMask!.setAttribute('opacity', String(state.footage))
        windowMask!.setAttribute('transform',
          `translate(${pivotX} ${pivotY}) scale(${zoom}) translate(${-pivotX} ${-pivotY}) ${wordTransform}`)
      }

      try { sessionStorage.setItem(sessionKey, 'true') } catch {
        finish()
        return
      }

      cover.dataset.introPhase = 'running'
      content.inert = true
      resize = new ResizeObserver(() => {
        frame = measure()
        render()
      })
      resize.observe(surface)
      render()

      context = gsap.context(() => {
        gsap.set([shade, ...entry], { opacity: 0 })
        gsap.timeline({ onUpdate: render, onComplete: finish })
          .to(state, { reveal: 1, duration: .4, ease: 'power3.out' }, 0)
          .call(() => {
            const video = poster.closest('[data-home-hero-background]')?.querySelector('video')
            if (!poster.naturalWidth && (!video || video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA)) finish()
          }, [], .4)
          .to(state, { footage: 1, duration: .16, ease: 'sine.inOut' }, .4)
          .to(state, { push: 1, duration: .8, ease: 'power2.inOut' }, 1.2)
          .to(skipButton, { opacity: 0, duration: .18, ease: 'sine.in' }, 1.62)
          .to(shade, { opacity: 1, duration: .28, ease: 'sine.inOut' }, 1.72)
          .to(entry, { opacity: 1, duration: .25, ease: 'sine.out' }, 1.75)
      }, cover)
    }).catch(finish)

    return dispose
  }, [])

  return (
    <HomeIntroPending.Provider value={pending}>
      <div id="home-intro" ref={overlay} className={styles.overlay} suppressHydrationWarning>
        <svg ref={svg} className={styles.surface} aria-hidden="true">
          <defs>
            <text ref={word} id={typeId} className={styles.wordmark} fontSize={fontSize}>{wordmark}</text>
            <clipPath id={wipeId}>
              <rect ref={reveal} width="100%" height="0" />
            </clipPath>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              <rect width="100%" height="100%" fill="white" />
              <use ref={aperture} href={`#${typeId}`} fill="black" opacity="0" />
            </mask>
          </defs>
          <rect width="100%" height="100%" className={styles.cover} mask={`url(#${maskId})`} />
          <g clipPath={`url(#${wipeId})`}>
            <use ref={face} href={`#${typeId}`} className={styles.face} />
          </g>
        </svg>
        <button ref={skip} className={styles.skip} type="button" onClick={() => dismiss.current?.()}>
          Skip intro
        </button>
      </div>
      <script dangerouslySetInnerHTML={{ __html: primeIntro }} />
      <div ref={page} className={styles.page}>{children}</div>
      {!pending && <SmoothScrollProvider />}
    </HomeIntroPending.Provider>
  )
}
