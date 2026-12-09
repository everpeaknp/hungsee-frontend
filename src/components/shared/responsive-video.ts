'use client'

import { useEffect, useRef, type RefObject } from 'react'
import type { ResponsiveTrainingMedia, TrainingMedia } from '@/data/gym-media'
import { loadVideo, playVideo, releaseVideo, useVideoDisposal } from './useVisibleVideo'

function selectTrainingMedia(media: ResponsiveTrainingMedia, query: string) {
  return media.mobile && window.matchMedia(query).matches ? media.mobile : media.desktop
}

export function prefersLiteVideo() {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string }
  }
  const slow = connection?.effectiveType === 'slow-2g' || connection?.effectiveType === '2g' || connection?.effectiveType === '3g'
  return window.matchMedia('(prefers-reduced-data: reduce)').matches
    || Boolean(connection?.saveData || slow)
}

function sourceFor(media: TrainingMedia, element: HTMLVideoElement) {
  const detail = media.detail
  if (!detail || prefersLiteVideo()) return media.video

  // Layout dimensions exclude GSAP transforms. Choose for object-fit: cover and the
  // actual device pixels so a temporary zoom cannot change the media tier.
  const scale = Math.max(element.clientWidth / detail.width, element.clientHeight / detail.height)
  return scale * window.devicePixelRatio > detail.maxScale ? detail.video : media.video
}

export function selectTrainingVideo(media: ResponsiveTrainingMedia, query: string, element: HTMLVideoElement) {
  return sourceFor(selectTrainingMedia(media, query), element)
}

export function prepareTrainingPoster(media: ResponsiveTrainingMedia, query: string) {
  const image = new Image()
  image.src = selectTrainingMedia(media, query).poster
  return image.decode()
}

export function useResponsiveVideo(
  image: RefObject<HTMLImageElement | null> | null,
  video: RefObject<HTMLVideoElement | null>,
  media: ResponsiveTrainingMedia,
  query: string,
  playing: boolean,
  preparing = false,
) {
  useVideoDisposal(video)
  const selection = useRef<{ variant: TrainingMedia; source: string | undefined } | null>(null)

  useEffect(() => {
    const element = video.current
    if (!element) return

    const framing = window.matchMedia(query)
    const syncPlayback = () => {
      const variant = media.mobile && framing.matches ? media.mobile : media.desktop
      if (!image && element.getAttribute('poster') !== variant.poster) element.setAttribute('poster', variant.poster)

      // Lock the tier for this clip and framing. Resize jitter and network changes can
      // inform the next clip without interrupting an already buffered one.
      if (selection.current?.variant !== variant) {
        selection.current = null
        const loaded = element.getAttribute('src')
        if (loaded && loaded !== variant.video && loaded !== variant.detail?.video) releaseVideo(element)
      }

      if (document.hidden || (!playing && !preparing)) {
        element.pause()
        return
      }

      selection.current ??= { variant, source: element.getAttribute('src') ?? sourceFor(variant, element) }
      const source = selection.current.source
      if (!source) return
      if (playing) playVideo(element, source)
      else {
        element.pause()
        loadVideo(element, source)
      }
    }

    const recover = () => {
      const choice = selection.current
      const fallback = choice?.variant.video
      if (!choice || !fallback || choice.source === fallback) return
      choice.source = fallback
      syncPlayback()
    }

    element.addEventListener('error', recover)
    framing.addEventListener('change', syncPlayback)
    syncPlayback()
    return () => {
      element.removeEventListener('error', recover)
      framing.removeEventListener('change', syncPlayback)
    }
  }, [image, video, media, query, playing, preparing])
}
