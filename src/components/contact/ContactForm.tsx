'use client'

import { useId, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './ContactForm.module.css'

export default function ContactForm() {
  const headingId = useId()
  const statusId = useId()
  const headingRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  useLayoutEffect(() => {
    const heading = headingRef.current
    const form = formRef.current
    if (!heading || !form) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const entrance = window.innerHeight * .86

      if (heading.getBoundingClientRect().top >= entrance) {
        gsap.from(heading.querySelectorAll('[data-contact-line]'), {
          yPercent: 108,
          duration: .68,
          stagger: .075,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: heading, start: 'top 86%', once: true, fastScrollEnd: true },
        })
      }

      if (form.getBoundingClientRect().top >= entrance) {
        gsap.from(form.querySelectorAll('[data-contact-field]'), {
          y: 12,
          opacity: .7,
          duration: .44,
          stagger: .055,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: form, start: 'top 86%', once: true, fastScrollEnd: true },
        })
      }
    })

    return () => media.revert()
  }, [])

  return (
    <section className={styles.section} aria-labelledby={headingId} data-nav-theme="dark">
      <div className={styles.inner}>
        <div ref={headingRef} className={styles.heading}>
          <p className={styles.eyebrow}>Get in touch</p>
          <h2 id={headingId} className={styles.title}>
            <span className={styles.mask}><span data-contact-line>Let&apos;s</span></span>{' '}
            <span className={styles.mask}><span data-contact-line>make it</span></span>{' '}
            <span className={styles.mask}><span className={styles.accent} data-contact-line>happen.</span></span>
          </h2>
          <p className={styles.intro}>Ask us about training, memberships, or your first visit to Monster Gym.</p>
        </div>

        <form ref={formRef} className={styles.form} aria-labelledby={headingId}>
          <label className={styles.field} data-contact-field>
            <span>Full name</span>
            <input type="text" name="name" autoComplete="name" placeholder="Your name" required />
          </label>

          <label className={styles.field} data-contact-field>
            <span>Phone number <span className={styles.optional}>(optional)</span></span>
            <input type="tel" name="phone" autoComplete="tel" placeholder="Your phone number" />
          </label>

          <label className={styles.field} data-contact-field>
            <span>Email address</span>
            <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
          </label>

          <label className={`${styles.field} ${styles.subject}`} data-contact-field>
            <span>Subject</span>
            <select name="subject" defaultValue="" required>
              <option value="" disabled>Choose a topic</option>
              <option value="membership">Memberships</option>
              <option value="training">Classes and training</option>
              <option value="visit">Planning a visit</option>
              <option value="other">Something else</option>
            </select>
          </label>

          <label className={`${styles.field} ${styles.message}`} data-contact-field>
            <span>Message</span>
            <textarea name="message" rows={3} placeholder="How can we help?" required />
          </label>

          <div className={styles.actions} data-contact-field>
            <button type="button" className={styles.send} aria-disabled="true" aria-describedby={statusId}>
              Send message <span aria-hidden="true">↗</span>
            </button>
            <p id={statusId} className={styles.status}>Online sending is currently unavailable.</p>
          </div>
        </form>
      </div>
    </section>
  )
}
