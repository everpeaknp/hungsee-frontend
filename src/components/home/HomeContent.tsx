import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import VisitSection from '@/components/shared/VisitSection'
import HomeHero from './HomeHero'
import HomeMarquee from './HomeMarquee'
import HomeAbout from './HomeAbout'
import HomePhotoCollage from './HomePhotoCollage'
import HomeFacilities from './HomeFacilities'
// import HomeTrainIntent from './HomeTrainIntent'
import HomePrograms from './HomePrograms'
import HomeTrainers from './HomeTrainers'
// import HomeCommunity from './HomeCommunity'
// import HomeSchedule from './HomeSchedule'
import HomeKineticType from './HomeKineticType'
import HomeMemberships from './HomeMemberships'
import HomeCampaign from './HomeCampaign'

export default function HomeContent() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-[#f4f5f7] overflow-x-clip">
      <Navbar />
      <main data-nav-theme="dark" tabIndex={-1}>
        <HomeHero />
        <HomeMarquee />
        <HomeAbout />
        <HomePhotoCollage />
        <HomeFacilities />
        {/* <HomeTrainIntent /> */}
        <HomePrograms />
        <HomeTrainers />
        {/* <HomeCommunity /> */}
        {/* <HomeSchedule /> */}
        <HomeKineticType />
        <HomeMemberships />
        <HomeCampaign />
        <VisitSection layout="home" />
      </main>
      <Footer compactOnMobile />
    </div>
  )
}
