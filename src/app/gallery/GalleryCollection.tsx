'use client'

import { useEffect, useRef, useState } from 'react'
import { galleryCategories, galleryPhotos, thumbnailUrl } from './gallery-content'
import type { GalleryCategory } from './gallery-content'
import GalleryLightbox from './GalleryLightbox'
import styles from './Gallery.module.css'

const thumbnailSizes = '(min-width: 1440px) 430px, (min-width: 1024px) 30vw, 47vw'

export default function GalleryCollection() {
  const [category, setCategory] = useState<GalleryCategory>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const grid = useRef<HTMLUListElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)

  const photos = category === 'All' ? galleryPhotos : galleryPhotos.filter(photo => photo.category === category)

  useEffect(() => {
    const list = grid.current
    if (!list || !('IntersectionObserver' in window)) return

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    if (!motion.matches) return

    const tiles = list.querySelectorAll('li')
    let cancelled = false
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)

        const image = target.querySelector('img')
        const reveal = () => {
          if (!cancelled) target.removeAttribute('data-reveal-pending')
        }

        if (image?.decode) void image.decode().then(reveal, reveal)
        else reveal()
      }
    }, { threshold: .1 })

    for (const tile of tiles) {
      tile.setAttribute('data-reveal-pending', '')
      observer.observe(tile)
    }

    return () => {
      cancelled = true
      observer.disconnect()
      tiles.forEach(tile => tile.removeAttribute('data-reveal-pending'))
    }
  }, [category])

  function openPhoto(index: number, trigger: HTMLButtonElement) {
    opener.current = trigger
    setActiveIndex(index)
    dialog.current?.showModal()
  }

  function movePhoto(offset: number) {
    setActiveIndex(index => index === null ? null : (index + offset + photos.length) % photos.length)
  }

  return (
    <section className={styles.collection} aria-label="Gallery photos">
      <div className={styles.filters} role="group" aria-label="Filter photos by category">
        {galleryCategories.map(filter => (
          <button
            key={filter}
            type="button"
            aria-pressed={filter === category}
            aria-controls="gallery-grid"
            onClick={() => setCategory(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{photos.length} {category === 'All' ? 'gallery' : category} photos</p>

      <ul key={category} id="gallery-grid" ref={grid} className={styles.grid}>
        {photos.map((photo, index) => (
          <li key={photo.id} className={styles.tile}>
            <button
              type="button"
              className={styles.photoButton}
              aria-label={`View photo: ${photo.alt}`}
              aria-haspopup="dialog"
              onClick={event => openPhoto(index, event.currentTarget)}
            >
              <picture>
                <source
                  media="(max-width: 639px)"
                  srcSet={`${thumbnailUrl(photo, 360, 1)} 360w, ${thumbnailUrl(photo, 620, 1)} 620w`}
                  sizes={thumbnailSizes}
                />
                <img
                  src={thumbnailUrl(photo, 840, 1.6)}
                  srcSet={`${thumbnailUrl(photo, 480, 1.6)} 480w, ${thumbnailUrl(photo, 840, 1.6)} 840w`}
                  sizes={thumbnailSizes}
                  alt={photo.alt}
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                  width={840}
                  height={525}
                />
              </picture>
              <span className={styles.previewIcon} aria-hidden="true">+</span>
            </button>
          </li>
        ))}
      </ul>

      <p className={styles.photoNote}>Illustrative photography from Unsplash</p>

      <GalleryLightbox
        dialogRef={dialog}
        photo={activeIndex === null ? undefined : photos[activeIndex]}
        index={activeIndex ?? 0}
        count={photos.length}
        onMove={movePhoto}
        onClose={() => {
          setActiveIndex(null)
          opener.current?.focus({ preventScroll: true })
        }}
      />
    </section>
  )
}
