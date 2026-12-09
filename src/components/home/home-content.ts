import { gymPhoto, qualityTrainingClip, type TrainingFilm } from '@/data/gym-media'
import { routes, sectionLinks } from '@/data/navigation'

export type HomeSlideMedia = {
  desktop: TrainingFilm
  mobile: TrainingFilm
  position: string
  mobilePosition?: string
}

export const SLIDES = [
  {
    media: {
      desktop: qualityTrainingClip('cable-chest-training', [1600, 900]),
      mobile: qualityTrainingClip('sled-push-mobile', [720, 1056]),
      position: '55% 48%',
      mobilePosition: '54% 49%',
    },
    eyebrow: 'Push Your Limits',
    headline: 'TRANSFORM YOUR BODY',
    sub: 'Strength training, conditioning and group workouts in Pokhara',
    cta: 'JOIN NOW',
    href: routes.register,
  },
  {
    media: {
      desktop: qualityTrainingClip('hero-dumbbell-press', [1600, 900]),
      mobile: qualityTrainingClip('dumbbell-curls-mobile', [540, 960]),
      position: '57% 43%',
      mobilePosition: '58% 50%',
    },
    eyebrow: 'Train Hard',
    headline: 'STRENGTH & CONDITIONING',
    sub: 'From dumbbell work to barbell lifts',
    cta: 'EXPLORE TRAINING',
    href: sectionLinks.programs,
  },
  {
    media: {
      desktop: qualityTrainingClip('group-cardio-training', [1440, 810], 'group-cardio-training-v2', .9),
      mobile: qualityTrainingClip('group-cardio-mobile', [720, 960]),
      position: '57% 53%',
      mobilePosition: '44% 59%',
    },
    eyebrow: 'Join The Community',
    headline: 'GROUP CLASSES',
    sub: 'Find your pace on the indoor turf',
    cta: 'VIEW SCHEDULE',
    href: sectionLinks.timetable,
  },
  {
    media: {
      desktop: qualityTrainingClip('personal-training-cable-coaching', [1440, 810]),
      mobile: qualityTrainingClip('personal-training-cable-coaching-mobile', [720, 810]),
      position: '58% 44%',
      mobilePosition: '55% 48%',
    },
    eyebrow: 'Reach Your Peak',
    headline: 'COACHED TRAINING',
    sub: 'Get guidance on setup, technique and control',
    cta: 'MEET THE EXPERTS',
    href: sectionLinks.trainers,
  },
  {
    media: {
      desktop: qualityTrainingClip('personal-training-turf-coaching', [1280, 720]),
      mobile: qualityTrainingClip('hero-turf-mobility-mobile', [640, 800]),
      position: '56% 42%',
      mobilePosition: '51% 50%',
    },
    eyebrow: 'Find Your Balance',
    headline: 'MOBILITY & FLEXIBILITY',
    sub: 'Make time for mat work and controlled movement',
    cta: 'EXPLORE PROGRAMS',
    href: sectionLinks.programs,
  },
]

const mobileFacilitySlot = '(width < 64rem) calc(.88 * (100vw - 2 * clamp(1.25rem, 5vw, 2rem)))'

export const FACILITIES = [
  {
    title: 'Strength Floor',
    desc: 'Barbells and plates beside the Monster Gym mural.',
    image: gymPhoto('monster-wall-physique-posing-portrait-01'),
    alt: 'An athlete poses between weight plates beneath the Monster Gym sign.',
    position: '50% 34%',
    span: 'md:col-span-2 md:row-span-2',
    sizes: `${mobileFacilitySlot}, (width < 1464px) calc(50vw - 40px), 692px`,
  },
  {
    title: 'Indoor Turf',
    desc: 'Open floor space for group workouts and movement drills.',
    image: gymPhoto('group-cardio-training-landscape-01'),
    alt: 'A group fitness class raises their knees across the open indoor turf.',
    position: '55% 51%',
    span: 'md:col-span-2 md:row-span-1',
    sizes: `${mobileFacilitySlot}, (width < 1464px) calc(50vw - 40px), 692px`,
  },
  {
    title: 'Cardio Equipment',
    desc: 'Stair climbers and treadmills for steady-paced conditioning.',
    image: gymPhoto('stairmaster-cardio-training-portrait-03'),
    alt: 'An athlete smiles while holding the rails of a stair climber.',
    position: '55% 33%',
    span: 'md:col-span-1 md:row-span-1',
    sizes: `${mobileFacilitySlot}, (width < 1464px) calc(25vw - 28px), 338px`,
  },
  {
    title: 'Mat Work & Cooldown',
    desc: 'Space on the turf for mat exercises and stretching.',
    image: gymPhoto('group-mat-cooldown-landscape-01'),
    alt: 'Three participants sit on the turf during a class cooldown.',
    position: '37% 51%',
    span: 'md:col-span-1 md:row-span-1',
    sizes: `${mobileFacilitySlot}, (width < 1464px) calc(25vw - 28px), 338px`,
  },
]

export const COACHING = [
  {
    title: 'Strength',
    alt: 'A coach in yellow guides an athlete at a cable station.',
    image: gymPhoto('personal-training-cable-coaching-landscape-01'),
    position: '49% center',
  },
  {
    title: 'Mobility',
    alt: 'A trainer demonstrates a standing overhead stretch.',
    image: gymPhoto('trainer-stretching-portrait-01'),
    position: 'center 34%',
  },
  {
    title: 'Group Fitness',
    alt: 'A trainer in blue leads participants through a high-knee exercise.',
    image: gymPhoto('trainer-leading-cardio-class-portrait-01'),
    position: 'center 42%',
  },
]

export const MEMBERSHIPS = [
  {
    title: 'Basic',
    price: 'NPR 3,000',
    period: '/ mo',
    features: ['Strength floor', 'Cardio equipment', 'Indoor turf'],
  },
  {
    title: 'Pro',
    price: 'NPR 5,000',
    period: '/ mo',
    features: ['Gym floor access', 'Group fitness', 'Personal coaching', 'Mat work'],
  },
  {
    title: 'Elite',
    price: 'NPR 8,000',
    period: '/ mo',
    features: ['Gym floor access', 'Group fitness', 'Personal coaching', 'Strength and conditioning', 'Mobility and cooldowns'],
  },
]
