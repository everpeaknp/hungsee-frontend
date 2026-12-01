import type { Metadata } from 'next'
import Navbar from '@/components/shared/Navbar'
import Footer from '@/components/shared/Footer'
import PageHeader from '@/components/shared/PageHeader'
import GalleryCollection from '@/components/gallery/GalleryCollection'
import styles from '@/components/gallery/Gallery.module.css'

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
        <PageHeader title="Gallery" description="Training spaces, people and life around the gym." />

        <GalleryCollection />
      </main>
      <Footer />
    </>
  )
}
