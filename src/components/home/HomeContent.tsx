import Footer from '@/components/shared/Footer'
import HomeNavbar from './HomeNavbar'
import HomeHero from './HomeHero'
import HomeMarquee from './HomeMarquee'
import HomeAbout from './HomeAbout'
import HomePhotoCollage from './HomePhotoCollage'
import HomeFacilities from './HomeFacilities'
import HomePrograms from './HomePrograms'
import HomeTrainers from './HomeTrainers'
import HomeTestimonials from './HomeTestimonials'
import HomeReviews from './HomeReviews'
import HomeSchedule from './HomeSchedule'
import HomeMemberships from './HomeMemberships'
import HomeDayPass from './HomeDayPass'

export default function HomeContent() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-[#f4f5f7] overflow-x-clip">
      <HomeNavbar />
      <HomeHero />
      <HomeMarquee />
      <HomeAbout />
      <HomePhotoCollage />
      <HomeFacilities />
      <HomePrograms />
      <HomeTrainers />
      <HomeTestimonials />
      <HomeReviews />
      <HomeSchedule />
      <HomeMemberships />
      <HomeDayPass />
      <Footer />
    </div>
  )
}
