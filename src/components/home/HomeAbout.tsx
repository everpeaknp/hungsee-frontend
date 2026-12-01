export default function HomeAbout() {
  return (
    <section className="relative py-32 md:py-48 px-8 flex items-center justify-center min-h-[800px]">
      {/* Fixed Parallax Background */}
      <div
        className="absolute inset-0 z-0 bg-fixed bg-center bg-cover filter grayscale"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=2000&q=80')" }}
      />
      {/* Dark overlay for readability, strictly using #0f172a to maintain alternating section contrast */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0f172a]/95 via-[#0f172a]/80 to-[#0f172a]/95" />

      <div className="max-w-[1000px] mx-auto text-center relative z-10">
        <div className="mb-8 flex flex-col items-center gap-4">
           <div className="w-12 h-1 bg-[#facc15]"></div>
           <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.25em', color: '#facc15', textTransform: 'uppercase' }}>The Arena</span>
        </div>
        <h2 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.5rem, 6vw, 6rem)', fontWeight: 700, lineHeight: 1.1, textTransform: 'uppercase', marginBottom: '2.5rem', color: '#ffffff' }}>
          REDEFINE YOUR LIMITS
        </h2>
        <div className="space-y-6 mb-16 mx-auto max-w-[800px]">
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.25rem', lineHeight: 1.8, color: '#f8fafc', fontWeight: 300 }}>
            Monster Gym was born out of a desire to create a training environment that refuses to compromise on quality or aesthetic.
          </p>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '1rem', lineHeight: 1.8, color: '#cbd5e1' }}>
            We combine architectural aesthetics with elite standard equipments and professional educators. This isn&apos;t just a gym—it&apos;s an arena where you conquer yourself.
          </p>
        </div>

        {/* Clean Stats Grid centered */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/20 pt-12 max-w-[800px] mx-auto">
          <div>
            <p style={{ fontFamily: "'Oswald', sans-serif", fontSize: '2.5rem', fontWeight: 700, color: '#ffffff', lineHeight: 1, marginBottom: '0.5rem' }}>10K+</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', color: '#93c5fd', textTransform: 'uppercase' }}>Sqft Space</p>
          </div>
          <div>
            <p style={{ fontFamily: "'Oswald', sans-serif", fontSize: '2.5rem', fontWeight: 700, color: '#ffffff', lineHeight: 1, marginBottom: '0.5rem' }}>24/7</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', color: '#93c5fd', textTransform: 'uppercase' }}>Access</p>
          </div>
          <div>
            <p style={{ fontFamily: "'Oswald', sans-serif", fontSize: '2.5rem', fontWeight: 700, color: '#ffffff', lineHeight: 1, marginBottom: '0.5rem' }}>50+</p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', color: '#93c5fd', textTransform: 'uppercase' }}>Pro Classes</p>
          </div>
        </div>
      </div>
    </section>
  )
}
