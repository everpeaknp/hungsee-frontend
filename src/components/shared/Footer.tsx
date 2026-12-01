"use client"

export default function Footer() {
  return (
    <footer className="text-white pt-16 pb-12 px-8 bg-[#0b1120]">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="mb-6">
            <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: '2.5rem', fontWeight: 700, letterSpacing: '0.05em', color: '#ffffff', display: 'block', lineHeight: 1 }}>MONSTER</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.7rem', letterSpacing: '0.25em', color: '#facc15', textTransform: 'uppercase', fontWeight: 700 }}>Gym</span>
          </div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.95rem', lineHeight: 1.8, color: '#64748b', maxWidth: '280px' }}>Empowering your fitness journey with aesthetic environments and standard equipments.</p>
        </div>

        <div>
          <h4 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '1.1rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#ffffff', marginBottom: '2rem' }}>Explore</h4>
          <ul className="space-y-3">
            {['About Us', 'Classes & Programs', 'Trainers', 'Booking', 'Contact'].map(l => (
              <li key={l}>
                <a href="#" style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', color: '#64748b', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#64748b')}
                >{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '1.1rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#ffffff', marginBottom: '2rem' }}>Legal</h4>
          <ul className="space-y-3">
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map(l => (
              <li key={l}>
                <a href="#" style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', color: '#64748b', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
                  onMouseLeave={e => (e.currentTarget.style.color = '#64748b')}
                >{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '1.1rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#ffffff', marginBottom: '2rem' }}>Newsletter</h4>
          <form onSubmit={e => e.preventDefault()} className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Your email address"
              style={{ width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', padding: '1rem', fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', color: '#ffffff', outline: 'none' }}
            />
            <button
              type="submit"
              style={{ background: '#ffffff', border: 'none', padding: '1rem', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#0f172a', transition: 'background 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#93c5fd')}
              onMouseLeave={e => (e.currentTarget.style.background = '#ffffff')}
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/5 pt-8 max-w-[1400px] mx-auto">
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.75rem', letterSpacing: '0.15em', color: '#475569', textTransform: 'uppercase' }}>© 2026 Monster Gym. All Rights Reserved.</p>
      </div>
    </footer>
  )
}
