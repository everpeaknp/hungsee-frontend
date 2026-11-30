import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ArenaSections from './ArenaSections'

export const metadata: Metadata = {
  title: 'The Arena | Monster Gym',
  description: 'Explore the gym floor, locker access and sauna at the Monster Gym Arena.',
}

export default function ArenaPage() {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#facc15] focus:px-4 focus:py-3 focus:text-[#0f172a]">
        Skip to content
      </a>
      <Navbar />
      <ArenaSections />
      <Footer />
    </>
  )
}
