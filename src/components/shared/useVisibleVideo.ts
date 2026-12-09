'use client'

import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { useMediaVisibility } from './useMediaVisibility'

export function releaseVideo(media: HTMLVideoElement) {
  media.pause()
  delete media.dataset.started
  if (media.hasAttribute('src')) {
    media.removeAttribute('src')
    media.load()
  }
}

export function useVideoDisposal(video: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const media = video.current
    return () => {
      // A playback dependency change or Strict Mode replay leaves the element attached.
      if (media) queueMicrotask(() => { if (!media.isConnected) releaseVideo(media) })
    }
  }, [video])
}

export function loadVideo(media: HTMLVideoElement, source: string) {
  if (media.getAttribute('src') !== source) {
    releaseVideo(media)
    media.src = source
  }
}

export function playVideo(media: HTMLVideoElement, source: string) {
  loadVideo(media, source)
  void media.play().catch(() => {})
}

export function useVisibleVideo(video: RefObject<HTMLVideoElement | null>, source: string) {
  useVideoDisposal(video)
  const preference = useRef<'auto' | 'play' | 'pause'>('auto')
  const { visible, allowMotion } = useMediaVisibility(video, .15)

  useEffect(() => {
    const media = video.current
    if (!media) return
    if (visible && (preference.current === 'play' || (preference.current === 'auto' && allowMotion))) {
      playVideo(media, source)
    } else {
      media.pause()
    }
    return () => media.pause()
  }, [video, source, visible, allowMotion])

  return function togglePlayback() {
    const media = video.current
    if (!media || media.error) return
    if (media.paused) {
      preference.current = 'play'
      // Keep the play call inside the gesture for browsers with autoplay restrictions.
      playVideo(media, source)
    } else {
      preference.current = 'pause'
      media.pause()
    }
  }
}
