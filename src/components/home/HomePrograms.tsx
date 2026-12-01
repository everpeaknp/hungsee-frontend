'use client'

import { useState } from 'react'
import { PROGRAM_CATEGORIES, PROGRAMS } from './home-content'
import styles from './HomePrograms.module.css'

export default function HomePrograms() {
  const [activeFilter, setActiveFilter] = useState('All')
  const filteredPrograms = PROGRAMS.filter(p => activeFilter === 'All' || p.category === activeFilter)

  return (
    <section id="programs" className="py-32 px-8 bg-[#0f172a] relative border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-12 text-center">
          <h2 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.2rem, 6vw, 4.5rem)', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', lineHeight: 1, marginBottom: '2rem' }}>Signature Programs</h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {PROGRAM_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.8rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '0.8rem 1.8rem',
                border: `1px solid ${activeFilter === cat ? '#93c5fd' : 'rgba(255,255,255,0.2)'}`,
                background: activeFilter === cat ? '#93c5fd' : 'transparent',
                color: activeFilter === cat ? '#0f172a' : '#cbd5e1',
                transition: 'all 0.3s'
              }}
              className="hover:border-white hover:text-white"
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 transition-all min-h-[400px]">
          {filteredPrograms.map((item, i) => (
            <div
              key={`${item.title}-${activeFilter}`}
              className={`${styles.reveal} group relative aspect-[3/4] overflow-hidden cursor-pointer bg-black opacity-0`}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 filter md:grayscale brightness-75 md:brightness-50 group-hover:grayscale-0 group-hover:brightness-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/40 to-transparent opacity-90 transition-opacity duration-500" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#93c5fd', marginBottom: '0.5rem' }}>{item.label}</p>
                <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '2.2rem', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', marginBottom: '1rem' }}>{item.title}</h3>
                <button className="self-start text-xs font-bold uppercase tracking-widest bg-white text-black px-4 py-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  Book Session
                </button>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-[#1e3a8a] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
          ))}
          {filteredPrograms.length === 0 && (
             <div className="col-span-full text-center py-20 text-gray-500">No programs available in this category.</div>
          )}
        </div>
      </div>
    </section>
  )
}
