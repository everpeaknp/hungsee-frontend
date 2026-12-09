import SmoothScrollProvider from '@/providers/SmoothScrollProvider'
import { trainingClip } from '@/data/gym-media'
import { marketingMetadata } from '@/data/site-metadata'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import ClassSchedule from '@/components/classes/ClassSchedule'
import ClassesHero from '@/components/classes/ClassesHero'
import ClassesMotion from '@/components/classes/ClassesMotion'
import { FirstClassGuide, GroupExperience } from '@/components/classes/ClassesEditorial'
import styles from '@/components/classes/Classes.module.css'

export const metadata = marketingMetadata('/classes')

export default async function ClassesPage({ searchParams }: {
  searchParams: Promise<{ loggedIn?: string | string[] }>
}) {
  const { loggedIn } = await searchParams
  const keepLoginFlag = (Array.isArray(loggedIn) ? loggedIn[0] : loggedIn) === 'true'

  return (
    <>
      <SmoothScrollProvider />
      <a className={styles.skipLink} href="#classes-main">Skip to content</a>
      <Navbar />
      <ClassesMotion>
        <ClassesHero />
        <ClassSchedule keepLoginFlag={keepLoginFlag} />
        <GroupExperience />
        <FirstClassGuide />
      </ClassesMotion>
      <Footer film={trainingClip('barbell-deadlift-training')} />
    </>
  )
}
