'use client'

import { useRef, useState } from 'react'
import { galleryCategories } from './gallery-content'
import type { GalleryCategory, GalleryPhoto } from './gallery-content'
import { beforePanorama, betweenSessions, categoryLabels, categorySpreads, exhibitionPhotos, inMotion } from './gallery-editorial'
import GalleryLightbox from './GalleryLightbox'
import GalleryOpening from './GalleryOpening'
import { GalleryPanorama, GallerySpreads } from './GallerySpreads'
import useGalleryMotion from './useGalleryMotion'
import styles from './Gallery.module.css'

type ActivePhoto = {
  index: number
  photos: readonly GalleryPhoto[]
  canFullscreen: boolean
}

export default function GalleryCollection() {
  const [category, setCategory] = useState<GalleryCategory>('All')
  const [activePhoto, setActivePhoto] = useState<ActivePhoto | null>(null)
  const collection = useRef<HTMLElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)

  useGalleryMotion(collection, category === 'All')

  const filteredSpreads = category === 'All' ? null : categorySpreads(category)
  const photos = filteredSpreads ? filteredSpreads.flatMap(spread => spread.photos) : exhibitionPhotos

  function openPhoto(photo: GalleryPhoto, trigger: HTMLButtonElement, sequence: readonly GalleryPhoto[]) {
    opener.current = trigger
    setActivePhoto({
      index: sequence.indexOf(photo),
      photos: sequence,
      canFullscreen: Boolean(document.fullscreenEnabled && Element.prototype.requestFullscreen),
    })
    dialog.current?.showModal()
  }

  function openCollectionPhoto(photo: GalleryPhoto, trigger: HTMLButtonElement) {
    openPhoto(photo, trigger, photos)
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
      <GalleryOpening onOpen={(photo, trigger) => openPhoto(photo, trigger, exhibitionPhotos)} />

      <section className={styles.collection} aria-labelledby="collection-title" ref={collection}>
        <div className={styles.container}>
          <div className={styles.collectionBar}>
            <h2 id="collection-title">The collection</h2>
            <p className={styles.photoCount} role="status">{photos.length} photographs</p>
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
          </div>
        </div>

        <div id="gallery-grid">
          <div key={category} className={filteredSpreads ? styles.filteredGrid : undefined}>
            {filteredSpreads ? (
              <GallerySpreads spreads={filteredSpreads} onOpen={openCollectionPhoto} />
            ) : (
              <>
                <GallerySpreads spreads={beforePanorama} onOpen={openCollectionPhoto} />
                <GalleryPanorama onOpen={openCollectionPhoto} />
                <div className={styles.navyChapter}>
                  <div className={styles.container}><h3 className={styles.chapterTitle}>In motion</h3></div>
                  <GallerySpreads spreads={inMotion} onOpen={openCollectionPhoto} />
                </div>
                <div className={styles.paperChapter}>
                  <div className={styles.container}><h3 className={styles.chapterTitle}>Between sessions</h3></div>
                  <GallerySpreads spreads={betweenSessions} onOpen={openCollectionPhoto} />
                </div>
              </>
            )}
          </div>
        </div>

        <div className={`${styles.container} ${styles.photoNote}`}>
          <p>Illustrative photography from Unsplash</p>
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
