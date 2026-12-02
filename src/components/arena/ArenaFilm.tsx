'use client'

import { useEffect, useRef } from 'react'
import { arenaIntroPhoto } from '@/data/arena-content'
import styles from './ArenaExplore.module.css'

export default function ArenaFilm() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const manuallyPaused = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let inView = false

    const syncPlayback = () => {
      if (inView && !reducedMotion.matches && !manuallyPaused.current) {
        void video.play().catch(() => {})
      } else {
        video.pause()
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .15
      syncPlayback()
    }, { threshold: .15 })

    observer.observe(video)
    reducedMotion.addEventListener('change', syncPlayback)
    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener('change', syncPlayback)
    }
  }, [])

  function togglePlayback() {
    const video = videoRef.current
    if (!video) return

    manuallyPaused.current = !video.paused
    if (manuallyPaused.current) video.pause()
    else void video.play().catch(() => {})
  }

  return (
    <section className={styles.film} aria-label="Training film" data-arena-film>
      <div className={styles.filmFrame} data-arena-film-frame>
        <video
          ref={videoRef}
          className={styles.filmMedia}
          src="/videos/1.mp4"
          poster={arenaIntroPhoto.src}
          aria-label="Training film showing an athlete lifting in a gym"
          muted
          loop
          playsInline
          preload="metadata"
        />
        <button
          type="button"
          className={styles.filmToggle}
          aria-label="Play or pause the training film"
          onClick={togglePlayback}
        />
      </div>
    </section>
  )
}
