import { gymPhoto, qualityTrainingClip } from './gym-media'

export const arenaHeaderPhoto = {
  src: gymPhoto('sled-push-training-landscape-01'),
  alt: 'An athlete pushes a loaded sled across the Monster Gym training floor.',
}

export const facilities = [
  {
    id: 'aesthetic-environment',
    title: 'Indoor Turf',
    description: 'The open turf gives group workouts and movement drills room to spread out.',
    photo: {
      src: gymPhoto('group-cardio-training-landscape-03'),
      alt: 'A group fitness class kicks in unison across the indoor turf.',
      position: '57% 54%',
    },
  },
  {
    id: 'standard-equipments',
    title: 'Strength Stations',
    description: 'Cable stations, benches and barbell racks for resistance work.',
    photo: {
      src: gymPhoto('personal-training-cable-coaching-landscape-02'),
      alt: 'A coach cues an athlete at a cable machine.',
      position: '53% 32%',
    },
  },
  {
    id: 'recovery-zones',
    title: 'Mat Work & Cooldown',
    description: 'Use the mats for floor exercises, seated stretches and cooldowns.',
    photo: {
      src: gymPhoto('group-mat-seated-stretch-landscape-01'),
      alt: 'A group reaches forward in a seated stretch on the mats.',
      position: '44% 48%',
    },
  },
] as const

export const arenaFilm = {
  desktop: qualityTrainingClip('bar-calisthenics', [1600, 900]),
  mobile: qualityTrainingClip('bar-calisthenics-portrait-lite-v2', [720, 1280], 'bar-calisthenics-portrait-v2'),
}

export const arenaExperiencePhoto = {
  src: gymPhoto('group-cardio-training-landscape-02'),
  alt: 'Participants in a group workout raise their knees with hands behind their heads.',
}

export const arenaRecoveryPhoto = {
  src: gymPhoto('group-mat-stretching-portrait-02'),
  alt: 'A row of hands reaches forward across exercise mats.',
}

export const equipmentCategories = [
  {
    id: 'free-weights',
    title: 'Free weights',
    description: 'Dumbbells and benches for strength training.',
    photo: {
      src: gymPhoto('athlete-flexing-dumbbell-rack-landscape-01'),
      width: 2200,
      height: 1467,
      alt: 'An athlete flexes in front of the dumbbell rack and mirror.',
    },
  },
  {
    id: 'cardio-equipment',
    title: 'Cardio equipment',
    description: 'Stair climbers and treadmills for warm-ups and conditioning.',
    photo: {
      src: gymPhoto('stairmaster-cardio-training-portrait-01'),
      width: 1467,
      height: 2200,
      alt: 'An athlete uses a stair climber beside a yellow gym pillar.',
    },
  },
  {
    id: 'squat-racks',
    title: 'Barbell racks',
    description: 'Racks for working with a barbell and plates.',
    photo: {
      src: gymPhoto('personal-training-rack-coaching-portrait-01'),
      width: 1467,
      height: 2200,
      alt: 'A coach works with an athlete beside a barbell rack.',
    },
  },
] as const
