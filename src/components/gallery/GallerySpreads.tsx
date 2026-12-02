import type { GalleryPhoto } from './gallery-content'
import { panorama, type SpreadLayout } from './gallery-editorial'
import GalleryPhotoButton from './GalleryPhotoButton'
import styles from './Gallery.module.css'

export type OpenGalleryPhoto = (photo: GalleryPhoto, trigger: HTMLButtonElement) => void

const landscape = '(max-width: 639px) 94vw, (max-width: 1510px) 62vw, 880px'
const portrait = '(max-width: 639px) 69vw, (max-width: 1510px) 30vw, 420px'
const half = '(max-width: 639px) 94vw, (max-width: 1510px) 46vw, 680px'
const sizesByLayout = {
  lead: [landscape, portrait],
  reverse: [portrait, landscape],
  pair: [half, half],
  trio: [landscape, '(max-width: 639px) 46vw, 24vw', '(max-width: 639px) 46vw, 24vw'],
  wide: ['(max-width: 1510px) 94vw, 1360px'],
} as const

export function GallerySpreads({ spreads, onOpen }: {
  spreads: readonly { layout: SpreadLayout; photos: readonly GalleryPhoto[] }[]
  onOpen: OpenGalleryPhoto
}) {
  return (
    <div className={styles.spreads}>
      {spreads.map(({ layout, photos }) => (
        <div className={`${styles.container} ${styles.spread}`} data-layout={layout} data-gallery-spread key={photos[0].id}>
          {photos.map((photo, index) => (
            <figure key={photo.id} className={styles.tile} data-gallery-parallax={layout === 'lead' && index === 1 ? '' : undefined}>
              <GalleryPhotoButton
                photo={photo}
                sizes={sizesByLayout[layout][index]}
                onClick={event => onOpen(photo, event.currentTarget)}
              />
            </figure>
          ))}
        </div>
      ))}
    </div>
  )
}

export function GalleryPanorama({ onOpen }: { onOpen: OpenGalleryPhoto }) {
  return (
    <figure className={styles.panorama} data-gallery-panorama>
      <div className={styles.panoramaFrame} data-gallery-panorama-frame>
        <GalleryPhotoButton
          photo={panorama}
          sizes="100vw"
          onClick={event => onOpen(panorama, event.currentTarget)}
        />
      </div>
      <figcaption className={`${styles.container} ${styles.panoramaCaption}`}>
        <span data-gallery-panorama-caption>The training floor</span>
      </figcaption>
    </figure>
  )
}
