import { qualityTrainingClip, trainingClip, type ResponsiveTrainingMedia } from '@/data/gym-media'

export type ClassHeroSlide = {
  media: ResponsiveTrainingMedia
  id: string
  name: string
  headline: readonly [lead: string, emphasis: string]
  description: string
  mediaLabel: string
  position?: string
  mobilePosition?: string
  phonePosition?: string
}

export const classHeroSlides: readonly ClassHeroSlide[] = [
  {
    id: 'boxing',
    name: 'Boxing',
    headline: ['UNLEASH THE', 'POWER.'],
    description: 'Develop your footwork, timing, and punches through coached pad work.',
    media: {
      desktop: qualityTrainingClip('boxing-padwork-training', [1280, 720]),
      mobile: qualityTrainingClip('boxing-padwork-mobile', [864, 486], 'boxing-padwork-phone-v2', 1.16),
    },
    position: '45% 52%',
    mediaLabel: 'Two athletes practicing boxing pad work in the gym',
  },
  {
    id: 'strength',
    name: 'Strength Training',
    headline: ['BUILT TO BE', 'STRONGER.'],
    description: 'Build full-body strength with coached lifts and practice sound barbell technique.',
    media: {
      desktop: qualityTrainingClip('barbell-deadlift-training', [1080, 960]),
      mobile: {
        ...qualityTrainingClip('classes-deadlift-phone-lite-v2', [720, 456], 'classes-deadlift-phone-v2', .98),
        poster: trainingClip('classes-deadlift-phone-v2').poster,
      },
    },
    position: '50% 28%',
    mobilePosition: '50% 25%',
    phonePosition: 'center',
    mediaLabel: 'An athlete lifting a barbell in the gym',
  },
  {
    id: 'aerobics',
    name: 'Cardio & Aerobics',
    headline: ['FEEL THE', 'ENERGY.'],
    phonePosition: 'center',
    description: 'Build stamina with upbeat, rhythm-driven group workouts.',
    media: {
      desktop: qualityTrainingClip('group-cardio-training', [1440, 810], 'group-cardio-training-v2', .9),
      mobile: {
        ...qualityTrainingClip('classes-cardio-phone-lite-v2', [720, 456], 'classes-cardio-phone-v2', .98),
        poster: trainingClip('classes-cardio-phone-v2').poster,
      },
    },
    mediaLabel: 'Participants moving together in a group fitness class',
  },
  {
    id: 'functional',
    name: 'Coached Mobility',
    headline: ['MADE TO', 'MOVE.'],
    description: 'Build strength and control with movements you use every day.',
    media: {
      desktop: qualityTrainingClip('personal-training-turf-coaching', [1280, 720], 'personal-training-turf-coaching-v2', .9),
      mobile: qualityTrainingClip('personal-training-turf-mobile', [864, 486], 'personal-training-turf-mobile-v2', .98),
    },
    position: '54% 55%',
    mediaLabel: 'A coach guides an athlete through a controlled rotation on gym turf',
  },
  {
    id: 'hiit',
    name: 'Group Conditioning',
    headline: ['PUSH YOUR', 'LIMITS.'],
    description: 'Build your conditioning with full-body drills such as jumping jacks.',
    media: {
      desktop: qualityTrainingClip('group-jumping-jacks-training', [1280, 720]),
      mobile: qualityTrainingClip('group-jumping-jacks-mobile', [864, 486], 'group-jumping-jacks-training', 1.16),
    },
    mediaLabel: 'A group doing jumping jacks in the fitness studio',
  },
]
