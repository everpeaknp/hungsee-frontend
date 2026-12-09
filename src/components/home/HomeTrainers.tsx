'use client'

import { useLayoutEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { sections } from '@/data/navigation'
import { COACHING } from './home-content'
import { mobileHomeQuery, useMobileHomeLayout } from './useMobileHomeLayout'
import styles from './HomeTrainers.module.css'

const desktopPortraitWidth = '(100vw - 4rem - 2 * clamp(1rem, 2.25vw, 2rem))'
const compactPortrait = 'min(14rem, calc((100vw - 2 * clamp(1.25rem, 5vw, 2rem) - .75rem) / 2))'
const portraitSizes = `${mobileHomeQuery} ${compactPortrait}, (width < 1464px) calc(${desktopPortraitWidth} / 3), 446px`
// The landscape original needs twice the pixel width to cover a 3:4 crop.
const leadPortraitSizes = `${mobileHomeQuery} calc(2 * ${compactPortrait}), (width < 1464px) calc(2 * ${desktopPortraitWidth} / 3), 892px`

export default function HomeTrainers() {
  const section = useRef<HTMLElement>(null)
  const mobile = useMobileHomeLayout()

  useLayoutEffect(() => {
    const root = section.current
    if (!root) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(root)

    media.add({ motion: '(prefers-reduced-motion: no-preference)', compact: mobileHomeQuery }, ({ conditions }) => {
      if (!conditions?.motion) return
      const intro = root.querySelector<HTMLElement>(`.${styles.intro}`)
      if (intro) {
        gsap.from(intro.children, {
          opacity: 0,
          y: 16,
          duration: .55,
          stagger: .09,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: { trigger: intro, start: 'top 90%', once: true },
        })
      }

      if (conditions.compact) return

      const portraits = root.querySelectorAll<HTMLElement>(`.${styles.portrait}`)
      portraits.forEach((portrait, index) => {
        const frame = portrait.querySelector(`.${styles.frame}`)
        const photo = frame?.querySelector('img')
        const caption = portrait.querySelector('figcaption')
        if (!frame || !photo || !caption) return

        gsap.timeline({
          delay: index * .08,
          defaults: { ease: 'power2.out' },
          scrollTrigger: { trigger: portrait, start: 'top 88%', once: true },
        })
          .from(frame, { clipPath: 'inset(0 0 16% 0)', opacity: .45, duration: .62, clearProps: 'clipPath,opacity' }, 0)
          .from(photo, { scale: 1.035, duration: .72, clearProps: 'transform' }, 0)
          .from(caption, { opacity: 0, y: 9, duration: .34, clearProps: 'opacity,transform' }, .36)
      })
    })

    return () => media.revert()
  }, [])

  return (
    <section ref={section} id={sections.trainers} className={styles.section} data-nav-theme="dark" aria-labelledby="coaching-title">
      <div className={styles.inner}>
        <header className={styles.intro}>
          <h2 id="coaching-title" className={styles.title}>Meet your coaches</h2>
          <p className={styles.description}>
            Build strength, move with control, and find your pace with coaches who guide you through each session.
          </p>
        </header>

        <ul className={styles.portraits} role="list" aria-label="Coaching specialties" tabIndex={mobile ? 0 : undefined}>
          {COACHING.map((coach, index) => (
            <li key={coach.title}>
              <figure className={styles.portrait}>
                <div className={styles.frame}>
                  <Image
                    src={coach.image}
                    alt={coach.alt}
                    fill
                    sizes={index === 0 ? leadPortraitSizes : portraitSizes}
                    className={styles.photo}
                    style={{ objectPosition: coach.position }}
                  />
                </div>
                <figcaption>{coach.title}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
