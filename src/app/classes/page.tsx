import type { Metadata } from 'next'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import PageHeader from '@/components/shared/PageHeader'
import { arenaExperiencePhoto } from '@/data/arena-content'
import ClassSchedule from '@/components/classes/ClassSchedule'
import styles from '@/components/classes/Classes.module.css'

export const metadata: Metadata = {
  title: 'Classes | Monster Gym Pokhara',
  description: 'Explore the class programs and sample timetable at Monster Gym Pokhara.',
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
      <main id="classes-main" className={styles.page} tabIndex={-1}>
        <PageHeader
          title="Classes"
          photo={{ src: arenaExperiencePhoto.src, width: 1800, height: 950 }}
          action={<a className={styles.headerLink} href="#class-timetable">View timetable <span aria-hidden="true">↓</span></a>}
        />
        <ClassSchedule keepLoginFlag={keepLoginFlag} />
      </main>
      <Footer />
    </>
  )
}
