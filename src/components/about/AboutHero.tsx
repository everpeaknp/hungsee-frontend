import type { CSSProperties } from 'react'
import { business } from '@/data/business'
import { aboutHeroPhoto } from './about-content'
import AboutHeroVideo from './AboutHeroVideo'
import styles from './AboutHero.module.css'

const headline = ['More', 'than a', 'gym.']

function TitleLines() {
  return headline.map((line, index) => (
    <span className={styles.line} key={line}>
      <span data-about-hero-line={index}>{line}{index < headline.length - 1 ? ' ' : ''}</span>
    </span>
  ))
}

export default function AboutHero() {
  return (
    <section className={styles.hero} data-nav-theme="dark" aria-labelledby="about-title">
      <div className={styles.stage} data-about-hero-stage>
        <div className={styles.frame}>
          <div className={styles.plate}>
            <div
              className={styles.media}
              style={{ '--hero-poster': `url(${aboutHeroPhoto.path})` } as CSSProperties}
              data-about-hero-media
              role="img"
              aria-label={aboutHeroPhoto.alt}
            >
              <AboutHeroVideo />
            </div>
          </div>
        </div>

        <header>
          <p className={styles.eyebrow}>About Monster Gym · {business.city}</p>
          <div className={styles.fill}>
            <h1 className={styles.title} id="about-title" aria-label="More than a gym.">
              <TitleLines />
            </h1>
          </div>
          <div className={styles.outline} aria-hidden="true">
            <div className={styles.title}><TitleLines /></div>
          </div>
        </header>

        <p className={styles.statement}>
          <span className={styles.statementMask}><span data-about-statement-line>It’s the people</span></span>{' '}
          <span className={styles.statementMask}><span data-about-statement-line>who make it.</span></span>
        </p>
      </div>
    </section>
  )
}
