import styles from './HomeMarquee.module.css'

export default function HomeMarquee() {
  return (
    <div className={`${styles.marquee} w-full bg-[#f4f5f7] py-5 border-y border-gray-200 overflow-hidden relative z-20 flex cursor-default`}>
      <div className={`${styles.track} gap-12 font-['Oswald'] text-xl font-bold tracking-widest text-[#1e3a8a] uppercase opacity-100`}>
        {Array(8).fill('LIMITED TIME OFFER: 1ST MONTH FREE • OPEN 7 DAYS • AESTHETIC ENVIRONMENT • STANDARD EQUIPMENTS • PROFESSIONAL TRAINERS • ').map((text, i) => (
          <span key={i} className="whitespace-nowrap hover:text-[#0f172a] transition-colors">{text}</span>
        ))}
      </div>
    </div>
  )
}
