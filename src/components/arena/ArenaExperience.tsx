'use client'

/* eslint-disable @next/next/no-img-element -- Render Unsplash crops directly, as on the homepage. */
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { arenaExperiencePhoto, trainingZones } from '@/data/arena-content'
import arena from './Arena.module.css'
import styles from './ArenaExplore.module.css'

const revealThreshold = .12

function isPhotoInView(target: Element) {
  const { top, bottom, height } = target.getBoundingClientRect()
  const visibleHeight = Math.min(bottom, window.innerHeight) - Math.max(top, 0)
  return height > 0 && visibleHeight >= height * revealThreshold
}

export default function ArenaExperience() {
  const section = useRef<HTMLElement>(null)
  const strengthPhoto = trainingZones[0].photo

  useEffect(() => {
    if (!section.current || !('IntersectionObserver' in window)) return

    const targets = section.current.querySelectorAll('[data-experience-reveal]')
    const decoding = new WeakMap<HTMLImageElement, Promise<void>>()
    let disposed = false

    function reveal(target: Element) {
      target.removeAttribute('data-experience-pending')
      observer.unobserve(target)
    }

    const observer = new IntersectionObserver(entries => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio < revealThreshold) continue

        const image = target.querySelector('img')
        if (!image?.decode) {
          reveal(target)
          continue
        }

        let ready = decoding.get(image)
        if (!ready) {
          image.loading = 'eager'
          ready = image.decode().catch(() => {})
          decoding.set(image, ready)
        }

        // Fast scrolling can move the photo out of view while it decodes.
        void ready.then(() => {
          if (!disposed && isPhotoInView(target)) reveal(target)
        })
      }
    }, { threshold: revealThreshold })

    for (const target of targets) {
      const { top, bottom } = target.getBoundingClientRect()
      const image = target.querySelector('img')
      if (top < window.innerHeight && (!image || (bottom > 0 && image.complete && image.naturalWidth > 0))) continue
      target.setAttribute('data-experience-pending', '')
      observer.observe(target)
    }

    return () => {
      disposed = true
      observer.disconnect()
      targets.forEach(target => target.removeAttribute('data-experience-pending'))
    }
  }, [])

  return (
    <section ref={section} className={styles.experience} aria-labelledby="arena-experience">
      <div className={arena.container}>
        <h2 id="arena-experience" className={styles.experienceTitle} data-experience-reveal>
          <span className={styles.experienceLine}><span>The Arena</span></span>{' '}
          <span className={styles.experienceLine}><span>experience</span></span>
        </h2>

        <div className={styles.experienceSpread}>
          <figure className={`${styles.experienceImage} ${styles.experienceGroup}`} data-experience-reveal>
            <img src={arenaExperiencePhoto.src} alt={arenaExperiencePhoto.alt} loading="lazy" decoding="async" />
          </figure>
          <figure className={`${styles.experienceImage} ${styles.experienceDetail}`} data-experience-reveal>
            <img src={strengthPhoto.src} alt={strengthPhoto.alt} loading="lazy" decoding="async" />
          </figure>
          <Link className={styles.galleryLink} href="/gallery" data-experience-reveal>
            View the gallery <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
