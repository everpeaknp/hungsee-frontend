'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { RefObject } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'
import { currentPage, routes, type NavigationLink } from '@/data/navigation'
import styles from './MobileNavbar.module.css'

function MobileBar({
  menuId, buttonRef, expanded = false, onToggle, onNavigate,
}: {
  menuId: string
  buttonRef: RefObject<HTMLButtonElement | null>
  expanded?: boolean
  onToggle: () => void
  onNavigate?: () => void
}) {
  return (
    <div className={styles.bar}>
      <Link href={routes.home} className={styles.logo} aria-label="Monster Gym home" onNavigate={onNavigate}>
        <span>Monster</span>
        <span>Gym</span>
      </Link>
      <button
        ref={buttonRef}
        type="button"
        className={styles.toggle}
        aria-controls={menuId}
        aria-expanded={expanded}
        aria-label={expanded ? 'Close menu' : 'Open menu'}
        aria-haspopup={expanded ? undefined : 'dialog'}
        onClick={onToggle}
      >
        <span className={styles.icon} aria-hidden="true">
          <span data-menu-line />
          <span data-menu-line />
        </span>
      </button>
    </div>
  )
}

export default function MobileNavbar({ links, cta }: {
  links: readonly NavigationLink[]
  cta: NavigationLink
}) {
  const pathname = usePathname()
  const menuId = useId()
  const [expanded, setExpanded] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const closer = useRef<HTMLButtonElement>(null)
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const unlockScroll = useRef<(() => void) | null>(null)
  const closing = useRef(false)

  const finishClose = useCallback((dialog = dialogRef.current) => {
    timeline.current?.kill()
    timeline.current = null
    unlockScroll.current?.()
    unlockScroll.current = null
    closing.current = false
    if (!dialog?.open) return
    dialog.close()
    setExpanded(false)
    opener.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    const desktop = window.matchMedia('(min-width: 64rem)')
    const compact = window.matchMedia('(width < 48rem)')
    const highlight = pathname === routes.home ? document.querySelector('[data-hide-mobile-utilities]') : null

    function updateBackToTop() {
      const scrolled = window.scrollY > 40
      const bounds = scrolled && compact.matches ? highlight?.getBoundingClientRect() : undefined
      // Restore the button once the campaign clears the lower viewport, even if its top is still visible.
      const height = window.innerHeight
      const overlaps = bounds && bounds.top < height && bounds.bottom > height * .65
      setShowBackToTop(scrolled && !overlaps)
    }

    function updateViewport() {
      if (desktop.matches) {
        window.removeEventListener('scroll', updateBackToTop)
        window.removeEventListener('resize', updateBackToTop)
        finishClose()
      } else {
        window.addEventListener('scroll', updateBackToTop, { passive: true })
        if (highlight) window.addEventListener('resize', updateBackToTop)
        updateBackToTop()
      }
    }

    updateViewport()
    desktop.addEventListener('change', updateViewport)
    // Also release the modal on pathname changes or if the page unmounts.
    return () => {
      desktop.removeEventListener('change', updateViewport)
      window.removeEventListener('scroll', updateBackToTop)
      window.removeEventListener('resize', updateBackToTop)
      finishClose(dialog)
    }
  }, [finishClose, pathname])

  function backToTop() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    opener.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  function openMenu() {
    const dialog = dialogRef.current
    if (!dialog) return

    closing.current = false
    if (!dialog.open) {
      const { body, documentElement } = document
      const bodyOverflow = body.style.overflow
      const rootOverflow = documentElement.style.overflow
      dialog.showModal()
      setExpanded(true)
      body.style.overflow = 'hidden'
      documentElement.style.overflow = 'hidden'
      unlockScroll.current = () => {
        body.style.overflow = bodyOverflow
        documentElement.style.overflow = rootOverflow
      }

      const [longLine, shortLine] = dialog.querySelectorAll('[data-menu-line]')
      timeline.current = gsap.timeline({ paused: true, onReverseComplete: () => finishClose(dialog) })
        .fromTo(dialog.querySelector('[data-menu-backdrop]'), { opacity: 0 }, { opacity: 1, duration: .32, ease: 'power2.inOut' }, 0)
        .fromTo(longLine, { y: -4, rotation: 0 }, { y: 0, rotation: 45, duration: .28, ease: 'power2.inOut' }, 0)
        .fromTo(shortLine, { y: 4, rotation: 0, width: 12 }, { y: 0, rotation: -45, width: 20, duration: .28, ease: 'power2.inOut' }, 0)
        .fromTo(dialog.querySelector('[data-menu-content]'), { opacity: 0 }, { opacity: 1, duration: .25, ease: 'power2.out' }, .08)
        .fromTo(dialog.querySelectorAll('[data-menu-reveal]'), { yPercent: 110 }, {
          yPercent: 0, duration: .29, stagger: { amount: .115 }, ease: 'power3.out',
        }, .045)
    }

    closer.current?.focus({ preventScroll: true })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) timeline.current?.progress(1).pause()
    else timeline.current?.play()
  }

  function closeMenu() {
    closing.current = true
    closer.current?.focus({ preventScroll: true })
    const animation = timeline.current
    if (animation?.progress() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animation.reverse()
    } else {
      finishClose()
    }
  }

  return (
    <div className="lg:hidden">
      <header className={styles.header} data-public-navbar>
        <MobileBar
          menuId={menuId}
          buttonRef={opener}
          expanded={expanded}
          onToggle={openMenu}
        />
      </header>

      <dialog
        ref={dialogRef}
        id={menuId}
        className={styles.dialog}
        aria-label="Main navigation"
        onCancel={event => {
          event.preventDefault()
          closeMenu()
        }}
        onKeyDown={event => {
          if (event.key !== 'Tab') return
          const focusable = event.currentTarget.querySelectorAll<HTMLElement>('a[href], button')
          const first = focusable[0]
          const last = focusable[focusable.length - 1]
          const atBoundary = document.activeElement === (event.shiftKey ? first : last)
          if (!atBoundary) return
          event.preventDefault()
          const next = event.shiftKey ? last : first
          next.focus()
        }}
      >
        <div className={styles.backdrop} data-menu-backdrop />
        <MobileBar
          menuId={menuId}
          buttonRef={closer}
          expanded
          onToggle={() => closing.current ? openMenu() : closeMenu()}
          onNavigate={closeMenu}
        />

        <nav className={styles.content} aria-label="Main navigation" data-menu-content>
          <ul className={styles.links}>
            {links.map(({ name, href }, index) => (
              <li key={href}>
                <Link href={href} aria-current={currentPage(pathname, href)} onNavigate={closeMenu}>
                  <span className={styles.mask} aria-hidden="true">
                    <span className={styles.number} data-menu-reveal>{String(index + 1).padStart(2, '0')}</span>
                  </span>
                  <span className={styles.mask}>
                    <span data-menu-reveal>{name}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={cta.href} className={styles.cta} aria-current={currentPage(pathname, cta.href)} onNavigate={closeMenu}>
            <span>{cta.name}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </dialog>

      {showBackToTop && !expanded && (
        <button type="button" className={styles.backToTop} aria-label="Back to top" onClick={backToTop}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5m-6 6 6-6 6 6" />
          </svg>
        </button>
      )}
    </div>
  )
}
