'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './Footer.module.css'

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'The Arena', href: '/arena' },
  { label: 'Classes', href: '/classes' },
  { label: 'Gallery', href: '/gallery' },
]
const revealThreshold = 0.15

function scrollToTop() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
}

export default function Footer() {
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
    <footer ref={footerRef} className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.closing}>
          <div className={styles.statement}>
            <h2 className={styles.headline}>
              <span>Built to be</span>
              <span>Stronger.</span>
            </h2>
            <p>Lift with purpose and find your people at Monster Gym.</p>
            <Link href="/register" className={styles.cta}>
              Become a member
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className={styles.photo}>
            <Image
              src="/images/arena/strength.webp"
              alt="An athlete setting up for a barbell deadlift"
              fill
              sizes="(max-width: 767px) 90vw, (max-width: 1600px) 39vw, 625px"
            />
          </div>
        </div>

        <div className={styles.details} data-footer-reveal>
          <nav className={styles.group} aria-label="Footer navigation">
            <h3>Explore</h3>
            <ul className={styles.links}>
              {navigation.map(({ label, href }) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className={styles.group}>
            <h3>Visit the gym</h3>
            <address>
              123 Lakeside Road<br />
              Pokhara, Nepal 33700
            </address>
            <p>Mon–Fri · Open 24 hours<br />Sat–Sun · 6 am–10 pm</p>
          </div>
        </div>

        <div className={styles.wordmark} data-footer-reveal>
          <span>MONSTER</span>
        </div>

        <div className={styles.utility}>
          <p>© {new Date().getFullYear()} Monster Gym</p>
          <ul className={styles.legal}>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
          <button type="button" className={styles.backToTop} onClick={scrollToTop}>
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
