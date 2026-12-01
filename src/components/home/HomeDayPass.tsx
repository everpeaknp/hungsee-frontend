'use client'

export default function HomeDayPass() {
  return (
    <section className="bg-gradient-to-r from-[#1e3a8a] to-[#0b1120] text-white relative overflow-hidden border-y border-white/10">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 relative z-10">

        {/* CRM Form */}
        <div className="p-12 md:p-24 border-b lg:border-b-0 lg:border-r border-white/10">
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#93c5fd', marginBottom: '1rem' }}>Experience The Arena</p>
          <h2 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.5rem, 4vw, 4rem)', fontWeight: 700, textTransform: 'uppercase', lineHeight: 1, marginBottom: '2rem' }}>Claim Your Free Day Pass</h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '1rem', color: '#cbd5e1', marginBottom: '3rem', maxWidth: '400px' }}>
            Drop your details below to activate your 24-hour full access pass. Step inside and feel the difference.
          </p>

          <form className="space-y-4 max-w-md" onSubmit={e => e.preventDefault()}>
            <input type="text" placeholder="Full Name" className="w-full bg-[#0b1120] border border-white/30 p-4 text-white placeholder-white/50 focus:outline-none focus:border-[#93c5fd] transition-colors shadow-inner" />
            <input type="tel" placeholder="Phone Number" className="w-full bg-[#0b1120] border border-white/30 p-4 text-white placeholder-white/50 focus:outline-none focus:border-[#93c5fd] transition-colors shadow-inner" />
            <select defaultValue="" className="w-full bg-[#0b1120] border border-white/30 p-4 text-white/70 focus:outline-none focus:border-[#93c5fd] appearance-none transition-colors shadow-inner">
              <option value="" disabled>Primary Goal</option>
              <option value="strength">Strength & Muscle</option>
              <option value="weightloss">Weight Loss</option>
              <option value="endurance">Endurance & Cardio</option>
              <option value="general">General Fitness</option>
            </select>
            <button type="submit" style={{ width: '100%', background: '#ffffff', color: '#0f172a', padding: '1.4rem', fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', transition: 'background 0.3s' }} className="hover:bg-[#93c5fd] mt-4 shadow-lg shadow-black/20">
              Get Free Pass
            </button>
          </form>
        </div>

        {/* Location & Hours */}
        <div className="p-12 md:p-24 flex flex-col justify-center relative bg-[#0b1120]/50 backdrop-blur-sm">
          <h3 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '2.5rem', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', marginBottom: '3rem' }}>Location & Hours</h3>

          <div className="space-y-10 relative z-10">
            <div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.15em', color: '#93c5fd', textTransform: 'uppercase', marginBottom: '0.8rem' }}>Address</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.2rem', color: '#f8fafc', lineHeight: 1.6 }}>123 Lakeside Road<br/>Pokhara, Nepal 33700</p>
            </div>
            <div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.15em', color: '#93c5fd', textTransform: 'uppercase', marginBottom: '0.8rem' }}>Hours of Operation</p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.2rem', color: '#cbd5e1', lineHeight: 1.8 }}>Monday - Friday: <span className="text-white font-bold">24 Hours</span><br/>Weekends: <span className="text-white font-bold">6:00 AM - 10:00 PM</span></p>
            </div>
            <div className="pt-2 flex gap-6 items-center">
              <a href="#" className="text-white text-sm font-bold tracking-widest uppercase hover:text-[#93c5fd] transition-colors border-b border-white hover:border-[#93c5fd] pb-1">Get Directions</a>
            </div>
          </div>

          {/* Faded map graphic element */}
          <div className="absolute top-1/2 -right-20 transform -translate-y-1/2 w-96 h-96 border-[40px] border-white/5 rounded-full pointer-events-none mix-blend-overlay"></div>
        </div>
      </div>
    </section>
  )
}
