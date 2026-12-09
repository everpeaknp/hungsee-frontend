'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { accountNavigation } from '@/data/navigation'
import { useSignedIn } from '@/components/shared/useSignedIn'
import { campaignPortrait, useCampaignMotion } from './useCampaignMotion'
import styles from './HomeCampaign.module.css'

const photographs = [
  { name: 'boxing', className: styles.boxing },
  { name: 'sled', className: styles.sled },
  { name: 'release', className: styles.release },
]

function CampaignWords() {
  return (
    <span className={styles.typeFrame} data-campaign-type-frame>
      <span className={styles.wordmark}>
        <span><span className={styles.word} data-campaign-word>Unleash</span>{' '}<span className={`${styles.word} ${styles.article}`} data-campaign-word>the</span></span>{' '}
        <span className={styles.word} data-campaign-word>Monster</span>
      </span>
    </span>
  )
}

export default function HomeCampaign() {
  const section = useRef<HTMLElement>(null)
  useCampaignMotion(section)
  const signedIn = useSignedIn()
  const destination = signedIn ? accountNavigation.member : accountNavigation.join

  return (
    <section ref={section} data-nav-theme="dark" data-hide-mobile-utilities aria-labelledby="home-campaign" className={styles.section}>
      <div className={styles.stage} data-campaign-stage>
        <div className={styles.header}>
          <span className={styles.campaignName}>Under Tension</span>
          <span>Monster Gym</span>
        </div>

        <div className={styles.photographs} aria-hidden="true">
          {photographs.map(({ name, className }) => (
            <div key={name} className={`${styles.shot} ${className}`}>
              <div className={styles.camera}>
                <picture>
                  <source media={campaignPortrait} srcSet={`/images/campaign/tension-${name}-portrait.webp`} />
                  {/* Static, locally prepared crops are also the texture sources. */}
                  <img src={`/images/campaign/tension-${name}.webp`} alt="" loading="lazy" decoding="async" data-campaign-photo={name} />
                </picture>
                {name === 'boxing' && (
                  <video
                    data-campaign-video
                    muted
                    loop
                    playsInline
                    preload="none"
                    onPlaying={event => { event.currentTarget.dataset.started = '' }}
                    onError={event => { delete event.currentTarget.dataset.started }}
                  />
                )}
                {name === 'sled' && <canvas className={styles.canvas} data-campaign-canvas />}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.outline} aria-hidden="true"><CampaignWords /></div>
        <h2 id="home-campaign" className={styles.headline}><CampaignWords /></h2>

        <div className={styles.footer}>
          <div className={styles.sequence} aria-hidden="true">
            <span>Resistance</span>
            <span>Strength</span>
            <span>Release</span>
          </div>
          <Link href={destination.href} className={styles.membership}>
            {signedIn ? destination.name : 'Become a Member'}
          </Link>
        </div>
      </div>
    </section>
  )
}
