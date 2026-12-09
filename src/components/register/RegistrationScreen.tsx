import Image from 'next/image'
import { gymPhoto } from '@/data/gym-media'
import Link from 'next/link'
import { accountNavigation, routes } from '@/data/navigation'

export default function RegistrationScreen() {
  return (
    <div className="min-h-screen max-lg:min-h-svh flex flex-col lg:flex-row bg-[#0b1120]">
      {/* Left Image Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-black">
        <Image
          src={gymPhoto('athlete-seated-mat-rest-portrait-01')}
          alt="An athlete rests on the turf beside the gym windows."
          fill
          sizes="50vw"
          className="absolute inset-0 w-full h-full object-cover object-[50%_48%] opacity-80 saturate-[.78]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        <div className="relative z-10 flex flex-col justify-end p-16 pb-24">
          <Link href={routes.home} className="mb-auto">
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 400, letterSpacing: '0.05em', color: '#ffffff' }}>MONSTER GYM</span>
          </Link>
          <h2 style={{ fontSize: '4rem', color: '#ffffff', textTransform: 'uppercase', lineHeight: 1 }}>
            Join The<br/>Arena.
          </h2>
        </div>
      </div>

      {/* Right Register Panel */}
      <div className="flex-1 flex flex-col justify-center px-8 py-20 lg:p-24 relative overflow-y-auto max-lg:px-5 max-lg:pt-24 max-lg:pb-8 max-lg:overflow-visible">
        <div className="lg:hidden absolute top-8 left-5">
          <Link href={routes.home}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 400, letterSpacing: '0.05em', color: '#ffffff' }}>MONSTER GYM</span>
          </Link>
        </div>
        
        <div className="w-full max-w-[440px] mx-auto">
          <div className="mb-10 max-sm:mb-6">
            <h1 style={{ fontSize: '2.5rem', color: '#ffffff', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Create Account</h1>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: '#cbd5e1' }}>Start your journey with us.</p>
          </div>

          <form action={routes.memberOverview} className="space-y-5">
            <div className="space-y-2">
              <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#94a3b8' }}>Full Name</label>
              <input 
                type="text" 
                required
                className="w-full bg-[#0f172a] border border-white/20 p-4 text-white focus:outline-none focus:border-white transition-colors"
                style={{ fontFamily: 'var(--font-sans)' }}
              />
            </div>
            
            <div className="space-y-2">
              <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#94a3b8' }}>Email Address</label>
              <input 
                type="email" 
                required
                className="w-full bg-[#0f172a] border border-white/20 p-4 text-white focus:outline-none focus:border-white transition-colors"
                style={{ fontFamily: 'var(--font-sans)' }}
              />
            </div>
            
            <div className="space-y-2">
              <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#94a3b8' }}>Password</label>
              <input 
                type="password" 
                required
                className="w-full bg-[#0f172a] border border-white/20 p-4 text-white focus:outline-none focus:border-white transition-colors"
                style={{ fontFamily: 'var(--font-sans)' }}
              />
            </div>

            <button 
              type="submit"
              className="w-full mt-6 transition-colors hover:bg-gray-200"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#0f172a', background: '#ffffff', padding: '1.2rem', border: 'none', cursor: 'pointer' }}
            >
              Create Account
            </button>
          </form>

          <div className="mt-10 text-center max-sm:mt-6">
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: '#64748b' }}>
              Already have an account?{' '}
              <Link href={accountNavigation.login.href} style={{ color: '#ffffff', fontWeight: 600 }}>{accountNavigation.login.name}</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
