'use client'

import { type KeyboardEvent, useState } from 'react'
import { sections } from '@/data/navigation'
import { MEMBERSHIPS } from './home-content'
import { useMobileHomeLayout } from './useMobileHomeLayout'
import styles from './HomeMemberships.module.css'

const recommended = 1

function getPanelId(index: number) {
  return `membership-plan-${index}`
}

export default function HomeMemberships() {
  const [selected, setSelected] = useState(recommended)
  const mobile = useMobileHomeLayout()

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>) {
    const last = MEMBERSHIPS.length - 1
    let next: number
    switch (event.key) {
      case 'ArrowLeft':
        next = selected === 0 ? last : selected - 1
        break
      case 'ArrowRight':
        next = selected === last ? 0 : selected + 1
        break
      case 'Home':
        next = 0
        break
      case 'End':
        next = last
        break
      default:
        return
    }

    event.preventDefault()
    setSelected(next)
    event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus()
  }

  return (
    <section data-nav-theme="dark" id={sections.memberships} className={`${styles.section} scroll-mt-24 relative py-32 px-8 bg-[#0b1120] border-t border-white/5 max-lg:px-[clamp(1.25rem,5vw,2rem)] max-lg:py-[clamp(3.5rem,10vw,6rem)]`}>
      <div className="max-w-[1400px] mx-auto">
        <div className={`${styles.heading} text-center mb-24 max-lg:mb-[clamp(2.25rem,8vw,4rem)]`}>
          <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: '#ffffff', textTransform: 'uppercase' }}>Join The Arena</h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.1rem', color: '#94a3b8', marginTop: '1rem' }}>Sample packages. Ask Monster Gym about current rates and inclusions.</p>
        </div>
        <div className={styles.tabs} role="tablist" aria-label="Membership plans">
          {MEMBERSHIPS.map((plan, index) => (
            <button key={plan.title} id={`${getPanelId(index)}-tab`} type="button" role="tab"
              aria-selected={selected === index} aria-controls={getPanelId(index)} tabIndex={selected === index ? 0 : -1}
              onClick={() => setSelected(index)} onKeyDown={handleTabKey}>
              {plan.title}
            </button>
          ))}
        </div>
        <div className={`${styles.plans} grid grid-cols-1 lg:grid-cols-3 gap-6 items-center`}>
          {MEMBERSHIPS.map((plan, i) => (
            <div key={plan.title} id={getPanelId(i)} data-active={selected === i} role={mobile ? 'tabpanel' : undefined}
              aria-labelledby={mobile ? `${getPanelId(i)}-tab` : undefined}
              className={`${styles.plan} p-10 md:p-14 max-sm:p-[clamp(1.4rem,6.5vw,2.5rem)] relative group ${i === recommended ? 'bg-gradient-to-b from-[#1e3a8a] to-[#0b1120] border border-[#1e3a8a] lg:scale-105 z-10 shadow-2xl' : 'bg-[#0b1120] border border-white/10 hover:border-white/30'} transition-all duration-500`}>
              {i === recommended && <div className={`${styles.featured} absolute top-0 right-8 bg-[#facc15] text-[#0f172a] text-xs font-bold tracking-widest px-3 py-1 uppercase translate-y-[-50%] shadow-lg shadow-yellow-500/20`}>Featured</div>}

              <h3 style={{ fontSize: '2rem', color: '#ffffff', textTransform: 'uppercase', marginBottom: '1rem' }}>{plan.title}</h3>
              <div className={`${styles.price} flex items-baseline gap-2 mb-8 border-b border-white/10 pb-8`}>
                <p className="whitespace-nowrap text-[3rem] max-[380px]:text-[2.15rem] lg:max-xl:text-[2.25rem]"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 400, color: '#ffffff', lineHeight: 1 }}>{plan.price}</p>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: '#94a3b8', fontWeight: 600 }}>{plan.period}</span>
              </div>

              <ul className={`${styles.benefits} space-y-4 mb-12`}>
                {plan.features.map((feat, j) => (
                  <li key={j} style={{ fontFamily: 'var(--font-sans)', fontSize: '0.95rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span className="text-[#facc15] font-bold">✓</span> {feat}
                  </li>
                ))}
              </ul>
              <a
                href="#visit-monster-gym"
                aria-label={`Ask about the ${plan.title} package`}
                className={`${styles.inquiry} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#93c5fd]`}
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: i === 1 ? '#0f172a' : '#ffffff',
                  background: i === recommended ? '#ffffff' : 'transparent',
                  border: `1px solid ${i === recommended ? '#ffffff' : 'rgba(255,255,255,0.2)'}`,
                  padding: '1.2rem 0',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  width: '100%'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = i === 1 ? '#93c5fd' : '#ffffff'; e.currentTarget.style.color = '#0f172a'; e.currentTarget.style.borderColor = i === 1 ? '#93c5fd' : '#ffffff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = i === recommended ? '#ffffff' : 'transparent'; e.currentTarget.style.color = i === recommended ? '#0f172a' : '#ffffff'; e.currentTarget.style.borderColor = i === recommended ? '#ffffff' : 'rgba(255,255,255,0.2)'; }}
              >
                Ask about this package
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
