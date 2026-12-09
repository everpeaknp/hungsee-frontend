import Image from 'next/image'
import styles from './HomeAbout.module.css'
import { gymPhoto } from '@/data/gym-media'

export default function HomeAbout() {
  return (
    <section className={`${styles.section} relative py-32 md:py-48 px-8 flex items-center justify-center min-h-[800px] max-lg:min-h-0 max-lg:px-[clamp(1.25rem,5vw,2rem)] max-lg:py-[clamp(4rem,12vw,7rem)]`}>
      <div className={styles.backdrop}>
        <div className={styles.imageFrame}>
          <Image
            src={gymPhoto('athlete-portrait-dumbbell-rack-landscape-01')}
            alt=""
            fill
            sizes="100vw"
            loading="lazy"
            className="object-cover object-[53%_43%] grayscale"
          />
        </div>
      </div>
      {/* Dark overlay for readability, strictly using #0f172a to maintain alternating section contrast */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0f172a]/95 via-[#0f172a]/80 to-[#0f172a]/95" />

      <div className="max-w-[1000px] mx-auto text-center relative z-10">
        <div className={`${styles.eyebrow} mb-8 flex flex-col items-center gap-4`}>
           <div className="w-12 h-1 bg-[#facc15]"></div>
           <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.25em', color: '#facc15', textTransform: 'uppercase' }}>The Arena</span>
        </div>
        <h2 className={styles.title} style={{ fontSize: 'clamp(2.5rem, 6vw, 6rem)', lineHeight: 1.1, textTransform: 'uppercase', color: '#ffffff' }}>
          REDEFINE YOUR LIMITS
        </h2>
        <div className={`${styles.copy} space-y-6 mb-16 mx-auto max-w-[800px] max-md:mb-9 max-md:space-y-4`}>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1.25rem', lineHeight: 1.8, color: '#f8fafc', fontWeight: 300 }}>
            Train on the strength floor or join a workout on the indoor turf at Monster Gym in Pokhara.
          </p>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', lineHeight: 1.8, color: '#cbd5e1' }}>
            The gym brings barbell work, cardio equipment, and coached movement together under one roof.
          </p>
        </div>

        <ul className={`${styles.categories} mx-auto grid max-w-[800px] grid-cols-1 gap-12 border-t border-white/20 pt-12 max-md:gap-6 max-md:pt-7 md:grid-cols-3`}>
          {[
            ['Strength', 'Floor'],
            ['Indoor', 'Turf'],
            ['Group', 'Fitness'],
          ].map(([title, label]) => (
            <li key={title}>
              <p className="mb-2 font-display text-[2.5rem] leading-none text-white">{title}</p>
              <p className="text-xs font-bold tracking-[.1em] uppercase text-[#93c5fd]">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
