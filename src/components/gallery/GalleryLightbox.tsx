'use client'

/* eslint-disable @next/next/no-img-element -- Use the original Unsplash composition in the preview. */
import { useRef, useSyncExternalStore } from 'react'
import type { KeyboardEvent, RefObject, TouchEvent } from 'react'
import type { GalleryPhoto } from './gallery-content'
import { galleryImage, gallerySourceSet } from './gallery-editorial'
import styles from './Gallery.module.css'

type GalleryLightboxProps = {
  dialogRef: RefObject<HTMLDialogElement | null>
  photo: GalleryPhoto | undefined
  index: number
  count: number
  canFullscreen: boolean
  onMove: (offset: number) => void
  onClose: () => void
}

function subscribeToFullscreen(callback: () => void) {
  document.addEventListener('fullscreenchange', callback)
  return () => document.removeEventListener('fullscreenchange', callback)
}

function isGalleryFullscreen() {
  return document.fullscreenElement?.hasAttribute('data-gallery-lightbox-layout') ?? false
}

export default function GalleryLightbox({ dialogRef, photo, index, count, canFullscreen, onMove, onClose }: GalleryLightboxProps) {
  const swipeStart = useRef<{ x: number; y: number } | null>(null)
  const layout = useRef<HTMLDivElement>(null)
  const isFullscreen = useSyncExternalStore(subscribeToFullscreen, isGalleryFullscreen, () => false)

  async function toggleFullscreen() {
    try {
      if (isFullscreen) await document.exitFullscreen()
      else await layout.current?.requestFullscreen()
    } catch {
      // The viewport-sized preview remains open if browser fullscreen is unavailable.
    }
  }

  function handleClose() {
    if (document.fullscreenElement === layout.current) void document.exitFullscreen().catch(() => {})
    onClose()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      onMove(event.key === 'ArrowLeft' ? -1 : 1)
    }

    if (event.key === 'Tab') {
      const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')
      const boundary = event.shiftKey ? buttons[0] : buttons[buttons.length - 1]
      if (document.activeElement === boundary) {
        event.preventDefault()
        const target = event.shiftKey ? buttons[buttons.length - 1] : buttons[0]
        target?.focus()
      }
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0]
    swipeStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = swipeStart.current
    swipeStart.current = null
    const touch = event.changedTouches[0]
    if (!start || !touch) return

    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      onMove(dx < 0 ? 1 : -1)
    }
  }

  return (
    <dialog ref={dialogRef} className={styles.lightbox} aria-label="Photo preview" onClose={handleClose} onKeyDown={handleKeyDown}>
      <div className={styles.lightboxLayout} ref={layout} data-gallery-lightbox-layout>
        <div className={styles.lightboxHeader}>
          <p className={styles.lightboxLabel}>Gallery</p>
          <p className={styles.counter} role="status">
            {photo && <><span className="sr-only">Photo </span>{index + 1} / {count}</>}
          </p>
          <div className={styles.lightboxTools}>
            {canFullscreen && (
              <button type="button" className={styles.lightboxButton}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'} onClick={toggleFullscreen}>
                <span className={styles.fullscreenIcon} data-fullscreen={isFullscreen} aria-hidden="true" />
              </button>
            )}
            <button type="button" className={styles.lightboxButton} aria-label="Close preview"
              onClick={() => dialogRef.current?.close()}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
        </div>

        <div className={styles.lightboxBody}>
          <button type="button" className={`${styles.lightboxButton} ${styles.previous}`} aria-label="Previous photo" disabled={count < 2} onClick={() => onMove(-1)}>
            <span aria-hidden="true">‹</span>
          </button>
          <div
            className={styles.lightboxImage}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => { swipeStart.current = null }}
          >
            {photo && (
              <img
                key={photo.id}
                src={galleryImage(photo, 1800)}
                srcSet={gallerySourceSet(photo, [900, 1800])}
                sizes="(max-width: 639px) 96vw, 88vw"
                alt={photo.alt}
                decoding="async"
              />
            )}
          </div>
          <button type="button" className={`${styles.lightboxButton} ${styles.next}`} aria-label="Next photo" disabled={count < 2} onClick={() => onMove(1)}>
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </dialog>
  )
}
