'use client'

import { useRef, useState } from 'react'
import { selectTrainingVideo, useResponsiveVideo } from '@/components/shared/responsive-video'
import { useMediaVisibility } from '@/components/shared/useMediaVisibility'
import { playVideo } from '@/components/shared/useVisibleVideo'
import { arenaFilm } from '@/data/arena-content'
import styles from './ArenaExplore.module.css'

const portraitFraming = '(max-aspect-ratio: 4/5)'

export default function ArenaFilm() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const { visible, allowMotion } = useMediaVisibility(videoRef, .15)
  const [preference, setPreference] = useState<'auto' | 'play' | 'pause'>('auto')
  useResponsiveVideo(null, videoRef, arenaFilm, portraitFraming, visible && (preference === 'play' || (preference === 'auto' && allowMotion)))

  function togglePlayback() {
    const video = videoRef.current
    if (!video || video.error) return
    if (!video.paused) {
      setPreference('pause')
      video.pause()
      return
    }
    const source = video.getAttribute('src') ?? selectTrainingVideo(arenaFilm, portraitFraming, video)
    if (source) {
      setPreference('play')
      playVideo(video, source)
    }
  }

  return (
    <section data-nav-theme="dark" className={styles.film} aria-label="Training film" data-arena-film>
      <div className={styles.filmFrame} data-arena-film-frame>
        <video
          ref={videoRef}
          className={styles.filmMedia}
          poster={arenaFilm.desktop.poster}
          aria-label="An athlete performs calisthenics on a straight bar at Monster Gym"
          muted
          loop
          playsInline
          preload="none"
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
