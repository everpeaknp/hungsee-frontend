'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { trainingClip } from '@/data/gym-media'
import { routes } from '@/data/navigation'
import { releaseVideo, useVisibleVideo } from '@/components/shared/useVisibleVideo'
import styles from './HomeCommunity.module.css'

const armWrestling = trainingClip('community-arm-wrestling')
const reviewSource = 'https://www.babal.review/entity/monster-gym-and-fitness-hub'
const reviews = [
  { author: 'Dhanu Rajbahak', quote: 'Spacious, good trainers, friendly members', rating: 5 },
  { author: 'Biplap KC', quote: 'Great place for workout and the vibe is very nice.', rating: 5 },
  { author: 'Saugat Gurung', quote: 'Very good gym and fitness hub.', rating: 5 },
]

export default function HomeCommunity() {
  const section = useRef<HTMLElement>(null)
  const heading = useRef<HTMLElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const reviewSection = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const togglePlayback = useVisibleVideo(video, armWrestling.video)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [selection, setSelection] = useState({ index: 0, direction: 0 })
  const review = reviews[selection.index]
  const playbackLabel = failed ? 'Retry film' : playing ? 'Pause film' : 'Play film'

  useLayoutEffect(() => {
    const root = section.current
    const filmFrame = frame.current
    if (!root || !filmFrame) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(root)

    media.add('(prefers-reduced-motion: no-preference)', () => {
      for (const element of [heading.current, reviewSection.current]) {
        if (!element) continue

        gsap.from(element, {
          opacity: .35,
          y: 14,
          duration: .55,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
        })
      }
    })

    media.add('(min-width: 64rem) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(filmFrame, {
        '--film-inset': () => `${Math.max(0, (filmFrame.offsetWidth - Math.min(1280, root.clientWidth * .82)) / 2)}px`,
      }, {
        '--film-inset': '0px',
        ease: 'none',
        scrollTrigger: {
          trigger: filmFrame,
          start: 'top 85%',
          end: 'top 25%',
          scrub: .35,
          invalidateOnRefresh: true,
        },
      })
    })

    return () => media.revert()
  }, [])

  function moveReview(direction: number) {
    setSelection(({ index }) => ({
      index: (index + direction + reviews.length) % reviews.length,
      direction,
    }))
  }

  return (
    <section ref={section} data-nav-theme="dark" aria-labelledby="home-community" className={styles.section}>
      <header ref={heading} className={`${styles.inner} ${styles.heading}`}>
        <div>
          <p className={styles.label}>Monster Community</p>
          <h2 id="home-community">More than a gym.</h2>
        </div>
        <Link href={routes.gallery} className={styles.link}>
          View the gallery <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <figure>
        <div ref={frame} className={styles.frame}>
          <video
            ref={video}
            id="community-film"
            className={styles.video}
            aria-label="Two people arm wrestle as a crowd gathers around the table at Monster Gym"
            poster={armWrestling.poster}
            muted
            playsInline
            loop
            preload="none"
            onPlaying={() => {
              setFailed(false)
              setPlaying(true)
            }}
            onPause={() => setPlaying(false)}
            onError={event => {
              if (!event.currentTarget.error) return
              releaseVideo(event.currentTarget)
              setFailed(true)
              setPlaying(false)
            }}
          />
        </div>
        <figcaption className={`${styles.inner} ${styles.caption}`}>
          <span>At the arm-wrestling table</span>
          <button type="button" className={styles.playback} aria-controls="community-film" onClick={togglePlayback}>
            <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
            {playbackLabel}
          </button>
        </figcaption>
      </figure>

      <section ref={reviewSection} aria-labelledby="community-reviews" className={`${styles.inner} ${styles.reviews}`}>
        <div>
          <h3 id="community-reviews">From the community</h3>
          <a href={reviewSource} className={styles.link}>Google reviews via Babal.Review <span aria-hidden="true">↗</span></a>
        </div>
        <div className={styles.reviewBody}>
          <div id="community-review" aria-live="polite" aria-atomic="true">
            <figure key={review.author} className={styles.review} data-direction={selection.direction || undefined}>
              <blockquote>“{review.quote}”</blockquote>
              <figcaption>
                <span>{review.author}</span>
                <span className={styles.rating} role="img" aria-label={`Rated ${review.rating} out of 5`}>★ {review.rating}/5</span>
              </figcaption>
            </figure>
          </div>
          <div className={styles.reviewControls}>
            <button type="button" aria-label="Previous review" aria-controls="community-review" onClick={() => moveReview(-1)}>←</button>
            <button type="button" aria-label="Next review" aria-controls="community-review" onClick={() => moveReview(1)}>→</button>
          </div>
        </div>
      </section>
    </section>
  )
}
