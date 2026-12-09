import { gymPhoto, trainingClip, type TrainingFilm } from '@/data/gym-media'

export type TrainingProgram = {
  id: string
  category: string
  title: string
  summary: string
  description: string
  photo: { src: string; alt: string; position: string }
  film?: TrainingFilm
  timetableCategory?: string
}

export const trainingPrograms: readonly TrainingProgram[] = [
  {
    id: 'barbell-training',
    category: 'Strength',
    title: 'Barbell Training',
    photo: {
      src: gymPhoto('barbell-deadlift-training-landscape-01'),
      alt: 'An athlete sets up for a deadlift beside the Monster Gym mural.',
      position: '55% 55%',
    },
    film: trainingClip('barbell-deadlift-training'),
    summary: 'Build strength through controlled barbell work.',
    description: 'Use a repeatable setup and controlled reps as you build confidence with the barbell.',
    timetableCategory: 'Strength',
  },
  {
    id: 'group-conditioning',
    category: 'Cardio',
    title: 'Group Conditioning',
    photo: {
      src: gymPhoto('group-cardio-squat-hold-landscape-01'),
      alt: 'A group holds a squat with hands behind their heads.',
      position: '56% 49%',
    },
    film: trainingClip('group-jumping-jacks-training'),
    summary: 'Build stamina through full-body movement.',
    description: 'Work through movements such as jumping jacks and bodyweight squats, with room to adjust your effort.',
    timetableCategory: 'Cardio',
  },
  {
    id: 'mat-mobility',
    category: 'Flexibility',
    title: 'Mat Mobility',
    photo: {
      src: gymPhoto('group-mat-stretching-landscape-01'),
      alt: 'Participants reach forward on exercise mats spread across the turf.',
      position: '47% 58%',
    },
    summary: 'Move through stretches and controlled mat work.',
    description: 'Use your own range of motion as you work through seated stretches, reaches and supported holds.',
  },
  {
    id: 'boxing-drills',
    category: 'Combat',
    title: 'Boxing Drills',
    photo: {
      src: gymPhoto('heavy-bag-boxing-portrait-01'),
      alt: 'An athlete wearing boxing gloves punches a heavy bag.',
      position: '49% 35%',
    },
    film: trainingClip('boxing-padwork-training'),
    summary: 'Work on stance, footwork and punch timing.',
    description: 'Use the bag or pads to practice accurate punches, reset your stance and find a steady rhythm.',
  },
]

export const groupFilm = trainingClip('group-step-training')
