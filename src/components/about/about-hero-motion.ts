import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function animateAboutHero(main: HTMLElement, desktop: boolean) {
  const stage = main.querySelector<HTMLElement>('[data-about-hero-stage]')
  const hero = stage?.parentElement
  if (!stage || !hero) return

  const media = stage.querySelector('[data-about-hero-media]')
  const statement = stage.querySelectorAll('[data-about-statement-line]')
  const atTop = window.scrollY <= 8 && !window.location.hash
  const openingLine = stage.querySelector('[data-about-hero-line]')
  const fallback = openingLine?.getAnimations()[0]
  const beforeFallback = fallback && (fallback.effect?.getComputedTiming().progress ?? 0) === 0
  const showOpening = !stage.hasAttribute('data-about-hero-ready') && atTop && beforeFallback
  const revealStage = () => stage.setAttribute('data-about-hero-ready', '')
  let entrance: gsap.core.Timeline | undefined
  let disposed = false

  if (!fallback || beforeFallback || !atTop) revealStage()
  else void fallback.finished.then(() => { if (!disposed) revealStage() }, () => {})

  if (showOpening) {
    entrance = gsap.timeline({ defaults: { ease: 'power3.out' } })
    for (let index = 0; index < 3; index++) {
      entrance.from(stage.querySelectorAll(`[data-about-hero-line="${index}"]`), {
        yPercent: 111,
        duration: desktop ? .76 : .56,
        clearProps: 'transform',
      }, index * (desktop ? .095 : .07))
    }
    entrance.fromTo(stage, {
      '--reveal-left': desktop ? '25%' : '17%',
      '--reveal-top': desktop ? '7%' : '10%',
      '--reveal-bottom': '10%',
    }, {
      '--reveal-left': '0%',
      '--reveal-top': '0%',
      '--reveal-bottom': '0%',
      duration: desktop ? .98 : .76,
      ease: 'power3.inOut',
      clearProps: '--reveal-left,--reveal-top,--reveal-bottom',
    }, .08)
    if (media) {
      entrance.from(media, {
        scale: desktop ? 1.045 : 1.028,
        duration: desktop ? 1.08 : .82,
        clearProps: 'transform',
      }, .08)
    }
  }

  gsap.set(statement, { yPercent: 130 })
  // Every layer reads the same viewport-relative frame coordinates. The plate can drift
  // independently without changing the crop or touching layout.
  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: stage,
      pin: true,
      // Keep the media connected to its existing parent during setup and refresh.
      pinSpacer: hero,
      start: 'top top',
      end: () => `+=${Math.round(stage.offsetHeight * (desktop ? .72 : .48))}`,
      scrub: desktop ? .25 : true,
      onUpdate: trigger => {
        if (trigger.scroll() <= 8) return
        if (entrance?.isActive()) entrance.progress(1)
        if (!stage.hasAttribute('data-about-hero-ready')) revealStage()
      },
    },
  })
    .to(stage, {
      '--frame-top': '0%',
      '--frame-right': '0%',
      '--frame-bottom': '0%',
      '--frame-left': '0%',
      '--photo-x': '0%',
      '--photo-y': '0%',
      '--photo-scale': 1,
      duration: .86,
      ease: 'power1.inOut',
    }, 0)
    .to(stage, { '--eyebrow-opacity': 0, duration: .22 }, .09)
    .to(stage, { '--outline-mix': 1, duration: .34 }, .12)
    .to(stage, {
      '--title-y': desktop ? '-28%' : '-17%',
      '--title-opacity': 0,
      duration: .46,
      ease: 'power1.in',
    }, .28)
    .to(statement, { yPercent: 0, duration: desktop ? .26 : .22, stagger: .045, ease: 'power2.out' }, .64)
    .to(stage, {
      '--story-edge': desktop ? '4%' : '3%',
      '--statement-y': desktop ? '-18%' : '-12%',
      duration: .15,
      ease: 'power2.inOut',
    }, .9)

  if (document.fonts.status === 'loading') {
    void document.fonts.ready.then(() => {
      if (!disposed) ScrollTrigger.refresh()
    })
  }
  return () => {
    disposed = true
  }
}
