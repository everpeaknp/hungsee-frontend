import HomeContent from '@/components/home/HomeContent'
import IntroAnimation from '@/components/home/IntroAnimation'

export default function HomePage() {
  return (
    <IntroAnimation>
      <HomeContent />
    </IntroAnimation>
  )
}
