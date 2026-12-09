import type { Metadata } from 'next'
import { gymPhoto } from './gym-media'
import { business } from './business'
import { routes } from './navigation'

const marketing = {
  [routes.home]: {
    title: 'Monster Gym Pokhara | Strength Training & Group Fitness',
    description: 'Explore Monster Gym in Pokhara, from the strength floor and group fitness classes to training programs and gym memberships.',
  },
  [routes.arena]: {
    title: 'Arena | Gym Facilities at Monster Gym Pokhara',
    description: 'See the Monster Gym strength floor, indoor turf, cardio equipment and mat work in Pokhara.',
  },
  [routes.classes]: {
    title: 'Group Fitness Classes | Monster Gym Pokhara',
    description: 'Explore group training at Monster Gym Pokhara and browse the sample class timetable for strength, conditioning, and mobility.',
  },
  [routes.gallery]: {
    title: 'Gym & Training Photo Gallery | Monster Gym Pokhara',
    description: 'Explore a photo gallery of the training floor, group sessions, and community at Monster Gym Pokhara.',
  },
  [routes.about]: {
    title: 'About Monster Gym Pokhara | Our Coaches & Community',
    description: 'Get to know Monster Gym in Pokhara through the people who coach, train and show up for each other.',
  },
  [routes.contact]: {
    title: 'Contact Monster Gym Pokhara | Hours & Directions',
    description: 'Find Monster Gym and Fitness Hub in Archalbot, Pokhara. See opening hours, call the gym, or get directions.',
  },
} as const

const socialImage = {
  path: gymPhoto('sled-push-training-landscape-01'),
  alt: 'An athlete pushes a loaded sled on the Monster Gym training floor.',
  width: 2200,
  height: 1467,
}

export const marketingPaths = Object.keys(marketing)
export const siteOrigin = getSiteOrigin(process.env.SITE_ORIGIN)

function getSiteOrigin(value: string | undefined) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && url.href === `${url.origin}/`) return url
  } catch {
    // Avoid publishing malformed or guessed canonical URLs.
  }
}

export function marketingMetadata(path: keyof typeof marketing, photo = socialImage): Metadata {
  const { title, description } = marketing[path]
  const url = siteOrigin ? new URL(path, siteOrigin) : undefined
  const image = siteOrigin ? new URL(photo.path, siteOrigin) : undefined

  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title,
      description,
      url,
      siteName: business.name,
      type: 'website',
      images: image ? [{ url: image, width: photo.width, height: photo.height, alt: photo.alt }] : undefined,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: image ? [{ url: image, alt: photo.alt }] : undefined,
    },
  }
}

export const workflowRobots: Metadata['robots'] = { index: false, follow: true }

export function gymStructuredData() {
  if (!siteOrigin || !business.streetAddress) return undefined

  return {
    '@context': 'https://schema.org',
    '@type': 'ExerciseGym',
    '@id': new URL('/#gym', siteOrigin).href,
    url: siteOrigin.href,
    name: business.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.streetAddress,
      addressLocality: business.city,
      postalCode: business.postalCode,
      addressCountry: business.countryCode,
    },
    hasMap: business.mapUrl,
  }
}
