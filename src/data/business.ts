export const business = {
  name: 'Monster Gym',
  city: 'Pokhara',
  country: 'Nepal',
  countryCode: 'NP',
  instagramUrl: 'https://www.instagram.com/monstergymandfitnesshub/',
  streetAddress: process.env.NEXT_PUBLIC_GYM_STREET_ADDRESS?.trim(),
  postalCode: process.env.NEXT_PUBLIC_GYM_POSTAL_CODE?.trim(),
  hours: process.env.NEXT_PUBLIC_GYM_HOURS?.trim(),
  mapUrl: getMapUrl(process.env.NEXT_PUBLIC_GYM_MAP_URL),
}

function getMapUrl(value: string | undefined) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href
  } catch {
    // A missing or invalid destination leaves the directions link unpublished.
  }
}
