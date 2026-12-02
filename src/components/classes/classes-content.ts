import { arenaExperiencePhoto, equipmentCategories, trainingZones } from '@/data/arena-content'
import { PROGRAMS } from '@/data/mock-data'

const programEditorial = {
  powerlifting: {
    photo: trainingZones[0].photo,
    featurePhoto: { src: '/images/arena/strength.webp', alt: 'An athlete sets up for a barbell deadlift.' },
    summary: 'Build strength through controlled barbell work.',
    description: 'Work on the squat, bench press and deadlift with an emphasis on repeatable technique.',
  },
  'hiit-blast': {
    photo: trainingZones[1].photo,
    featurePhoto: {
      src: 'https://images.unsplash.com/photo-1758875569118-ca98d110a1fa',
      alt: 'An athlete trains with battle ropes.',
    },
    summary: 'Push your conditioning with fast-paced intervals.',
    description: 'Alternate hard efforts with short recovery periods to build endurance under fatigue.',
  },
  'vinyasa-yoga': {
    photo: trainingZones[2].photo,
    featurePhoto: {
      src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a',
      alt: 'Participants balance on the mats during a group exercise session.',
    },
    summary: 'Link breath and movement in a flowing practice.',
    description: 'Move through connected poses to work on balance, mobility and flexibility.',
  },
  'muay-thai': {
    photo: { src: PROGRAMS[3].image, alt: 'A pair of boxing gloves in a dim training space.' },
    summary: 'Practice striking, footwork and timing.',
    description: 'Develop the basics of Muay Thai through stance, strikes and footwork drills.',
  },
} satisfies Record<string, {
  photo: ClassPhoto
  featurePhoto?: ClassPhoto
  summary: string
  description: string
}>

export type ClassPhoto = { src: string; alt: string }

export const trainingPrograms = PROGRAMS.map(program => ({
  ...program,
  ...programEditorial[program.id as keyof typeof programEditorial],
}))

export const openingPhoto = equipmentCategories.find(category => category.id === 'kettlebells')!.photo
export const openingAlternate = {
  src: 'https://images.unsplash.com/photo-1758875568628-12fc3376f433',
  alt: '',
}

export { arenaExperiencePhoto as groupPhoto }
