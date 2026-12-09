'use client'

import { useSyncExternalStore } from 'react'

export const mobileHomeQuery = '(width < 64rem)'

function subscribe(onChange: () => void) {
  const media = window.matchMedia(mobileHomeQuery)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function getSnapshot() {
  return window.matchMedia(mobileHomeQuery).matches
}

export function useMobileHomeLayout() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
