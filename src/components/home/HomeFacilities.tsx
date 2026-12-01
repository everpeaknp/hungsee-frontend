import { FACILITIES } from './home-content'

export default function HomeFacilities() {
  return (
    <section className="py-24 px-8 bg-[#0b1120]">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#93c5fd', marginBottom: '1rem' }}>The Environment</p>
            <h2 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', lineHeight: 1 }}>Premium Facilities</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px]">
          {FACILITIES.map((fac, i) => (
            <div key={i} className={`relative group overflow-hidden ${fac.span} bg-slate-900`}>
              <img src={fac.image} alt={fac.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8 flex flex-col justify-end">
                <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '2rem', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{fac.title}</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '1rem', color: '#cbd5e1', maxWidth: '400px', transform: 'translateY(20px)', opacity: 0, transition: 'all 0.4s ease' }} className="group-hover:translate-y-0 group-hover:opacity-100">{fac.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
