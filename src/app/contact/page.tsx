import ContactForm from '@/components/contact/ContactForm'
import ContactHero from '@/components/contact/ContactHero'
import ContactSocials from '@/components/contact/ContactSocials'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import VisitSection from '@/components/shared/VisitSection'
import { routes } from '@/data/navigation'
import { marketingMetadata } from '@/data/site-metadata'
import SmoothScrollProvider from '@/providers/SmoothScrollProvider'

export const metadata = marketingMetadata(routes.contact)

export default function ContactPage() {
  return (
    <>
      <SmoothScrollProvider />
      <a href="#contact-main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[#facc15] focus:px-4 focus:py-3 focus:text-[#0f172a]">
        Skip to content
      </a>
      <Navbar />
      <main id="contact-main" data-nav-theme="dark" tabIndex={-1}>
        <ContactHero />
        <VisitSection />
        <ContactForm />
        <ContactSocials />
      </main>
      <Footer showClosing={false} />
    </>
  )
}
