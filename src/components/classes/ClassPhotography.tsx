import Image from 'next/image'
import type { ClassPhoto } from './classes-content'
import styles from './Classes.module.css'

export default function ClassPhotography({ photo, sizes, priority = false, decorative = false }: {
  photo: ClassPhoto
  sizes: string
  priority?: boolean
  decorative?: boolean
}) {
  const alt = decorative ? '' : photo.alt

  if (photo.src.startsWith('/')) {
    return <Image src={photo.src} alt={alt} fill sizes={sizes} className={styles.photoImage} />
  }

  const base = photo.src.split('?')[0]
  const srcSet = [480, 800, 1200, 1800].map(width => `${base}?w=${width}&fit=max&auto=format&q=82 ${width}w`).join(', ')

  // The existing Unsplash assets can be resized directly by their image CDN.
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={styles.photoImage} src={photo.src} srcSet={srcSet} sizes={sizes} alt={alt}
    loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />
}
