'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

const nativeScrollKeys = new Set([
  ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End', 'Tab', 'Enter',
])

function cancelInertia(lenis: Lenis | null) {
  if (lenis?.isScrolling !== 'smooth') return
  lenis.stop()
  lenis.start()
}

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const instance = useRef<Lenis | null>(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarsePointer = window.matchMedia('(pointer: coarse)')

    function handOffToBrowser() {
      cancelInertia(instance.current)
    }

    function handleClick(event: MouseEvent) {
      // Cancel wheel motion before the browser or Next.js handles the link.
      if (event.target instanceof Element && event.target.closest('a[href]')) handOffToBrowser()
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (nativeScrollKeys.has(event.key)) handOffToBrowser()
    }

    function updateMotion() {
      if (reducedMotion.matches || coarsePointer.matches) {
        instance.current?.destroy()
        instance.current = null
        return
      }

      instance.current ??= new Lenis({
        autoRaf: true,
        // The document element has a fixed height. Observe the body for content changes.
        content: document.body,
        lerp: .12,
        syncTouch: false,
        allowNestedScroll: true,
        prevent: node => node.matches('dialog[open]'),
        virtualScroll: ({ deltaX, deltaY, event }) => {
          const horizontalWheel = event instanceof WheelEvent && (event.shiftKey || Math.abs(deltaX) > Math.abs(deltaY))
          if (!horizontalWheel && document.body.style.overflow !== 'hidden') return true

          handOffToBrowser()
          return false
        },
      })
    }

    updateMotion()
    reducedMotion.addEventListener('change', updateMotion)
    coarsePointer.addEventListener('change', updateMotion)
    window.addEventListener('pointerdown', handOffToBrowser, { capture: true, passive: true })
    window.addEventListener('click', handleClick, true)
    window.addEventListener('keydown', handleKeyDown, true)
    window.addEventListener('popstate', handOffToBrowser)

    return () => {
      reducedMotion.removeEventListener('change', updateMotion)
      coarsePointer.removeEventListener('change', updateMotion)
      window.removeEventListener('pointerdown', handOffToBrowser, true)
      window.removeEventListener('click', handleClick, true)
      window.removeEventListener('keydown', handleKeyDown, true)
      window.removeEventListener('popstate', handOffToBrowser)
      instance.current?.destroy()
      instance.current = null
    }
  }, [])

  useLayoutEffect(() => {
    cancelInertia(instance.current)
    instance.current?.resize()
  }, [pathname])

  return children
}
