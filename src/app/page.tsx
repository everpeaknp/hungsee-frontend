import HomeContent from '@/components/home/HomeContent'
import SmoothScrollProvider from '@/providers/SmoothScrollProvider'
import { gymStructuredData, marketingMetadata } from '@/data/site-metadata'

export const metadata = marketingMetadata('/')

export default function HomePage() {
  const gym = gymStructuredData()
  return (
    <>
      <SmoothScrollProvider />
      {gym && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(gym).replace(/</g, '\\u003c') }}
        />
      )}
      <HomeContent />
    </>
  )
}
