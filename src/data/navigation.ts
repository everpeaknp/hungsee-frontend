export const routes = {
  home: '/',
  arena: '/arena',
  classes: '/classes',
  gallery: '/gallery',
  about: '/about',
  contact: '/contact',
  login: '/login',
  register: '/register',
  memberOverview: '/member/dashboard',
  memberClasses: '/member/classes',
  adminOverview: '/admin/dashboard',
  adminClasses: '/admin/classes',
} as const

export const sections = {
  trainers: 'trainers',
  programs: 'programs',
  memberships: 'memberships',
  contact: 'contact',
  classDiscovery: 'class-discovery',
  timetable: 'class-timetable',
  bookings: 'bookings',
} as const

export const sectionLinks = {
  trainers: `${routes.home}#${sections.trainers}`,
  programs: `${routes.home}#${sections.programs}`,
  memberships: `${routes.home}#${sections.memberships}`,
  timetable: `${routes.classes}#${sections.timetable}`,
  bookings: `${routes.memberOverview}#${sections.bookings}`,
} as const

type PagePath = (typeof routes)[keyof typeof routes]
type SectionPath = (typeof sectionLinks)[keyof typeof sectionLinks]

export type NavigationLink = {
  readonly name: string
  readonly href: PagePath | SectionPath
}

const publicLinks = {
  home: { name: 'Home', href: routes.home },
  about: { name: 'About', href: routes.about },
  classes: { name: 'Classes', href: routes.classes },
  arena: { name: 'Arena', href: routes.arena },
  gallery: { name: 'Gallery', href: routes.gallery },
  contact: { name: 'Contact', href: routes.contact },
} as const satisfies Record<string, NavigationLink>

export const primaryNavigation = [
  publicLinks.home,
  publicLinks.classes,
  publicLinks.arena,
  publicLinks.gallery,
  publicLinks.about,
] as const

export const navbarNavigation = {
  left: [publicLinks.home, publicLinks.classes, publicLinks.arena],
  right: [publicLinks.about, publicLinks.gallery, publicLinks.contact],
} as const

export const footerShortcuts = [
  { name: 'Trainers', href: sectionLinks.trainers },
  publicLinks.contact,
] as const satisfies readonly NavigationLink[]

export const accountNavigation = {
  login: { name: 'Log In', href: routes.login },
  join: { name: 'Join Now', href: routes.register },
  member: { name: 'Member Portal', href: routes.memberOverview },
} as const satisfies Record<string, NavigationLink>

export const memberNavigation = [
  { name: 'Overview', href: routes.memberOverview },
  { name: 'Classes', href: routes.memberClasses },
  { name: 'Bookings', href: sectionLinks.bookings },
] as const satisfies readonly NavigationLink[]

export const adminNavigation = [
  { name: 'Overview', href: routes.adminOverview },
  { name: 'Classes', href: routes.adminClasses },
] as const satisfies readonly NavigationLink[]

export function currentPage(pathname: string, href: NavigationLink['href']) {
  return pathname === href ? 'page' : undefined
}

export function publicBookingPath(id: string) {
  return `/book/${encodeURIComponent(id)}`
}

export function memberBookingPath(id: string) {
  return `/member/book/${encodeURIComponent(id)}`
}
