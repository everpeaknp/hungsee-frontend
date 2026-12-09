"use client"
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { CLASSES } from '@/data/mock-data'
import { accountNavigation, memberBookingPath, routes } from '@/data/navigation'

export default function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get('redirect')
  
  const [email, setEmail] = useState('user@monstergym.com')
  const [password, setPassword] = useState('password123')
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Demo Logic based on email input
    if (email.toLowerCase().includes('admin')) {
      localStorage.setItem('isAdmin', 'true')
      localStorage.setItem('isLoggedIn', 'true')
      router.replace(routes.adminOverview)
    } else {
      localStorage.setItem('isAdmin', 'false')
      localStorage.setItem('isLoggedIn', 'true')
      const booking = CLASSES.find(session => memberBookingPath(session.id) === redirect)
      if (booking) router.replace(memberBookingPath(booking.id))
      else router.replace(redirect === routes.memberClasses ? routes.memberClasses : routes.memberOverview)
    }
  }

  return (
    <div className="w-full max-w-[440px] mx-auto">
      <div className="mb-12">
        <h1 style={{ fontSize: '2.5rem', color: '#ffffff', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Welcome Back</h1>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '1rem', color: '#cbd5e1' }}>Access your member portal.</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        <div className="space-y-2">
          <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#94a3b8' }}>Email Address</label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-[#0f172a] border border-white/20 p-4 text-white placeholder-gray-500 focus:outline-none focus:border-[#93c5fd] transition-colors"
            style={{ fontFamily: 'var(--font-sans)' }}
          />
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Tip: Use admin@monstergym.com for admin portal</p>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between items-baseline">
            <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#94a3b8' }}>Password</label>
          </div>
          <div className="relative">
            <input 
              type={showPassword ? "text" : "password"} 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-[#0f172a] border border-white/20 p-4 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-[#93c5fd] transition-colors"
              style={{ fontFamily: 'var(--font-sans)' }}
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors focus:outline-none"
            >
              {showPassword ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
              )}
            </button>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full flex justify-center items-center gap-2 group hover:gap-4 transition-all"
          style={{ fontFamily: 'var(--font-sans)', fontSize: '1.2rem', fontWeight: 600, color: '#0f172a', textTransform: 'uppercase', background: '#ffffff', padding: '1rem', border: 'none', cursor: 'pointer' }}
        >
          {accountNavigation.login.name}
          <svg className="w-5 h-5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </button>
      </form>

      <p className="mt-8 text-center" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.9rem', color: '#64748b' }}>
        Not a member yet? <Link href={accountNavigation.join.href} className="text-white hover:text-[#93c5fd] font-bold transition-colors">{accountNavigation.join.name}</Link>
      </p>
    </div>
  )
}
