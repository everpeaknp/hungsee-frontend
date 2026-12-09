'use client'

import { useRef, useState } from 'react'
import { galleryCategories } from './gallery-content'
import type { GalleryCategory } from './gallery-content'
import { categoryLabels, exhibitionPhotos, mosaicBands, type GalleryMosaicPhoto } from './gallery-editorial'
import GalleryLightbox from './GalleryLightbox'
import GalleryOpening from './GalleryOpening'
import { FilteredGallery, GallerySpreads } from './GallerySpreads'
import useGalleryMotion from './useGalleryMotion'
import styles from './Gallery.module.css'

type ActivePhoto = {
  index: number
  photos: readonly GalleryMosaicPhoto[]
  canFullscreen: boolean
}

export default function GalleryCollection() {
  const [category, setCategory] = useState<GalleryCategory>('All')
  const [activePhoto, setActivePhoto] = useState<ActivePhoto | null>(null)
  const grid = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)

  useGalleryMotion(grid, category)

  const photos = category === 'All' ? exhibitionPhotos : exhibitionPhotos.filter(photo => photo.category === category)

  function openPhoto(photo: GalleryMosaicPhoto, trigger: HTMLButtonElement) {
    opener.current = trigger
    setActivePhoto({
      index: photos.indexOf(photo),
      photos,
      canFullscreen: Boolean(document.fullscreenEnabled && Element.prototype.requestFullscreen),
    })
    dialog.current?.showModal()
  }

  function movePhoto(offset: number) {
    setActivePhoto(active => active && ({
      ...active,
      index: (active.index + offset + active.photos.length) % active.photos.length,
    }))
  }

  function closePhoto() {
    if (dialog.current?.open) return
    setActivePhoto(null)
    opener.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <GalleryOpening />

      <section className={styles.collection} aria-label="Photo collection">
        <div className={`${styles.container} ${styles.collectionBar}`}>
          <div className={styles.filters} role="group" aria-label="Filter photographs by category">
            {galleryCategories.map(filter => (
              <button
                key={filter}
                type="button"
                aria-pressed={filter === category}
                aria-controls="gallery-grid"
                onClick={() => setCategory(filter)}
              >
                {categoryLabels[filter]}
              </button>
            ))}
          </div>
          <p className={styles.photoCount} role="status">{photos.length} photographs</p>
        </div>

        <div id="gallery-grid" ref={grid}>
          {category === 'All'
            ? <GallerySpreads spreads={mosaicBands} onOpen={openPhoto} />
            : <FilteredGallery key={category} photos={photos} onOpen={openPhoto} />}
        </div>
      </section>

      <GalleryLightbox
        dialogRef={dialog}
        photo={activePhoto?.photos[activePhoto.index]}
        index={activePhoto?.index ?? 0}
        count={activePhoto?.photos.length ?? 0}
        canFullscreen={activePhoto?.canFullscreen ?? false}
        onMove={movePhoto}
        onClose={closePhoto}
      />
    </>
  )
}
