'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const NAV_LINKS = ['Home', 'Arena', 'Classes', 'Gallery', 'Trainers', 'Memberships', 'Contact']
const NAV_PATHS: Record<string, string> = { Arena: '/arena', Gallery: '/gallery' }

export default function HomeNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(15, 23, 42, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
        padding: scrolled ? '0.5rem 0' : '1.5rem 0'
      }}
    >
      <div className="max-w-[1400px] mx-auto px-8 flex items-center justify-between relative">

        {/* Left Links */}
        <div className="hidden lg:flex items-center flex-1">
          <ul className="flex items-center gap-10">
            {NAV_LINKS.slice(0, 4).map(l => (
              <li key={l}>
                <Link
                  href={NAV_PATHS[l] ?? '#'}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: '#cbd5e1',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#cbd5e1')}
                >
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Centered Text Logo */}
        <a href="#" className="flex flex-col items-center leading-none z-50 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: '2.2rem', fontWeight: 700, letterSpacing: '0.05em', color: '#ffffff' }}>MONSTER</span>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.65rem', letterSpacing: '0.3em', color: '#facc15', textTransform: 'uppercase', marginTop: '0.2rem', fontWeight: 700 }}>Gym</span>
        </a>

        {/* Right Links + CTA */}
        <div className="hidden lg:flex items-center justify-end flex-1 gap-10">
          <ul className="flex items-center gap-10">
            {NAV_LINKS.slice(4).map(l => (
              <li key={l}>
                <a
                  href="#"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: '#cbd5e1',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#cbd5e1')}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <Link href="/register"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#0f172a',
              background: '#facc15',
              padding: '0.8rem 1.8rem',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.3s',
              textDecoration: 'none'
            }}
            className="hover:bg-[#fbbf24] shadow-md shadow-yellow-500/20 rounded font-bold"
            onMouseEnter={e => { e.currentTarget.style.background = '#fbbf24' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#facc15' }}
          >
            Join Now
          </Link>
        </div>

        <button
          className="lg:hidden flex flex-col gap-1.5 p-2 z-50 relative"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 transition-all bg-white" style={{ transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : '' }} />
          <span className="block w-6 h-0.5 transition-all bg-white" style={{ opacity: menuOpen ? 0 : 1 }} />
          <span className="block w-6 h-0.5 transition-all bg-white" style={{ transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : '' }} />
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden absolute top-0 left-0 w-full max-h-dvh overflow-y-auto bg-[#0f172a] pt-24 pb-12 px-8 flex flex-col gap-6 border-b border-white/10">
            {NAV_LINKS.map(l => (
              <Link key={l} href={NAV_PATHS[l] ?? '#'} onClick={() => setMenuOpen(false)} style={{ fontFamily: "'Oswald', sans-serif", fontSize: '1.5rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#ffffff' }}>{l}</Link>
            ))}
            <Link href="/register" onClick={() => setMenuOpen(false)} style={{ fontFamily: "'Inter', sans-serif", fontSize: '1rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#0f172a', background: '#facc15', padding: '1rem', textAlign: 'center', marginTop: '1rem', textDecoration: 'none' }} className="rounded shadow-md shadow-yellow-500/20 font-bold">Join Now</Link>
          </div>
      )}
    </nav>
  )
}
