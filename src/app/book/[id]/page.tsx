import { workflowRobots } from '@/data/site-metadata'
import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { CLASSES } from '@/data/mock-data'
import Navbar from '@/components/shared/Navbar'
import PublicBooking from '@/components/booking/PublicBooking'

export const metadata = { title: 'Class Booking | Monster Gym', robots: workflowRobots }

export default async function BookingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = CLASSES.find(item => item.id === id)
  if (!session) notFound()

  return (
    <div data-nav-theme="dark" className="min-h-screen bg-[#0b1120] text-[#f4f5f7] flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="flex-1 flex items-center justify-center">Loading...</div>}>
        <PublicBooking session={session} />
      </Suspense>
    </div>
  )
}
