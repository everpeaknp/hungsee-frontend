"use client"
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { adminNavigation, currentPage, routes } from '@/data/navigation'
import { useState, useEffect } from 'react'

const adminIcons = {
  [routes.adminOverview]: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>,
  [routes.adminClasses]: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>,
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isLightMode, setIsLightMode] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)

  useEffect(() => {
    if (!mobileMenuOpen) return
    const desktop = window.matchMedia('(min-width: 48rem)')
    if (desktop.matches) return
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setMobileMenuOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      document.body.style.overflow = overflow
    }
  }, [mobileMenuOpen])

  function logOut() {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('isAdmin')
    router.replace(routes.login)
  }

  return (
    <div className={`min-h-screen bg-[#0b1120] text-[#f4f5f7] flex flex-col md:flex-row ${isLightMode ? 'theme-light' : ''}`}>
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between px-4 py-2.5 bg-[#0f172a] border-b border-white/5 sticky top-0 z-30">
        <Link href={routes.home} onNavigate={() => setMobileMenuOpen(false)}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 400, color: 'var(--text-main, #ffffff)' }}>MONSTER GYM</span>
        </Link>
        <div className="flex gap-3">
          <button aria-label="Toggle theme" onClick={() => setIsLightMode(!isLightMode)} className="size-11 flex items-center justify-center rounded bg-white/5 border border-white/10 text-gray-400">
            {isLightMode ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            )}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Open admin menu" aria-expanded={mobileMenuOpen} className="flex items-center justify-center size-11 rounded bg-[#93c5fd]/10 text-[#93c5fd]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
        </div>
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/80 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
      )}

      {/* Sidebar */}
      <aside 
        className={`${mobileMenuOpen ? 'max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50 max-md:flex' : 'hidden'} md:block ${isCollapsed ? 'md:w-20' : 'md:w-64'} w-64 transition-all duration-300 motion-reduce:transition-none bg-[#0f172a] border-r border-white/5 flex-shrink-0 md:sticky md:top-0 md:h-screen flex-col justify-between`}
        style={{ backgroundColor: 'var(--bg-surface, #0f172a)' }}
      >
        <div className="flex-1 overflow-y-auto no-scrollbar">
          <div className={`flex items-center justify-between p-6 pb-6 border-b border-white/5 md:border-transparent`}>
            {!isCollapsed && (
              <div className="flex flex-col">
                <Link href={routes.home} onNavigate={() => setMobileMenuOpen(false)} className="block mb-0.5">
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 400, letterSpacing: '0.05em', color: 'var(--text-main, #ffffff)' }}>MONSTER GYM</span>
                </Link>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#facc15', fontWeight: 700 }}>Admin</span>
              </div>
            )}
            {isCollapsed && (
              <Link href={routes.home} onNavigate={() => setMobileMenuOpen(false)} className="mx-auto block text-[#facc15] font-bold text-xl">M</Link>
            )}
            
            {/* Collapse Toggle */}
            <button 
              onClick={() => setIsCollapsed(!isCollapsed)} 
              className="hidden md:flex p-1.5 rounded hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <svg className={`w-5 h-5 transition-transform ${isCollapsed ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"></path></svg>
            </button>
            <button aria-label="Close admin menu" className="md:hidden grid size-11 place-items-center text-gray-400" onClick={() => setMobileMenuOpen(false)}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
          
          <nav aria-label="Admin navigation" className="p-3 space-y-1 mt-2">
            {adminNavigation.map(({ name, href }) => {
              const current = currentPage(pathname, href)
              return (
                <Link 
                  key={href}
                  href={href}
                  aria-current={current}
                  onNavigate={() => setMobileMenuOpen(false)}
                  title={isCollapsed ? name : undefined}
                  className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2.5 rounded-lg transition-all ${current ? 'bg-[#93c5fd]/10 text-[#93c5fd]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                  style={{ 
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.85rem', 
                    fontWeight: current ? 700 : 500,
                    letterSpacing: '0.02em',
                  }}
                >
                  <span className={`${current ? 'text-[#93c5fd]' : 'opacity-70'}`}>
                    {adminIcons[href]}
                  </span>
                  {!isCollapsed && <span>{name}</span>}
                </Link>
              )
            })}
          </nav>
        </div>
        
        <div className="p-4 border-t border-white/5 flex flex-col gap-2">
          <button 
            onClick={() => setIsLightMode(!isLightMode)}
            className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors group`}
            title={isCollapsed ? "Toggle Theme" : undefined}
          >
            <div className={`flex items-center ${isCollapsed ? '' : 'gap-3'}`}>
              {isLightMode ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
              )}
              {!isCollapsed && (
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', fontWeight: 500 }}>
                  {isLightMode ? 'Dark Mode' : 'Light Mode'}
                </span>
              )}
            </div>
          </button>
          
          <button 
            onClick={logOut}
            className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} px-3 py-2.5 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors group`}
            title={isCollapsed ? "Log Out" : undefined}
          >
            <svg className="w-5 h-5 opacity-70 group-hover:opacity-100" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
            {!isCollapsed && <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', fontWeight: 500 }}>Log Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 w-full p-4 sm:p-6 md:p-10 overflow-x-hidden min-h-[calc(100svh-64px)] md:min-h-screen">
        {children}
      </main>
    </div>
  )
}
