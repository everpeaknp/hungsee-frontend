import AboutSections from '@/components/about/AboutSections'
import { aboutHeroPhoto } from '@/components/about/about-content'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import { routes } from '@/data/navigation'
import { marketingMetadata } from '@/data/site-metadata'
import SmoothScrollProvider from '@/providers/SmoothScrollProvider'

export const metadata = marketingMetadata(routes.about, aboutHeroPhoto)

export default function AboutPage() {
  return (
    <>
      <SmoothScrollProvider />
      <a href="#about-main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#facc15] focus:px-4 focus:py-3 focus:text-[#0f172a]">
        Skip to content
      </a>
      <Navbar />
      <AboutSections />
      <Footer showClosing={false} />
    </>
  )
}
