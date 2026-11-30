import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import GalleryCollection from './GalleryCollection'
import styles from './Gallery.module.css'

export const metadata: Metadata = {
  title: 'Gallery | Monster Gym',
  description: 'Explore a photo gallery inspired by the spaces, people and training at Monster Gym.',
}

export default function GalleryPage() {
  return (
    <>
      <a className={styles.skipLink} href="#gallery-main">Skip to content</a>
      <Navbar />
      <main id="gallery-main" className={styles.gallery} tabIndex={-1}>
        <header className="pt-40 pb-16 px-8 bg-[#0f172a] border-b border-white/5">
          <div className="max-w-[1000px] mx-auto text-center">
            <div className="mb-6 flex flex-col items-center gap-4">
              <span className="w-8 h-1 bg-[#facc15]" aria-hidden="true" />
              <span className={styles.eyebrow}>Inside Monster Gym</span>
            </div>
            <h1 className={styles.heading}>Gallery</h1>
            <p className={`mx-auto ${styles.headerCopy}`}>Training spaces, people and life around the gym.</p>
          </div>
        </header>

        <GalleryCollection />
      </main>
      <Footer />
    </>
  )
}
