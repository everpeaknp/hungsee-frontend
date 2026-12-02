export const arenaDesktopMotion = '(min-width: 58rem) and (min-height: 39rem) and (prefers-reduced-motion: no-preference)'

export function navbarHeight(element: HTMLElement) {
  return parseFloat(getComputedStyle(element).getPropertyValue('--arena-nav')) || 68
}
