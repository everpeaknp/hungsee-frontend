/* eslint-disable @next/next/no-img-element -- Render the Unsplash crop directly, as on the homepage. */
import { arenaHeaderPhoto } from './arena-content'
import styles from './ArenaHeader.module.css'

export default function ArenaHeader() {
  return (
    <header className={`${styles.header} pt-40 pb-16 px-8 bg-[#0f172a] border-b border-white/5`}>
      <img className={styles.background} src={arenaHeaderPhoto} alt="" width={2000} height={1200} fetchPriority="high" />
      <div className="max-w-[1000px] mx-auto text-center">
        <div className="mb-6 flex flex-col items-center gap-4">
          <span className="w-8 h-1 bg-[#facc15]" aria-hidden="true" />
          <span className={styles.eyebrow}>Inside Monster Gym</span>
        </div>
        <h1 className={styles.heading}>Arena Facilities</h1>
        <p className={`mx-auto ${styles.description}`}>Explore the gym floor, lockers and sauna.</p>
      </div>
    </header>
  )
}
