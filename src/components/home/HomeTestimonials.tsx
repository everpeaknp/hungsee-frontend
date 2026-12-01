'use client'

import { useEffect, useState } from 'react'
import { TESTIMONIALS } from './home-content'

export default function HomeTestimonials() {
  const [currentQuote, setCurrentQuote] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentQuote(q => (q + 1) % TESTIMONIALS.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-32 px-8 bg-[#0f172a] text-white flex items-center justify-center text-center relative overflow-hidden">
       <div className="max-w-[1000px] mx-auto relative z-10 w-full">
          <span style={{ fontSize: '4rem', color: '#93c5fd', lineHeight: 0.5, opacity: 0.5 }}>&quot;</span>

          <div className="relative w-full h-[350px] sm:h-[250px] md:h-[200px]">
            {TESTIMONIALS.map((quote, i) => (
              <div
                key={i}
                className="absolute inset-0 flex flex-col justify-center px-4 transition-all duration-700 ease-in-out"
                style={{
                  opacity: i === currentQuote ? 1 : 0,
                  transform: i === currentQuote ? 'translateY(0)' : 'translateY(20px)',
                  pointerEvents: i === currentQuote ? 'auto' : 'none',
                  zIndex: i === currentQuote ? 10 : 0
                }}
              >
                <h2 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontWeight: 400, lineHeight: 1.4, textTransform: 'uppercase', marginBottom: '2rem' }}>
                  {quote.text}
                </h2>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                  — {quote.author}, {quote.role}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-3 mt-8 relative z-20">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentQuote(i)}
                className="transition-colors duration-300 rounded-full"
                style={{ width: i === currentQuote ? '24px' : '8px', height: '8px', background: i === currentQuote ? '#ffffff' : 'rgba(255,255,255,0.4)', padding: 0, border: 'none', cursor: 'pointer' }}
                aria-label={`View quote ${i + 1}`}
              />
            ))}
          </div>
       </div>
    </section>
  )
}
