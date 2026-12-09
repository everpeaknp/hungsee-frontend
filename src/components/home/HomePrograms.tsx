'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { trainingPrograms } from '@/components/classes/classes-content'
import { routes, sections } from '@/data/navigation'
import { useHomeRail } from './useHomeRail'
import styles from './HomePrograms.module.css'

const categories = ['All', ...new Set(trainingPrograms.map(program => program.category))]
const classesHref = `${routes.classes}#${sections.classDiscovery}`

export default function HomePrograms() {
  const [activeFilter, setActiveFilter] = useState('All')
  const { rail, current, syncIndex, goTo, reset } = useHomeRail()
  const filteredPrograms = trainingPrograms.filter(p => activeFilter === 'All' || p.category === activeFilter)
  const activeIndex = Math.min(current, filteredPrograms.length - 1)

  return (
    <section id={sections.programs} className={`${styles.section} scroll-mt-24 py-32 px-8 bg-[#0f172a] relative border-t border-white/5 max-lg:px-[clamp(1.25rem,5vw,2rem)] max-lg:py-[clamp(3.5rem,10vw,6rem)]`}>
      <div className="max-w-[1400px] mx-auto">
        <div className={`${styles.heading} mb-12 text-center max-sm:mb-6`}>
          <h2 className="mb-8 max-sm:mb-0" style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)', color: '#ffffff', textTransform: 'uppercase', lineHeight: 1 }}>Signature Programs</h2>
        </div>

        {/* Category Filters */}
        <div className={`${styles.filters} flex flex-wrap justify-center gap-4 mb-16 max-sm:gap-2 max-sm:mb-8`}>
          {categories.map(cat => (
            <button
              key={cat}
              type="button"
              aria-pressed={activeFilter === cat}
              onClick={() => {
                if (cat === activeFilter) return
                reset()
                setActiveFilter(cat)
              }}
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                border: `1px solid ${activeFilter === cat ? '#93c5fd' : 'rgba(255,255,255,0.2)'}`,
                background: activeFilter === cat ? '#93c5fd' : 'transparent',
                color: activeFilter === cat ? '#0f172a' : '#cbd5e1',
                transition: 'all 0.3s'
              }}
              className="px-[1.8rem] py-[.8rem] hover:border-white hover:text-white max-sm:min-h-11 max-sm:px-3 max-sm:py-2"
            >
              {cat}
            </button>
          ))}
        </div>

        <div ref={rail} onScroll={syncIndex} className={`${styles.showcase} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 transition-all lg:min-h-[400px]`}>
          {filteredPrograms.map((item, i) => (
            <div
              key={`${item.title}-${activeFilter}`}
              className={`${styles.reveal} ${styles.card} group relative aspect-[3/4] overflow-hidden bg-black`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <Image src={item.photo.src} alt={item.photo.alt} fill
                sizes="(width < 64rem) calc(100vw - 2 * clamp(1.25rem, 5vw, 2rem)), (max-width: 1464px) calc(25vw - 28px), 338px"
                style={{ objectPosition: item.photo.position }}
                className="object-cover brightness-75 md:grayscale md:brightness-50 group-hover:grayscale-0 group-hover:brightness-90 motion-safe:group-hover:scale-110 motion-safe:transition-[transform,filter] duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity duration-500" />
              <div className={`${styles.caption} absolute inset-0 p-8 flex flex-col justify-end`}>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#93c5fd', marginBottom: '0.5rem' }}>{item.category}</p>
                <h3 style={{ fontSize: '2.2rem', color: '#ffffff', textTransform: 'uppercase' }}>{item.title}</h3>
                <Link href={classesHref}
                  className={`${styles.action} self-start text-xs font-bold uppercase tracking-widest bg-white text-black px-4 py-2 hover:bg-[#93c5fd] max-lg:inline-flex max-lg:min-h-11 max-lg:items-center`}>
                  Explore training
                </Link>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-[#1e3a8a] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
          ))}
          {filteredPrograms.length === 0 && (
             <div className="col-span-full text-center py-20 text-gray-500">No programs available in this category.</div>
          )}
        </div>
        {filteredPrograms.length > 0 && (
          <div className={styles.controls}>
            <Link href={classesHref} className={styles.classesLink}>Explore training<span aria-hidden="true"> ↗</span></Link>
            <div className={styles.pagination} aria-label="Browse programs" role="group">
              <button type="button" aria-label="Previous program" aria-disabled={activeIndex === 0} onClick={() => goTo(activeIndex - 1)}>←</button>
              <output aria-label="Program position">{activeIndex + 1}/{filteredPrograms.length}</output>
              <button type="button" aria-label="Next program" aria-disabled={activeIndex === filteredPrograms.length - 1} onClick={() => goTo(activeIndex + 1)}>→</button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
