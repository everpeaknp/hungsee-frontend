import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import { CLASSES } from '@/data/mock-data'
import MemberBooking from '@/components/member/MemberBooking'

export default async function MemberBookingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = CLASSES.find(item => item.id === id)
  if (!session) notFound()

  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center">Loading...</div>}>
      <MemberBooking session={session} />
    </Suspense>
  )
}
