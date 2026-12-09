import type { CSSProperties } from 'react'
import { tileArea, tileSizes, type GalleryMosaicPhoto } from './gallery-editorial'
import GalleryPhotoButton from './GalleryPhotoButton'
import styles from './Gallery.module.css'

type OpenGalleryPhoto = (photo: GalleryMosaicPhoto, trigger: HTMLButtonElement) => void

function GalleryTile({ photo, filtered, priority, onOpen }: {
  photo: GalleryMosaicPhoto
  filtered?: boolean
  priority?: 'high' | 'auto'
  onOpen: OpenGalleryPhoto
}) {
  const position = photo.position ?? '50% 50%'

  return (
    <figure
      className={styles.tile}
      data-gallery-tile
      data-orientation={photo.id.includes('-portrait-') ? 'portrait' : 'landscape'}
      style={{
        '--desktop-area': tileArea(photo.desktop),
        '--mobile-area': tileArea(photo.mobile),
        '--image-position': position,
        '--mobile-image-position': photo.mobilePosition ?? position,
      } as CSSProperties}
    >
      <GalleryPhotoButton
        photo={photo}
        sizes={filtered ? '(max-width: 639px) 57vw, 37vw' : tileSizes(photo)}
        priority={priority}
        onClick={event => onOpen(photo, event.currentTarget)}
      />
    </figure>
  )
}

export function GallerySpreads({ spreads, onOpen }: {
  spreads: readonly (readonly GalleryMosaicPhoto[])[]
  onOpen: OpenGalleryPhoto
}) {
  return (
    <div className={styles.mosaic}>
      {spreads.map((photos, band) => (
        <div className={styles.mosaicBand} key={photos[0].id}>
          {photos.map((photo, index) => (
            <GalleryTile
              key={photo.id}
              photo={photo}
              priority={band === 0 && index < 2 ? (index === 0 ? 'high' : 'auto') : undefined}
              onOpen={onOpen}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export function FilteredGallery({ photos, onOpen }: {
  photos: readonly GalleryMosaicPhoto[]
  onOpen: OpenGalleryPhoto
}) {
  return (
    <div className={`${styles.mosaic} ${styles.filteredGrid}`}>
      {photos.map(photo => <GalleryTile key={photo.id} photo={photo} filtered onOpen={onOpen} />)}
    </div>
  )
}
