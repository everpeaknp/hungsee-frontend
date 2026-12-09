'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import styles from './HomeKineticType.module.css'

const phrases = ['Leave your limits behind.', 'Step into the arena.'] as const

export default function HomeKineticType() {
  const section = useRef<HTMLElement>(null)
  const [copies, setCopies] = useState([3, 3])

  useLayoutEffect(() => {
    const root = section.current
    if (!root) return

    const media = gsap.matchMedia(root)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const compactLayout = window.matchMedia('(width < 48rem)')
      let compact = compactLayout.matches
      const wrap = gsap.utils.wrap(0, 1)
      const rows = [...root.querySelectorAll<HTMLElement>('[data-kinetic-row]')].map((row, index) => {
        const entrance = row.firstElementChild as HTMLElement
        const track = entrance.firstElementChild as HTMLElement
        const phrase = track.firstElementChild as HTMLElement
        return {
          row, entrance, track, phrase,
          move: gsap.quickSetter(track, 'x', 'px'),
          direction: index === 0 ? 1 : -1,
          phase: index === 0 ? 0 : .74,
          width: 0,
        }
      })

      root.setAttribute('data-kinetic-motion', '')
      const introduction = gsap.timeline({ paused: true })
      rows.forEach(({ entrance, direction }, index) => {
        introduction.fromTo(entrance, { xPercent: -100 * direction }, {
          xPercent: 0,
          duration: compact ? .54 : .75,
          ease: 'power3.out',
        }, index * .06)
      })

      function measure() {
        compact = compactLayout.matches
        const next = rows.map(row => {
          row.width = row.phrase.getBoundingClientRect().width
          if (!row.width) return 3
          row.move((row.phase - 1) * row.width)
          return Math.ceil(row.row.clientWidth / row.width) + 2
        })

        setCopies(previous => next.every((count, index) => count === previous[index]) ? previous : next)
      }

      const sizing = new ResizeObserver(measure)
      rows.forEach(({ row, phrase }) => {
        sizing.observe(row)
        sizing.observe(phrase, { box: 'border-box' })
      })
      measure()

      let lastY = window.scrollY
      let boost = 0
      let visible = false
      let running = false

      function tick(_: number, deltaMs: number) {
        if (deltaMs <= 0) return

        const elapsed = deltaMs / 1000
        const step = Math.min(elapsed, .064)
        const y = window.scrollY
        // Scroll position reflects both native touch scrolling and the existing Lenis instance.
        const velocity = Math.abs(y - lastY) / elapsed
        lastY = y

        const target = Math.min(compact ? 155 : 275, velocity * .12)
        const response = target > boost ? 15 : 6
        boost += (target - boost) * (1 - Math.exp(-response * step))

        const speed = (compact ? 49 : 84) + boost
        rows.forEach(row => {
          if (!row.width) return
          const distance = speed * step * row.direction
          row.phase = wrap(row.phase + distance / row.width)
          row.move((row.phase - 1) * row.width)
        })
      }

      function updatePlayback() {
        const shouldRun = visible && !document.hidden
        if (running === shouldRun) return

        running = shouldRun
        if (running) {
          lastY = window.scrollY
          boost = 0
          introduction.resume()
          gsap.ticker.add(tick)
        } else {
          introduction.pause()
          gsap.ticker.remove(tick)
        }
      }

      const visibility = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        updatePlayback()
      })
      visibility.observe(root)
      document.addEventListener('visibilitychange', updatePlayback)

      return () => {
        visibility.disconnect()
        sizing.disconnect()
        gsap.ticker.remove(tick)
        document.removeEventListener('visibilitychange', updatePlayback)
        rows.forEach(({ track }) => track.style.removeProperty('transform'))
        root.removeAttribute('data-kinetic-motion')
      }
    })

    return () => media.revert()
  }, [])

  return (
    <section ref={section} className={styles.section} data-nav-theme="dark" aria-labelledby="home-kinetic-type">
      <h2 id="home-kinetic-type" className="sr-only">{phrases.join(' ')}</h2>
      {phrases.map((phrase, index) => (
        <div key={phrase} className={styles.row} data-kinetic-row aria-hidden="true">
          <div>
            <div className={styles.track} data-kinetic-track>
              {Array.from({ length: copies[index] }, (_, copy) => (
                <span key={copy} className={styles.phrase}>{phrase}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}
