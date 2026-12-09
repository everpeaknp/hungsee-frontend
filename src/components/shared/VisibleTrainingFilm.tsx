'use client'

import { useRef } from 'react'
import type { TrainingFilm } from '@/data/gym-media'
import { releaseVideo, useVisibleVideo } from './useVisibleVideo'

export default function VisibleTrainingFilm({ film, className }: {
  film: TrainingFilm
  className?: string
}) {
  const video = useRef<HTMLVideoElement>(null)
  useVisibleVideo(video, film.video)

  return (
    <video
      ref={video}
      className={className}
      poster={film.poster}
      muted
      playsInline
      loop
      preload="none"
      aria-hidden="true"
      onError={event => {
        if (event.currentTarget.error) releaseVideo(event.currentTarget)
      }}
    />
  )
}
