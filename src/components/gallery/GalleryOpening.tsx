'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import GalleryPhotoButton from './GalleryPhotoButton'
import { openingPhotos } from './gallery-editorial'
import type { OpenGalleryPhoto } from './GallerySpreads'
import styles from './Gallery.module.css'

export default function GalleryOpening({ onOpen }: { onOpen: OpenGalleryPhoto }) {
  const opening = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (!opening.current || window.scrollY > 40 || window.location.hash) return

    const media = gsap.matchMedia(opening.current)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })
      timeline
        .from('[data-gallery-title]', { yPercent: 105, duration: .62 }, 0)
        .from(`.${styles.photoMedia}`, {
          clipPath: 'inset(0 0 85% 0)',
          duration: .74,
          stagger: .09,
          clearProps: 'clipPath',
        }, .12)
    })
    return () => media.revert()
  }, [])

  return (
    <header ref={opening} className={`${styles.container} ${styles.opening}`}>
      <div className={styles.openingHeading}>
        <h1 className={styles.title}><span data-gallery-title>Gallery</span></h1>
        <p className={styles.openingCopy}>Training, recovery and the people in between.</p>
      </div>
      <div className={styles.openingSpread}>
        {openingPhotos.map((photo, index) => (
          <figure className={styles.openingPhoto} key={photo.id}>
            <GalleryPhotoButton
              photo={photo}
              priority={index === 0 ? 'high' : 'auto'}
              sizes={index === 0 ? '(max-width: 639px) 94vw, (max-width: 1510px) 68vw, 990px' : '(max-width: 639px) 59vw, (max-width: 1510px) 27vw, 390px'}
              onClick={event => onOpen(photo, event.currentTarget)}
            />
          </figure>
        ))}
      </div>
    </header>
  )
}
