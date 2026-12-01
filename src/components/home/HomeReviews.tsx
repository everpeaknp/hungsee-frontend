import { COMMUNITY_REVIEWS } from './home-content'

export default function HomeReviews() {
  return (
    <section className="py-32 px-8 bg-[#0b1120] border-t border-white/5">
      <div className="max-w-[1400px] mx-auto text-center">
        <h2 style={{ fontFamily: "'Oswald', sans-serif", fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 400, color: '#ffffff', textTransform: 'uppercase', marginBottom: '4rem', lineHeight: 1.2 }}>
          <span style={{ color: '#94a3b8' }}>REAL RESULTS.</span><br/>
          <span style={{ fontWeight: 700 }}>REAL MEMBERS.</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {COMMUNITY_REVIEWS.map((review, i) => (
            <div key={i} className="flex flex-col bg-[#131b2e] p-8 border border-white/5 hover:border-white/20 transition-all rounded-sm relative">
              {/* Google-style rating stars */}
              <div className="flex gap-1 mb-6 text-yellow-400">
                {[...Array(review.rating)].map((_, j) => (
                  <svg key={j} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>

              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '1.05rem', lineHeight: 1.8, color: '#cbd5e1', marginBottom: '2rem', flexGrow: 1 }}>
                &quot;{review.text}&quot;
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-[#1e3a8a] flex items-center justify-center text-white font-bold text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 style={{ fontFamily: "'Oswald', sans-serif", fontSize: '1.2rem', fontWeight: 700, color: '#ffffff', textTransform: 'uppercase', marginBottom: '0.1rem' }}>{review.name}</h4>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.8rem', color: '#64748b' }}>{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
