export const arenaHeaderPhoto = 'https://images.unsplash.com/photo-1623874106686-5be2b325c8f1?w=2000&h=1200&fit=crop'

export const facilities = [
  {
    id: 'aesthetic-environment',
    title: 'Training Floor',
    description: 'An open, carefully designed gym floor with room to move and focus on your training.',
    layout: 'panorama',
    photo: {
      src: 'https://images.unsplash.com/photo-1540496905036-5937c10647cc?w=2000&h=920&fit=crop',
      alt: 'A bright gym with an open training floor, stationary bikes and weight racks.',
    },
  },
  {
    id: 'standard-equipments',
    title: 'Strength & Cardio Equipment',
    description: 'Weight benches and cardio machines for strength work, warm-ups and conditioning.',
    layout: 'image-left',
    photo: {
      src: '/images/arena/equipment.webp',
      alt: 'Weight benches and cardio machines in a gym with tall windows.',
    },
  },
  {
    id: 'recovery-zones',
    title: 'Recovery Zones',
    description: 'Use the sauna, take an ice bath or stretch in the dedicated recovery area after training.',
    layout: 'image-right',
    photo: {
      src: 'https://images.unsplash.com/photo-1759302354553-cf87ceb9135c?w=1200&h=850&fit=crop',
      alt: 'Tiered wooden benches surround a stone heater in a sauna.',
    },
  },
] as const

export const arenaIntroPhoto = {
  src: 'https://images.unsplash.com/photo-1778828494354-9b717d36dc99?w=1800&h=820&fit=crop',
  alt: 'Exercise machines line a gym aisle under a continuous strip of light.',
}

export const trainingZones = [
  {
    id: 'strength',
    title: 'Strength',
    description: 'Build your strength and practice controlled lifts through powerlifting.',
    photo: {
      src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1000&h=1100&fit=crop',
      alt: 'An athlete reaches for a loaded barbell before a lift.',
    },
  },
  {
    id: 'conditioning',
    title: 'Conditioning',
    description: 'Build endurance with fast-paced intervals in HIIT Blast.',
    photo: {
      src: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=1000&h=1100&fit=crop',
      alt: 'An athlete holds a green kettlebell overhead while bracing one hand on the floor.',
    },
  },
  {
    id: 'mobility',
    title: 'Mobility',
    description: 'Work on balance and flexibility through Vinyasa Yoga.',
    photo: {
      src: 'https://images.unsplash.com/photo-1758599879133-e1f34aeccf63?w=1000&h=1100&fit=crop',
      alt: 'An athlete stretches on a yoga mat in an indoor studio.',
    },
  },
] as const

export const arenaExperiencePhoto = {
  src: 'https://images.unsplash.com/photo-1517130038641-a774d04afb3c?w=1800&h=950&fit=crop',
  alt: 'Participants raise resistance bands together in an indoor fitness class.',
}

export const equipmentCategories = [
  {
    id: 'free-weights',
    title: 'Free weights',
    description: 'Dumbbells and benches for strength training.',
    photo: {
      src: '/images/arena/floor.webp',
      alt: 'A row of dumbbells facing an open gym floor.',
    },
  },
  {
    id: 'cardio-equipment',
    title: 'Cardio equipment',
    description: 'Treadmills and cardio machines for warm-ups and conditioning.',
    photo: {
      src: 'https://images.unsplash.com/photo-1775993167571-cd1ff4cadada?w=1200&h=900&fit=crop',
      alt: 'Treadmills and exercise machines line a gym floor beside tall windows.',
    },
  },
  {
    id: 'squat-racks',
    title: 'Squat racks',
    description: 'Adjustable racks for squats and barbell work.',
    photo: {
      src: 'https://images.unsplash.com/photo-1623874106686-5be2b325c8f1?w=1200&h=900&fit=crop',
      alt: 'Squat racks and colorful weight plates on an open gym floor.',
    },
  },
  {
    id: 'resistance-bands',
    title: 'Resistance bands',
    description: 'Bands for warm-ups and shoulder and hip stability.',
    photo: arenaExperiencePhoto,
  },
  {
    id: 'kettlebells',
    title: 'Kettlebells',
    description: 'Kettlebells for swings, goblet squats, and loaded carries.',
    photo: {
      src: 'https://images.unsplash.com/photo-1758875570080-331859e7418f?w=1200&h=900&fit=crop',
      alt: 'Two training partners lift kettlebells side by side.',
    },
  },
] as const
