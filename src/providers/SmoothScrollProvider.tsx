'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type LenisInstance from 'lenis'

const nativeScrollKeys = new Set([
  ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End', 'Tab', 'Enter',
])

export default function SmoothScrollProvider() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarsePointer = window.matchMedia('(pointer: coarse)')
    let instance: LenisInstance | undefined
    let loading = false
    let disposed = false
    let ticking = false
    let time = 0

    function allowsSmoothScroll() {
      return !reducedMotion.matches && !coarsePointer.matches
    }

    function tick(_: number, delta: number) {
      time += delta
      instance?.raf(time)
      if (instance?.isScrolling !== 'smooth') stopTicker()
    }

    function stopTicker() {
      if (!ticking) return
      gsap.ticker.remove(tick)
      ticking = false
    }

    function startTicker() {
      if (ticking || instance?.isScrolling !== 'smooth') return
      ticking = true
      gsap.ticker.add(tick, false, true)
    }

    function handOffToBrowser() {
      if (instance?.isScrolling !== 'smooth') return
      instance.stop()
      instance.start()
      stopTicker()
    }

    function handleClick(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a[href]')) handOffToBrowser()
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (nativeScrollKeys.has(event.key)) handOffToBrowser()
    }

    function destroy() {
      stopTicker()
      if (!instance) return
      instance.destroy()
      instance = undefined
      window.removeEventListener('pointerdown', handOffToBrowser, true)
      window.removeEventListener('click', handleClick, true)
      window.removeEventListener('keydown', handleKeyDown, true)
      window.removeEventListener('popstate', handOffToBrowser)
    }

    function updateMotion() {
      if (!allowsSmoothScroll()) {
        destroy()
        return
      }
      if (instance || loading) return

      loading = true
      void import('lenis').then(({ default: Lenis }) => {
        if (disposed || !allowsSmoothScroll()) return
        gsap.registerPlugin(ScrollTrigger)
        instance = new Lenis({
          autoRaf: false,
          // Observe document content even though the root element has a fixed height.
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
        instance.on('virtual-scroll', ({ event }: { event: Event }) => {
          // Start after Lenis handles the wheel event. Idle pages need no Lenis tick.
          if (!ticking && event instanceof WheelEvent) queueMicrotask(startTicker)
        })
        instance.on('scroll', (lenis: LenisInstance) => {
          // Native gestures already reach ScrollTrigger through the browser scroll event.
          if (lenis.isScrolling === 'smooth') ScrollTrigger.update()
        })
        window.addEventListener('pointerdown', handOffToBrowser, { capture: true, passive: true })
        window.addEventListener('click', handleClick, true)
        window.addEventListener('keydown', handleKeyDown, true)
        window.addEventListener('popstate', handOffToBrowser)
      }).catch(() => {
        destroy()
      }).finally(() => {
        loading = false
      })
    }

    updateMotion()
    reducedMotion.addEventListener('change', updateMotion)
    coarsePointer.addEventListener('change', updateMotion)
    return () => {
      disposed = true
      reducedMotion.removeEventListener('change', updateMotion)
      coarsePointer.removeEventListener('change', updateMotion)
      destroy()
    }
  }, [])

  return null
}
