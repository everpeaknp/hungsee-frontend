import Image from 'next/image'
import type { MouseEventHandler } from 'react'
import { galleryImage, type GalleryMosaicPhoto } from './gallery-editorial'
import galleryPreviews from './gallery-previews.json'
import styles from './Gallery.module.css'

type GalleryPhotoButtonProps = {
  photo: GalleryMosaicPhoto
  sizes: string
  priority?: 'high' | 'auto'
  onClick: MouseEventHandler<HTMLButtonElement>
}

export default function GalleryPhotoButton({ photo, sizes, priority, onClick }: GalleryPhotoButtonProps) {
  const preview = (galleryPreviews as Record<string, string>)[photo.id]

  return (
    <button
      type="button"
      className={styles.photoButton}
      aria-label={`View photo: ${photo.alt}`}
      aria-haspopup="dialog"
      onClick={onClick}
      data-photo={photo.id}
    >
      <span className={styles.photoMedia} data-gallery-media>
        <Image
          fill
          src={galleryImage(photo)}
          sizes={sizes}
          alt={photo.alt}
          placeholder={preview ? `data:image/webp;base64,${preview}` : 'empty'}
          style={{ objectFit: 'cover', objectPosition: 'var(--active-photo-position)' }}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority}
          decoding="async"
        />
      </span>
    </button>
  )
}
