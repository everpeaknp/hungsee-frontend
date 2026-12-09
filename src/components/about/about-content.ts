import { trainingClip } from '@/data/gym-media'

// The poster is frame zero of the edit from community-arm-wrestling-landscape-02.mp4.
export const aboutHeroFilm = trainingClip('about-arm-wrestling-v2')
export const aboutHeroLiteVideo = trainingClip('about-arm-wrestling').video

export const aboutHeroPhoto = {
  path: aboutHeroFilm.poster,
  alt: 'Two people arm wrestle as a crowd gathers around the table at Monster Gym.',
  width: 1920,
  height: 1080,
}

type AboutTeamProfile = {
  id: string
  name: string
  role: string
  bio: string
  image: string | null
  position?: string
}

export const aboutTeamProfiles: AboutTeamProfile[] = [
  {
    id: 'founder',
    name: 'Aarav Thapa',
    role: 'Founder',
    bio: 'Gym direction and community partnerships.',
    image: null,
  },
  {
    id: 'operations',
    name: 'Maya Rana',
    role: 'Gym Manager',
    bio: 'Member experience and day-to-day operations.',
    image: null,
  },
  {
    id: 'coaching',
    name: 'Kiran Rai',
    role: 'Head Coach',
    bio: 'Coaching standards and training programs.',
    image: null,
  },
]
