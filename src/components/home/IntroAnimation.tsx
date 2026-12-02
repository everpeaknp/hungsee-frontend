
'use client'

/* eslint-disable @next/next/no-img-element */

import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { gsap } from 'gsap'
import styles from './IntroAnimation.module.css'

const sessionKey = 'monster-gym-intro-seen'
const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

const openingPhotos = [
  '/images/arena/floor.webp',
  '/images/arena/intro.webp',
]

const bootstrap = `(() => {
  const shell = document.currentScript.parentElement;

  try {
    if (
      document.readyState !== 'loading' ||
      sessionStorage.getItem(${JSON.stringify(sessionKey)}) ||
      matchMedia(${JSON.stringify(reducedMotionQuery)}).matches
    ) return;

    shell.setAttribute('data-intro-active', '');

    setTimeout(() => {
      if (!shell.hasAttribute('data-intro-managed')) {
        shell.removeAttribute('data-intro-active');
      }
    }, 4000);

    for (const source of ${JSON.stringify(openingPhotos)}) {
      const photo = new Image();
      photo.fetchPriority = 'high';
      photo.src = source;
    }
  } catch {}
})();`

export default function IntroAnimation({
  children,
}: {
  children: ReactNode
}) {
  const shellRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const wordmarkRef = useRef<HTMLSpanElement>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  const shouldPlay = useRef<boolean | null>(null)

  useLayoutEffect(() => {
    const shell = shellRef.current
    const overlay = overlayRef.current
    const frame = frameRef.current
    const wordmark = wordmarkRef.current
    const page = pageRef.current

    if (!shell || !overlay || !frame || !wordmark || !page)
      return

    shouldPlay.current ??=
      shell.hasAttribute('data-intro-active')

    if (!shouldPlay.current) return

    const motion = window.matchMedia(reducedMotionQuery)

    if (motion.matches) {
      shouldPlay.current = false
      shell.removeAttribute('data-intro-active')
      return
    }

    const images = Array.from(
      frame.querySelectorAll<HTMLImageElement>('img')
    )

    const letters = Array.from(
      wordmark.querySelectorAll<HTMLElement>(
        '[data-intro-letter]'
      )
    )

    const previousOverflow = document.body.style.overflow
    const previousInert = page.inert

    let timeline: gsap.core.Timeline | undefined
    let context: gsap.Context | undefined
    let deadline: number | undefined
    let closed = false

    shell.setAttribute('data-intro-active', '')
    shell.setAttribute('data-intro-managed', '')

    document.body.style.overflow = 'hidden'
    page.inert = true

    const close = () => {
      if (closed) return

      closed = true

      window.clearTimeout(deadline)
      motion.removeEventListener('change', onMotionChange)

      shell.removeAttribute('data-intro-active')
      shell.removeAttribute('data-intro-managed')

      timeline?.kill()
      context?.revert()

      document.body.style.overflow = previousOverflow
      page.inert = previousInert
    }

    const finish = () => {
      shouldPlay.current = false

      try {
        sessionStorage.setItem(sessionKey, 'true')
      } catch {}

      close()
    }

    const onMotionChange = () => {
      if (motion.matches) finish()
    }

    motion.addEventListener('change', onMotionChange)

    // Prevent the intro from blocking the page
    // if the images take too long to load.
    deadline = window.setTimeout(finish, 1800)

    const photos = images.map((image, index) => {
      image.src = openingPhotos[index]
      return image.decode()
    })

    void Promise.all(photos)
      .then(() => {
        if (closed) return

        window.clearTimeout(deadline)
        deadline = window.setTimeout(finish, 6000)

        context = gsap.context(() => {
          // Initial image states
          gsap.set(images, {
            autoAlpha: 0,
          })

          gsap.set(images[0], {
            autoAlpha: 1,
          })

          // Initial media frame
          gsap.set(frame, {
            scale: 0.8,
            autoAlpha: 0,
          })

          // Initial wordmark
          gsap.set(wordmark, {
            autoAlpha: 1,
          })

          gsap.set(letters, {
            y: '110%',
            rotation: 0,
            opacity: 0,
          })

          timeline = gsap.timeline({
            onComplete: finish,
          })

          // 01 — Hold the textured background
          timeline.to({}, {
            duration: 0.65,
          })

          // 02 — Reveal the centered photograph
          timeline.to(frame, {
            scale: 1,
            autoAlpha: 1,
            duration: 0.4,
            ease: 'power3.out',
          })

          // 03 — Staggered typography reveal
          timeline.to(
            letters,
            {
              y: '0%',
              opacity: 1,
              duration: 0.65,
              stagger: 0.045,
              ease: 'power4.out',
            },
            '-=0.15'
          )

          // 04 — Rapid image montage
          const montageStart = timeline.duration()

          const montageSequence = [
            1, 0, 1, 0, 1, 0, 1,
          ]

          const frameDuration = 0.22

          montageSequence.forEach((imageIndex, index) => {
            const time =
              montageStart + index * frameDuration

            timeline!.set(
              images,
              { autoAlpha: 0 },
              time
            )

            timeline!.set(
              images[imageIndex],
              { autoAlpha: 1 },
              time
            )
          })

          const exitStart =
            montageStart +
            montageSequence.length * frameDuration

          // 05 — Simply fade out the MONSTER text
          timeline.to(
            wordmark,
            {
              autoAlpha: 0,
              duration: 0.35,
              ease: 'power2.inOut',
            },
            exitStart
          )

          // 06 — Reveal the homepage
          // No fullscreen expansion or sliding.
          timeline.to(overlay, {
            autoAlpha: 0,
            duration: 0.45,
            ease: 'power2.inOut',
          })
        }, overlay)
      })
      .catch(finish)

    return close
  }, [])

  return (
    <div
      ref={shellRef}
      className={styles.shell}
      suppressHydrationWarning
    >
      <script
        dangerouslySetInnerHTML={{ __html: bootstrap }}
      />

      <div
        ref={overlayRef}
        className={styles.overlay}
        aria-hidden="true"
      >
        {/* Background texture */}
        <div className={styles.texture} />

        {/* Background crosshair */}
        <div className={styles.crosshair} />

        {/* Centered image montage */}
        <div
          ref={frameRef}
          className={styles.frame}
        >
          {openingPhotos.map((source) => (
            <img
              key={source}
              alt=""
              fetchPriority="high"
            />
          ))}
        </div>

        {/* Animated typography */}
        <div className={styles.wordmarkMask}>
          <span
            ref={wordmarkRef}
            className={styles.wordmark}
            aria-label="MONSTER"
          >
            {'MONSTER'.split('').map((letter, index) => (
              <span
                key={index}
                className={styles.letterMask}
                aria-hidden="true"
              >
                <span data-intro-letter>
                  {letter}
                </span>
              </span>
            ))}
          </span>
        </div>
      </div>

      {/* Actual website */}
      <div ref={pageRef}>
        {children}
      </div>
    </div>
  )
}
