'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { gymPhoto, type TrainingFilm } from '@/data/gym-media'
import { business } from '@/data/business'
import { accountNavigation, currentPage, footerShortcuts, primaryNavigation, sections } from '@/data/navigation'
import VisibleTrainingFilm from './VisibleTrainingFilm'
import { useSignedIn } from './useSignedIn'
import styles from './Footer.module.css'

const revealThreshold = 0.15

function scrollToTop() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
}

export default function Footer({ film, showClosing = true, compactOnMobile = false }: {
  film?: TrainingFilm
  showClosing?: boolean
  compactOnMobile?: boolean
}) {
  const pathname = usePathname()
  const cta = useSignedIn() ? accountNavigation.member : accountNavigation.join
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!footerRef.current || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(entries => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio < revealThreshold) continue
        target.removeAttribute('data-footer-pending')
        observer.unobserve(target)
      }
    }, { threshold: revealThreshold })

    for (const target of footerRef.current.querySelectorAll('[data-footer-reveal]')) {
      if (target.getBoundingClientRect().top < window.innerHeight) continue
      target.setAttribute('data-footer-pending', '')
      observer.observe(target)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <footer ref={footerRef} data-nav-theme="dark" className={compactOnMobile ? `${styles.footer} ${styles.compact}` : styles.footer}>
      <div className={styles.inner}>
        {showClosing && (
          <div className={styles.closing}>
            <div className={styles.statement}>
              <h2 className={styles.headline}>
                <span>Built to be</span>
                <span>Stronger.</span>
              </h2>
              <p>Lift with purpose and find your people at Monster Gym.</p>
              <Link href={cta.href} className={styles.cta} aria-current={currentPage(pathname, cta.href)}>
                {cta.name}
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className={styles.photo}>
              {film ? <VisibleTrainingFilm film={film} /> : (
                <Image
                  src={gymPhoto('barbell-deadlift-training-landscape-01')}
                  alt="An athlete sets up for a deadlift beside the Monster Gym mural."
                  fill
                  sizes={compactOnMobile
                    ? '(width < 48rem) 32vw, (max-width: 1600px) 39vw, 625px'
                    : '(max-width: 767px) 90vw, (max-width: 1600px) 39vw, 625px'}
                />
              )}
            </div>
          </div>
        )}

        <div className={styles.details} data-footer-reveal>
          <nav className={styles.group} aria-label="Footer navigation">
            <h3>Explore</h3>
            <ul className={styles.links}>
              {primaryNavigation.map(({ name, href }) => (
                <li key={href}><Link href={href} aria-current={currentPage(pathname, href)}>{name}</Link></li>
              ))}
            </ul>
          </nav>

          <div id={sections.contact} className={`${styles.group} scroll-mt-24`}>
            <h3>Visit the gym</h3>
            <address>
              {business.streetAddress && <>{business.streetAddress}<br /></>}
              {business.city}, {business.country}{business.postalCode && ` ${business.postalCode}`}
            </address>
            <p>{business.hours || 'Contact the gym for current opening hours.'}</p>
          </div>
        </div>

        <div className={styles.wordmark} data-footer-reveal>
          <span>MONSTER</span>
        </div>

        <div className={styles.utility}>
          <p>© {new Date().getFullYear()} Monster Gym</p>
          <nav className={styles.shortcuts} aria-label="Footer shortcuts">
            <ul>
              {footerShortcuts.map(({ name, href }) => (
                <li key={href}><Link href={href} aria-current={currentPage(pathname, href)}>{name}</Link></li>
              ))}
            </ul>
          </nav>
          <button type="button" className={styles.backToTop} onClick={scrollToTop}>
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
