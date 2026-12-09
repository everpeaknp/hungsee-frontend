'use client'

import { useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { currentPage, navbarNavigation, routes, type NavigationLink } from '@/data/navigation'
import MobileNavbar from './MobileNavbar'
import styles from './PublicNavbar.module.css'

const scrollThreshold = 40
const mobileLinks = [...navbarNavigation.left, ...navbarNavigation.right]

function getSurfaceColor(section: HTMLElement) {
  const surfaceColor = getComputedStyle(section).getPropertyValue('--nav-surface-color').trim()
  if (surfaceColor) return surfaceColor

  for (let element: HTMLElement | null = section; element; element = element.parentElement) {
    const color = getComputedStyle(element).backgroundColor
    if (color !== 'rgba(0, 0, 0, 0)') return color
  }
  return 'transparent'
}

function trackDesktopTheme(root: HTMLDivElement, navbar: HTMLElement) {
  let frame: number | undefined
  let activeSection: HTMLElement | null = null
  let x = 0
  let expandedHeight = 0
  let scrolledHeight = 0
  const surface = new MutationObserver(schedule)

  function updateTheme() {
    frame = undefined
    if (document.querySelector('dialog:modal')) return
    const scrolled = window.scrollY > scrollThreshold
    root.toggleAttribute('data-navbar-scrolled', scrolled)

    // Hit-test the rendered layout so sticky sections, transforms and clipping
    // follow the same stacking order as the content behind the navbar.
    const y = (scrolled ? scrolledHeight : expandedHeight) + 2
    let section: HTMLElement | null = null
    for (const element of document.elementsFromPoint(x, y)) {
      if (root.contains(element)) continue
      section = element.closest<HTMLElement>('[data-nav-theme]')
      if (section) break
    }

    const theme = section?.dataset.navTheme || 'dark'

    if (root.dataset.navbarTheme !== theme) root.dataset.navbarTheme = theme

    if (section !== activeSection) {
      activeSection = section
      surface.disconnect()
      // The Gallery panorama animates its authored background during scrub.
      if (section) surface.observe(section, { attributeFilter: ['style'] })
    }

    const gradient = section?.hasAttribute('data-nav-gradient') ? getComputedStyle(section).backgroundImage : 'none'
    const color = section ? getSurfaceColor(section) : ''
    if (root.style.getPropertyValue('--nav-section-color') !== color) {
      root.style.setProperty('--nav-section-color', color)
    }
    if (gradient !== 'none' && root.style.getPropertyValue('--nav-section-gradient') !== gradient) {
      root.style.setProperty('--nav-section-gradient', gradient)
    }
    root.toggleAttribute('data-navbar-gradient', gradient !== 'none')
  }

  function schedule() {
    if (frame === undefined) frame = requestAnimationFrame(updateTheme)
  }

  function measure() {
    x = document.documentElement.clientWidth / 2
    if (navbar.firstElementChild) {
      const contentHeight = navbar.firstElementChild.getBoundingClientRect().height
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
      // Use the resting lower edge so the padding transition cannot briefly
      // select a different section during a jump or a fast scroll.
      expandedHeight = contentHeight + 3 * rem
      scrolledHeight = contentHeight + rem
    } else {
      expandedHeight = scrolledHeight = navbar.offsetHeight
    }
  }

  function onResize() {
    measure()
    schedule()
  }

  measure()
  updateTheme()
  // Native scroll events include Lenis writes and native horizontal rails.
  document.addEventListener('scroll', schedule, { passive: true, capture: true })
  document.addEventListener('close', schedule, true)
  window.addEventListener('resize', onResize)
  window.addEventListener('pageshow', onResize)
  window.addEventListener('hashchange', schedule)
  ScrollTrigger.addEventListener('refresh', onResize)

  const geometry = new ResizeObserver(onResize)
  geometry.observe(document.body)
  geometry.observe(navbar)

  const markers = new MutationObserver(schedule)
  markers.observe(document.body, {
    subtree: true,
    attributeFilter: ['data-nav-theme', 'data-nav-theme-mobile'],
  })

  return () => {
    if (frame !== undefined) cancelAnimationFrame(frame)
    geometry.disconnect()
    markers.disconnect()
    surface.disconnect()
    document.removeEventListener('scroll', schedule, true)
    document.removeEventListener('close', schedule, true)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('pageshow', onResize)
    window.removeEventListener('hashchange', schedule)
    ScrollTrigger.removeEventListener('refresh', onResize)
  }
}

export default function PublicNavbar({ cta, lightAtTop = false }: {
  cta: NavigationLink
  lightAtTop?: boolean
}) {
  const pathname = usePathname()
  const rootRef = useRef<HTMLDivElement>(null)
  const desktopRef = useRef<HTMLElement>(null)
  const memberCta = cta.href === routes.memberOverview

  useLayoutEffect(() => {
    const root = rootRef.current
    const navbar = desktopRef.current
    if (!root || !navbar) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add('(min-width: 64rem)', () => trackDesktopTheme(root, navbar))
    return () => media.revert()
  }, [pathname])

  function renderLinks(items: readonly NavigationLink[]) {
    return (
      <ul className={styles.links}>
        {items.map(({ href, name }) => (
          <li key={href}>
            <Link href={href} aria-current={currentPage(pathname, href)}>{name}</Link>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div ref={rootRef} className={styles.root} data-navbar-light-mobile={lightAtTop ? '' : undefined}>
      <nav ref={desktopRef} className={styles.desktop} data-public-navbar aria-label="Main navigation">
        <div className={styles.inner}>
          <div className={styles.left}>{renderLinks(navbarNavigation.left)}</div>
          <Link href={routes.home} className={styles.logo} aria-label="Monster Gym home">
            <span>Monster</span>
            <span>Gym</span>
          </Link>
          <div className={styles.actions}>
            {renderLinks(navbarNavigation.right)}
            <Link
              className={memberCta ? styles.cta : `${styles.cta} shadow-md shadow-yellow-500/20`}
              data-member-cta={memberCta ? '' : undefined}
              href={cta.href}
              aria-current={currentPage(pathname, cta.href)}
            >
              {cta.name}
            </Link>
          </div>
        </div>
      </nav>
      <MobileNavbar links={mobileLinks} cta={cta} />
    </div>
  )
}
