import styles from './HomeMarquee.module.css'

export default function HomeMarquee() {
  return (
    <div data-nav-theme="light" className={`${styles.marquee} w-full bg-[#f4f5f7] py-5 border-y border-gray-200 overflow-hidden relative z-20 flex cursor-default`}>
      <div className={`${styles.track} gap-12 font-display text-xl tracking-widest text-[#1e3a8a] uppercase opacity-100`}>
        {Array(8).fill('MONSTER GYM POKHARA • STRENGTH TRAINING • GROUP FITNESS • INDOOR TURF • COACHED TRAINING • ').map((text, i) => (
          <span key={i} aria-hidden={i > 0} className="whitespace-nowrap hover:text-[#0f172a] transition-colors">{text}</span>
        ))}
      </div>
    </div>
  )
}
