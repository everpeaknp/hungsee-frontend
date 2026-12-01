'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { SLIDES } from './home-content'

export default function HomeHero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const slideTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const dragStartX = useRef<number | null>(null)
  const isDragging = useRef(false)
  const [isGrabbing, setIsGrabbing] = useState(false)

  const goToNextSlide = () => {
    setCurrentSlide(s => (s + 1) % SLIDES.length)
  }

  useEffect(() => {
    if (slideTimeout.current) clearTimeout(slideTimeout.current);
    slideTimeout.current = setTimeout(goToNextSlide, 5000);

    SLIDES.forEach((slide, i) => {
      if (slide.type === 'video' && videoRefs.current[i]) {
        if (i === currentSlide) {
          videoRefs.current[i]!.currentTime = 0;
          videoRefs.current[i]!.play().catch(e => console.log("Autoplay prevented:", e));
        } else {
          videoRefs.current[i]!.pause();
        }
      }
    });
    return () => {
      if (slideTimeout.current) clearTimeout(slideTimeout.current);
    }
  }, [currentSlide])

  const goToSlide = (i: number) => {
    setCurrentSlide(i)
  }

  // ── Drag / Swipe handlers ──
  const SWIPE_THRESHOLD = 50

  const handleDragStart = (clientX: number) => {
    dragStartX.current = clientX
    isDragging.current = false
    setIsGrabbing(true)
  }

  const handleDragMove = (clientX: number) => {
    if (dragStartX.current === null) return
    if (Math.abs(clientX - dragStartX.current) > 5) isDragging.current = true
  }

  const handleDragEnd = (clientX: number) => {
    setIsGrabbing(false)
    if (dragStartX.current === null || !isDragging.current) { dragStartX.current = null; return }
    const delta = dragStartX.current - clientX
    if (delta > SWIPE_THRESHOLD) setCurrentSlide(s => (s + 1) % SLIDES.length)
    else if (delta < -SWIPE_THRESHOLD) setCurrentSlide(s => (s - 1 + SLIDES.length) % SLIDES.length)
    dragStartX.current = null
    isDragging.current = false
  }

  return (
    <section
      className="relative h-screen min-h-[700px] overflow-hidden bg-[#000000]"
      style={{ cursor: isGrabbing ? 'grabbing' : 'grab', userSelect: 'none' }}
      onMouseDown={e => handleDragStart(e.clientX)}
      onMouseMove={e => { if (dragStartX.current !== null) handleDragMove(e.clientX) }}
      onMouseUp={e => handleDragEnd(e.clientX)}
      onMouseLeave={() => { if (dragStartX.current !== null) { setIsGrabbing(false); dragStartX.current = null } }}
      onTouchStart={e => handleDragStart(e.touches[0].clientX)}
      onTouchMove={e => handleDragMove(e.touches[0].clientX)}
      onTouchEnd={e => handleDragEnd(e.changedTouches[0].clientX)}
    >
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{
            opacity: i === currentSlide ? 1 : 0,
            zIndex: i === currentSlide ? 10 : 0
          }}
        >
          {slide.type === 'video' ? (
            <video
              ref={(el) => { if (el) videoRefs.current[i] = el; }}
              src={slide.src}
              muted
              playsInline
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
          ) : (
            <img
              src={slide.src}
              alt={slide.headline}
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
          )}
          {/* Added 40% black overlay for text legibility on all backgrounds */}
          <div className="absolute inset-0 bg-black/40 z-0" />
          <div className="absolute inset-0 z-0" style={{ background: 'linear-gradient(to right, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.6) 40%, transparent 100%)' }} />
          <div className="absolute inset-0 z-0" style={{ background: 'linear-gradient(to top, rgba(15,23,42,1) 0%, transparent 20%)' }} />
        </div>
      ))}

      <div className="relative z-20 h-full flex flex-col justify-center px-8 md:px-16 max-w-[1400px] mx-auto pt-20 pointer-events-none">
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            className="absolute max-w-[900px] transition-all duration-700"
            style={{
              opacity: i === currentSlide ? 1 : 0,
              transform: i === currentSlide ? 'translateX(0)' : 'translateX(-40px)',
              pointerEvents: i === currentSlide ? 'auto' : 'none'
            }}
          >
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.25em', color: '#facc15', textTransform: 'uppercase', marginBottom: '1.5rem' }}>{slide.eyebrow}</p>
            <h1 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.5rem, 10vw, 8rem)', fontWeight: 700, lineHeight: 1, letterSpacing: '0.02em', color: '#ffffff', textTransform: 'uppercase', marginBottom: '1.5rem' }}>{slide.headline}</h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.2rem', fontWeight: 400, color: '#cbd5e1', marginBottom: '3.5rem', maxWidth: '500px', lineHeight: 1.6 }}>{slide.sub}</p>

            <div className="flex flex-col sm:flex-row items-start gap-6 pointer-events-auto w-full max-w-[280px] sm:max-w-none">
              <Link
                href={slide.href}
                className="w-full sm:w-[280px] py-4 sm:py-5 flex items-center justify-center gap-4 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#0f172a] bg-white transition-colors duration-300 hover:bg-[#93c5fd]"
              >
                {slide.cta} <span className="text-xl leading-none">→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 md:translate-x-0 md:bottom-16 md:left-auto md:right-16 z-30 flex items-center gap-4 sm:gap-6 pointer-events-auto">
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.7rem', letterSpacing: '0.2em', color: '#cbd5e1' }}>0{currentSlide + 1}</span>
        <div className="flex gap-2">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className="transition-all duration-300"
              style={{ width: i === currentSlide ? '3rem' : '1rem', height: '2px', background: i === currentSlide ? '#ffffff' : 'rgba(255,255,255,0.3)', border: 'none', cursor: 'pointer' }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.7rem', letterSpacing: '0.2em', color: '#64748b' }}>0{SLIDES.length}</span>
      </div>
    </section>
  )
}
