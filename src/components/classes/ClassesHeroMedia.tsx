'use client'

import { useEffect, useRef } from 'react'
import { useResponsiveVideo } from '@/components/shared/responsive-video'
import type { ClassHeroSlide } from './classes-hero-content'

export const classesPhoneFraming = '(width < 40rem) and (orientation: portrait)'
export type PlaybackStatus = 'paused' | 'playing' | 'unavailable'

export default function ClassesHeroMedia({ slide, videoId, playing, preparing, onReady, onFailure, onPlayback }: {
  slide: ClassHeroSlide
  videoId: string
  playing: boolean
  preparing: boolean
  onReady?: () => void
  onFailure?: () => void
  onPlayback?: (status: PlaybackStatus) => void
}) {
  const video = useRef<HTMLVideoElement>(null)
  const poster = useRef<HTMLImageElement>(null)
  useResponsiveVideo(poster, video, slide.media, classesPhoneFraming, playing, preparing)

  useEffect(() => {
    // A rapid reverse can select a video that is still mounted and already buffered.
    if (preparing && video.current && video.current.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) onReady?.()
  }, [onReady, preparing])

  useEffect(() => {
    if (video.current?.error) onPlayback?.('unavailable')
  }, [onPlayback])

  return (
    <>
      <picture>
        {slide.media.mobile && <source media={classesPhoneFraming} srcSet={slide.media.mobile.poster} />}
        <img ref={poster} src={slide.media.desktop.poster} alt="" />
      </picture>
      <video
        id={videoId}
        ref={video}
        aria-label={slide.mediaLabel}
        muted
        loop
        playsInline
        preload={preparing ? 'auto' : 'none'}
        onCanPlay={event => {
          event.currentTarget.dataset.started = 'true'
          onReady?.()
        }}
        onPlaying={event => {
          event.currentTarget.dataset.started = 'true'
          onPlayback?.('playing')
        }}
        onPause={() => onPlayback?.('paused')}
        onError={event => {
          delete event.currentTarget.dataset.started
          if (!event.currentTarget.error) return
          onFailure?.()
          onPlayback?.('unavailable')
        }}
      />
    </>
  )
}
