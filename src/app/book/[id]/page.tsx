import { Suspense } from 'react'
import Navbar from '@/components/shared/Navbar'
import PublicBooking from '@/components/booking/PublicBooking'

export default function BookingPage() {
  return (
    <div className="min-h-screen bg-[#0b1120] text-[#f4f5f7] flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="flex-1 flex items-center justify-center">Loading...</div>}>
        <PublicBooking />
      </Suspense>
    </div>
  )
}
