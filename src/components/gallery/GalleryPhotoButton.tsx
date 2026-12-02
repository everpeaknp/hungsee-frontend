/* eslint-disable @next/next/no-img-element -- Keep the original photo formats and responsive Unsplash URLs. */
import type { CSSProperties, MouseEventHandler } from 'react'
import type { GalleryPhoto } from './gallery-content'
import { galleryImage, gallerySourceSet } from './gallery-editorial'
import styles from './Gallery.module.css'

type GalleryPhotoButtonProps = {
  photo: GalleryPhoto
  sizes: string
  priority?: 'high' | 'auto'
  onClick: MouseEventHandler<HTMLButtonElement>
}

const displayWidths = [420, 720, 1100, 1600]

export default function GalleryPhotoButton({ photo, sizes, priority, onClick }: GalleryPhotoButtonProps) {
  return (
    <button
      type="button"
      className={styles.photoButton}
      aria-label={`View photo: ${photo.alt}`}
      aria-haspopup="dialog"
      onClick={onClick}
      data-photo={photo.id}
      style={{ '--photo-y': `${(photo.focalY ?? .5) * 100}%` } as CSSProperties}
    >
      <span className={styles.photoMedia}>
        <img
          src={galleryImage(photo, 720)}
          srcSet={gallerySourceSet(photo, displayWidths)}
          sizes={sizes}
          alt={photo.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority}
          decoding="async"
        />
      </span>
      <span className={styles.previewIcon} aria-hidden="true">↗</span>
    </button>
  )
}
