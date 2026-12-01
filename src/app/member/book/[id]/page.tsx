import { Suspense } from 'react'
import MemberBooking from '@/components/member/MemberBooking'

export default function MemberBookingPage() {
  return (
    <Suspense fallback={<div className="flex-1 flex items-center justify-center">Loading...</div>}>
      <MemberBooking />
    </Suspense>
  )
}
