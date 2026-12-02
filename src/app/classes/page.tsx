import type { Metadata } from 'next'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import ClassSchedule from '@/components/classes/ClassSchedule'
import ClassesMotion from '@/components/classes/ClassesMotion'
import { ClassesOpening, FirstClassGuide, GroupExperience } from '@/components/classes/ClassesEditorial'
import styles from '@/components/classes/Classes.module.css'

export const metadata: Metadata = {
  title: 'Classes | Monster Gym Pokhara',
  description: 'Explore group classes, training programs and the sample timetable at Monster Gym Pokhara.',
}

export default async function ClassesPage({ searchParams }: {
  searchParams: Promise<{ loggedIn?: string | string[] }>
}) {
  const { loggedIn } = await searchParams
  const keepLoginFlag = (Array.isArray(loggedIn) ? loggedIn[0] : loggedIn) === 'true'

  return (
    <>
      <a className={styles.skipLink} href="#classes-main">Skip to content</a>
      <Navbar />
      <ClassesMotion>
        <ClassesOpening />
        <ClassSchedule keepLoginFlag={keepLoginFlag} />
        <GroupExperience />
        <FirstClassGuide />
      </ClassesMotion>
      <Footer />
    </>
  )
}
