'use client'

import { useSyncExternalStore } from 'react'

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback)
  return () => window.removeEventListener('storage', callback)
}

function getSnapshot() {
  return localStorage.getItem('isLoggedIn') === 'true'
}

function getServerSnapshot() {
  return false
}

export function useSignedIn() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
