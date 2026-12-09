'use client'

import Image from 'next/image'
import { FACILITIES } from './home-content'
import { useHomeRail } from './useHomeRail'
import styles from './HomeFacilities.module.css'

export default function HomeFacilities() {
  const { rail, current, syncIndex, goTo } = useHomeRail()

  return (
    <section data-nav-theme="dark" aria-labelledby="home-facilities-title" className={`${styles.section} py-24 px-8 bg-[#0b1120] max-lg:px-[clamp(1.25rem,5vw,2rem)] max-lg:py-[clamp(3.5rem,10vw,6rem)]`}>
      <div className="max-w-[1400px] mx-auto">
        <div className={`${styles.heading} flex flex-col md:flex-row justify-between items-end mb-16 gap-8`}>
          <div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#93c5fd', marginBottom: '1rem' }}>The Environment</p>
            <h2 id="home-facilities-title" style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', color: '#ffffff', textTransform: 'uppercase', lineHeight: 1 }}>Premium Facilities</h2>
          </div>
        </div>

        <div ref={rail} onScroll={syncIndex} className={`${styles.rail} grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px]`}>
          {FACILITIES.map((fac) => (
            <div key={fac.title} className={`${styles.tile} relative group overflow-hidden ${fac.span} bg-slate-900`}>
              <Image src={fac.image} alt={fac.alt} fill sizes={fac.sizes} style={{ objectPosition: fac.position }}
                className="object-cover opacity-60 group-hover:opacity-100 motion-safe:group-hover:scale-105 motion-safe:transition-all duration-700" />
              <div className={`${styles.caption} absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8 md:max-lg:p-5 flex flex-col justify-end`}>
                <h3 className="mb-2 text-[2rem] uppercase text-white md:max-lg:text-[clamp(1.25rem,2.45vw,2rem)]">{fac.title}</h3>
                <p className={`${styles.description} max-w-[400px] text-base text-slate-300`}>{fac.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.progress} role="group" aria-label="Show a facility">
          {FACILITIES.map(({ title }, index) => (
            <button key={title} type="button" aria-label={title} aria-current={current === index ? 'true' : undefined} onClick={() => goTo(index)} />
          ))}
        </div>
      </div>
    </section>
  )
}
