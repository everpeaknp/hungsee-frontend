'use client'

import { accountNavigation } from '@/data/navigation'
import PublicNavbar from './PublicNavbar'
import { useSignedIn } from './useSignedIn'

export default function Navbar({ lightAtTop = false }: { lightAtTop?: boolean }) {
  const signedIn = useSignedIn()

  return (
    <PublicNavbar
      cta={signedIn ? accountNavigation.member : accountNavigation.join}
      lightAtTop={lightAtTop}
    />
  )
}
