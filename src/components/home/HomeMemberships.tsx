'use client'

import { MEMBERSHIPS } from './home-content'

export default function HomeMemberships() {
  return (
    <section className="relative py-32 px-8 bg-[#0b1120] border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-24">
          <h2 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase' }}>Join The Arena</h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.1rem', color: '#94a3b8', marginTop: '1rem' }}>No hidden fees. Just transparent, elite access.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {MEMBERSHIPS.map((plan, i) => (
            <div key={i} className={`p-10 md:p-14 relative group ${i === 1 ? 'bg-gradient-to-b from-[#1e3a8a] to-[#0b1120] border border-[#1e3a8a] lg:scale-105 z-10 shadow-2xl' : 'bg-[#0b1120] border border-white/10 hover:border-white/30'} transition-all duration-500`}>
              {i === 1 && <div className="absolute top-0 right-8 bg-[#facc15] text-[#0f172a] text-xs font-bold tracking-widest px-3 py-1 uppercase translate-y-[-50%] shadow-lg shadow-yellow-500/20">Most Popular</div>}

              <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '2rem', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', marginBottom: '1rem' }}>{plan.title}</h3>
              <div className="flex items-baseline gap-2 mb-8 border-b border-white/10 pb-8">
                <p style={{ fontFamily: "'Oswald', sans-serif", fontSize: '3rem', fontWeight: 700, color: '#ffffff', lineHeight: 1 }}>{plan.price}</p>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '1rem', color: '#94a3b8', fontWeight: 600 }}>{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-12">
                {plan.features.map((feat, j) => (
                  <li key={j} style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.95rem', color: '#cbd5e1', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span className="text-[#facc15] font-bold">✓</span> {feat}
                  </li>
                ))}
              </ul>
              <button
                style={{
                  display: 'block',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: i === 1 ? '#0f172a' : '#ffffff',
                  background: i === 1 ? '#ffffff' : 'transparent',
                  border: `1px solid ${i === 1 ? '#ffffff' : 'rgba(255,255,255,0.2)'}`,
                  padding: '1.2rem 0',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  width: '100%'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = i === 1 ? '#93c5fd' : '#ffffff'; e.currentTarget.style.color = '#0f172a'; e.currentTarget.style.borderColor = i === 1 ? '#93c5fd' : '#ffffff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = i === 1 ? '#ffffff' : 'transparent'; e.currentTarget.style.color = i === 1 ? '#0f172a' : '#ffffff'; e.currentTarget.style.borderColor = i === 1 ? '#ffffff' : 'rgba(255,255,255,0.2)'; }}
              >
                Pay with eSewa
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
