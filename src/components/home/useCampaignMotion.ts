import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersLiteVideo } from '@/components/shared/responsive-video'
import { playVideo, releaseVideo } from '@/components/shared/useVisibleVideo'
import type { CampaignRenderer } from './campaign-renderer'

export const campaignPortrait = '(max-aspect-ratio: 4/5), (width < 42rem) and (orientation: portrait)'

const phaseProperties = [
  '--load', '--release', '--progress',
  '--boxing-visibility', '--sled-visibility', '--release-visibility',
]

function fitClosingWords(layers: HTMLElement[]) {
  const [frame] = layers
  const words = [...frame.querySelectorAll<HTMLElement>('[data-campaign-word]')]
  const [unleash, article, monster] = words
  const width = frame.clientWidth - 4
  const height = frame.clientHeight
  if (width <= 0 || height <= 0 || !unleash.offsetWidth || !monster.offsetWidth || !article.offsetHeight) return

  const bigScales = [width / unleash.offsetWidth, width / monster.offsetWidth]
  const firstHeight = unleash.offsetHeight
  const rowHeight = firstHeight + monster.offsetHeight + firstHeight * .64
  const scaleY = Math.min(...bigScales, height / rowHeight)
  const articleScale = firstHeight * .48 * scaleY / article.offsetHeight
  let y = (height - rowHeight * scaleY) / 2

  // Map the opening word positions onto their closing rows. The two painted
  // layers share these measurements, including when Anton replaces its fallback.
  const positions = words.map((word, index) => {
    const xScale = index === 1 ? articleScale : bigScales[index === 0 ? 0 : 1]
    const yScale = index === 1 ? articleScale : scaleY
    const position = {
      x: 2 + width - word.offsetWidth * xScale - word.offsetLeft,
      y: y - word.offsetTop,
      xScale,
      yScale,
    }
    y += word.offsetHeight * yScale + firstHeight * .08 * scaleY
    return position
  })

  for (const layer of layers) {
    layer.querySelectorAll<HTMLElement>('[data-campaign-word]').forEach((word, index) => {
      const { x, y, xScale, yScale } = positions[index]
      word.style.setProperty('--close-x', `${x}px`)
      word.style.setProperty('--close-y', `${y}px`)
      word.style.setProperty('--close-scale-x', String(xScale))
      word.style.setProperty('--close-scale-y', String(yScale))
    })
  }
}

export function useCampaignMotion(section: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = section.current
    const stage = root?.querySelector<HTMLElement>('[data-campaign-stage]')
    const canvas = stage?.querySelector<HTMLCanvasElement>('[data-campaign-canvas]')
    const video = stage?.querySelector<HTMLVideoElement>('[data-campaign-video]')
    const photos = [...(stage?.querySelectorAll<HTMLImageElement>('[data-campaign-photo]') ?? [])]
    const layers = [...(stage?.querySelectorAll<HTMLElement>('[data-campaign-type-frame]') ?? [])]
    const [, sled, releasePhoto] = photos
    if (!root || !stage || !canvas || !video || !sled || !releasePhoto || !layers.length) return

    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia(root)
    const state = { load: 0, release: 0 }
    let timeline: gsap.core.Timeline | undefined
    let videoSource: string | undefined
    let playing = false
    let renderer: CampaignRenderer | null = null
    let renderRequested = false
    let setupVersion = 0
    let visible = false
    let near = false
    let frame = 0
    let refreshFrame = 0
    let triggerGeometry = ''

    const ready = (image: HTMLImageElement) => image.complete && image.naturalWidth > 0

    function setPlayback(active: boolean) {
      if (active === playing) return
      playing = active
      if (active && videoSource) playVideo(video!, videoSource)
      else video!.pause()
    }

    function draw(time: number) {
      frame = 0
      const canPlay = visible && !document.hidden && Boolean(timeline)
      // Keep the current image in place if the next crop is still loading.
      const load = ready(sled) ? state.load : 0
      const release = ready(releasePhoto) && (!timeline || ready(sled)) ? state.release : 0
      const progress = timeline?.progress() ?? release
      const style = stage!.style
      style.setProperty('--load', String(load))
      style.setProperty('--release', String(release))
      style.setProperty('--progress', String(progress))
      style.setProperty('--boxing-visibility', load < .998 && release < 1 ? 'visible' : 'hidden')
      style.setProperty('--sled-visibility', load > .006 && release < .997 ? 'visible' : 'hidden')
      style.setProperty('--release-visibility', release > .003 ? 'visible' : 'hidden')
      setPlayback(canPlay && Boolean(videoSource) && load < .85)

      if (canPlay && load > .006 && release < .997) renderer?.draw(load, release, time)
      else renderer?.pause()
    }

    function schedule() {
      if (!frame && visible && !document.hidden) frame = window.requestAnimationFrame(draw)
    }

    function pause() {
      window.cancelAnimationFrame(frame)
      frame = 0
      setPlayback(false)
      renderer?.pause()
    }

    async function prepareRenderer() {
      if (renderRequested || !near || !timeline || prefersLiteVideo() || !ready(sled)) return
      renderRequested = true
      const version = ++setupVersion
      try {
        const [{ createCampaignRenderer }] = await Promise.all([
          import('./campaign-renderer'),
          sled.decode().catch(() => undefined),
        ])
        if (version !== setupVersion) return
        if (!near) {
          renderRequested = false
          return
        }
        renderer = createCampaignRenderer(canvas!, sled, schedule)
        schedule()
      } catch {
        // Keep the HTML photograph available through GPU failures.
      }
    }

    function photoLoaded() {
      void prepareRenderer()
      schedule()
    }

    function visibilityChanged() {
      if (document.hidden) pause()
      else schedule()
    }

    const approach = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting
      if (!near) return
      for (const image of photos) image.loading = 'eager'
      void prepareRenderer()
    }, { rootMargin: '1200px 0px' })

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) schedule()
      else pause()
    })

    function measure() {
      fitClosingWords(layers)
      renderer?.resize()
      schedule()

      // Layout above the sticky stage can settle after ScrollTrigger's resize pass.
      if (refreshFrame || !timeline) return
      refreshFrame = window.requestAnimationFrame(() => {
        refreshFrame = 0
        const geometry = `${Math.round(root!.getBoundingClientRect().top + window.scrollY)}:${root!.offsetHeight}:${stage!.offsetHeight}`
        if (geometry === triggerGeometry) return
        triggerGeometry = geometry
        timeline?.scrollTrigger?.refresh()
      })
    }

    const resize = new ResizeObserver(measure)
    resize.observe(root)
    const main = root.closest('main')
    if (main) resize.observe(main)
    resize.observe(layers[0])
    if (layers[0].firstElementChild) resize.observe(layers[0].firstElementChild)
    approach.observe(stage)
    intersection.observe(stage)

    for (const image of photos) image.addEventListener('load', photoLoaded)
    document.addEventListener('visibilitychange', visibilityChanged)

    media.add({
      motion: '(prefers-reduced-motion: no-preference) and (min-height: 390px)',
      portrait: campaignPortrait,
      always: 'all',
    }, ({ conditions }) => {
      const { motion, portrait } = conditions!
      root.toggleAttribute('data-campaign-motion', motion)

      if (motion) {
        state.load = state.release = 0
        videoSource = prefersLiteVideo() ? undefined : portrait
          ? '/videos/campaign/heavy-bag.mp4'
          : '/videos/campaign/boxing-sparring.mp4'

        // The sticky stage supplies pin spacing so its release meets the location section.
        timeline = gsap.timeline({
          onUpdate: schedule,
          defaults: { ease: 'power1.inOut' },
          scrollTrigger: {
            id: 'home-campaign',
            trigger: root,
            start: 'top top',
            end: () => `+=${root.offsetHeight - stage.offsetHeight}`,
            scrub: true,
          },
        })
          .to(state, { load: 1, duration: .485 }, .025)
          .to(state, { release: 1, duration: .315 }, .515)
          .to({}, { duration: .17 }, .83)

        void prepareRenderer()
      } else {
        state.load = 0
        state.release = 1
      }
      measure()

      return () => {
        pause()
        window.cancelAnimationFrame(refreshFrame)
        refreshFrame = 0
        triggerGeometry = ''
        timeline = undefined
        videoSource = undefined
        releaseVideo(video)
        setupVersion++
        renderRequested = false
        renderer?.dispose()
        renderer = null
        root.removeAttribute('data-campaign-motion')
        for (const property of phaseProperties) stage.style.removeProperty(property)
      }
    })

    return () => {
      media.revert()
      approach.disconnect()
      intersection.disconnect()
      resize.disconnect()
      document.removeEventListener('visibilitychange', visibilityChanged)
      for (const image of photos) image.removeEventListener('load', photoLoaded)
    }
  }, [section])
}
