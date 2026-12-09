'use client'

import { useEffect, useRef } from 'react'
import { useVideoDisposal } from '@/components/shared/useVisibleVideo'
import { prefersLiteVideo } from '@/components/shared/responsive-video'
import { aboutHeroFilm, aboutHeroLiteVideo } from './about-content'
import styles from './AboutHero.module.css'

export default function AboutHeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  useVideoDisposal(videoRef)

  useEffect(() => {
    const video = videoRef.current
    const hero = video?.closest('section')
    if (!video || !hero) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let inView = false
    let disposed = false

    function updatePlayback() {
      if (!video) return
      if (motion.matches || !inView) {
        if (!video.paused) video.pause()
        return
      }

      if (!video.paused || video.error || document.hidden) return
      if (!video.hasAttribute('src')) video.src = prefersLiteVideo() ? aboutHeroLiteVideo : aboutHeroFilm.video
      void video.play().catch(error => {
        if (!disposed && error.name !== 'AbortError') video.setAttribute('data-unavailable', '')
      })
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      updatePlayback()
    })

    observer.observe(hero)
    motion.addEventListener('change', updatePlayback)
    document.addEventListener('visibilitychange', updatePlayback)
    return () => {
      disposed = true
      observer.disconnect()
      motion.removeEventListener('change', updatePlayback)
      document.removeEventListener('visibilitychange', updatePlayback)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      className={styles.video}
      poster={aboutHeroFilm.poster}
      autoPlay
      loop
      muted
      playsInline
      preload="none"
      aria-hidden="true"
      data-about-hero-video
      onPlaying={event => event.currentTarget.removeAttribute('data-unavailable')}
      onError={event => {
        if (event.currentTarget.error) event.currentTarget.setAttribute('data-unavailable', '')
      }}
    />
  )
}
