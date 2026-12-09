import Image from 'next/image'
import { gymPhoto } from '@/data/gym-media'
import Link from 'next/link'
import { routes } from '@/data/navigation'
import { Suspense } from 'react'
import LoginForm from './LoginForm'

export default function LoginScreen() {
  return (
    <div className="min-h-screen max-lg:min-h-svh flex flex-col lg:flex-row bg-[#0b1120]">
      {/* Left Image Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-black">
        <Image
          src={gymPhoto('monster-wall-physique-posing-portrait-02')}
          alt="An athlete poses beneath the Monster Gym sign."
          fill
          sizes="50vw"
          className="absolute inset-0 w-full h-full object-cover object-[50%_32%] opacity-80 saturate-[.78]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        <div className="relative z-10 flex flex-col justify-end p-16 pb-24">
          <Link href={routes.home} className="mb-auto">
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 400, letterSpacing: '0.05em', color: '#ffffff' }}>MONSTER GYM</span>
          </Link>
          <h2 style={{ fontSize: '4rem', color: '#ffffff', textTransform: 'uppercase', lineHeight: 1 }}>
            Train Harder.<br/>Go Further.
          </h2>
        </div>
      </div>

      {/* Right Login Panel */}
      <div className="flex-1 flex flex-col justify-center px-8 py-20 lg:p-24 relative overflow-y-auto max-lg:px-5 max-lg:pt-24 max-lg:pb-8 max-lg:overflow-visible">
        <div className="lg:hidden absolute top-8 left-5">
          <Link href={routes.home}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 400, letterSpacing: '0.05em', color: '#ffffff' }}>MONSTER GYM</span>
          </Link>
        </div>
        
        <Suspense fallback={<div className="text-white">Loading...</div>}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  )
}
