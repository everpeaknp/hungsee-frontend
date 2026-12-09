import Link from 'next/link'
import { CLASSES, TRAINERS } from '@/data/mock-data'
import { publicBookingPath, sectionLinks } from '@/data/navigation'

const schedule = CLASSES.filter(session => session.date === CLASSES[0]?.date)
const trainerNames = new Map(TRAINERS.map(trainer => [trainer.id, trainer.name]))

export default function HomeSchedule() {
  return (
    <section className="py-32 px-8 bg-[#0f172a] border-t border-white/5">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#1e3a8a', marginBottom: '1rem' }}>Sample Timetable</p>
            <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', color: '#ffffff', textTransform: 'uppercase', lineHeight: 1 }}>A Day of Training</h2>
          </div>
          <Link href={sectionLinks.timetable} style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#ffffff', borderBottom: '1px solid #ffffff', paddingBottom: '0.2rem' }}>View Timetable →</Link>
        </div>

        <div className="space-y-4">
          {schedule.map(cls => (
              <div key={cls.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-6 md:p-8 rounded-xl border border-white/5 bg-[#0f172a] hover:border-[#93c5fd]/30 hover:bg-[#1e3a8a]/10 transition-all group" style={{ backgroundColor: 'var(--bg-surface, #0f172a)' }}>
                <div className="md:col-span-4 flex flex-col gap-2">
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.15em', color: '#93c5fd' }}>{cls.time}</span>
                  <h3 style={{ fontSize: '1.8rem', color: 'var(--text-main, #ffffff)', textTransform: 'uppercase', lineHeight: 1.1 }}>{cls.name}</h3>
                </div>

                <div className="md:col-span-4">
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: 'var(--text-muted, #cbd5e1)' }}>with {trainerNames.get(cls.trainerId)}</p>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: 'var(--text-muted-lighter, #64748b)', marginTop: '0.2rem' }}>{cls.intensity} Intensity</p>
                </div>

                <div className="md:col-span-4 flex flex-col sm:flex-row items-center justify-start md:justify-end gap-4 md:gap-6 mt-4 md:mt-0">
                  <div className="w-full md:w-auto">
                    <span
                      className="inline-flex justify-center items-center w-full md:w-auto px-4 py-3 md:py-1.5 rounded text-xs font-bold tracking-widest uppercase"
                      style={{
                        fontFamily: 'var(--font-sans)',
                        background: cls.slots === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(147,197,253,0.1)',
                        color: cls.slots === 0 ? 'var(--text-muted-lighter, #64748b)' : '#93c5fd',
                        border: '1px solid ' + (cls.slots === 0 ? 'var(--border-inactive, rgba(255,255,255,0.1))' : 'rgba(147,197,253,0.3)')
                      }}
                    >
                      {cls.slots === 0 ? 'Full' : cls.slots + ' Slots Left'}
                    </span>
                  </div>
                  {cls.slots > 0 ? (
                    <Link
                      href={publicBookingPath(cls.id)}
                      className="w-full md:w-auto text-center px-6 py-3 md:py-3 border border-white/20 text-white rounded text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-[#0f172a] transition-all flex items-center justify-center gap-2"
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      View Sample <span className="text-lg leading-none">→</span>
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="w-full md:w-auto px-6 py-3 border border-white/5 text-white/30 rounded text-xs font-bold tracking-widest uppercase cursor-not-allowed flex items-center justify-center gap-2"
                      style={{ fontFamily: 'var(--font-sans)' }}
                    >
                      Full in Sample
                    </button>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}
