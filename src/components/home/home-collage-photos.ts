import { gymPhoto } from '@/data/gym-media'

// Frames use canvas units (left, top, width), an aspect ratio, and a focal point.
// Array order controls the reveal, from the anchor outward.
export const collagePhotos = [
  {
    src: gymPhoto('community-arm-wrestling-celebration-landscape-01'),
    anchor: true,
    desktop: [35, 14, 30, '4 / 3', '53% 36%'],
    portrait: [14, 40, 72, '1 / 1', '53% 36%'],
    landscape: [31, 3, 38, '4 / 3', '53% 36%'],
  },
  {
    src: gymPhoto('pullup-bar-calisthenics-portrait-01'),
    desktop: [17, 12.5, 15.5, '3 / 4', '47% 50%'],
  },
  {
    src: gymPhoto('personal-training-rack-coaching-portrait-01'),
    desktop: [67.5, 15, 15, '3 / 4', '53% 44%'],
    portrait: [7, 115, 35, '3 / 4', '52% 46%'],
    landscape: [5, 20, 22, '16 / 9', '50% 39%'],
  },
  {
    src: gymPhoto('group-mat-side-plank-landscape-01'),
    desktop: [84, 2.5, 16, '4 / 3', '67% 53%'],
    portrait: [49, 1, 48, '4 / 3', '68% 55%'],
    landscape: [73, 0, 27, '4 / 3', '67% 55%'],
  },
  {
    src: gymPhoto('group-cardio-squat-hold-landscape-01'),
    desktop: [40, 0, 20, '16 / 9', '52% 44%'],
  },
  {
    src: gymPhoto('athlete-flexing-dumbbell-rack-landscape-01'),
    desktop: [38.5, 39, 23, '16 / 9', '50% 54%'],
  },
  {
    src: gymPhoto('sled-push-training-landscape-02'),
    desktop: [0, 4, 15, '4 / 3', '43% 49%'],
    portrait: [0, 5, 45, '16 / 9', '49% 46%'],
    landscape: [0, 2, 27, '16 / 9', '47% 47%'],
  },
  {
    src: gymPhoto('trainer-walking-group-class-landscape-01'),
    desktop: [88, 33.8, 12, '2 / 3', '61% 53%'],
    portrait: [46, 120, 54, '4 / 3', '58% 48%'],
    landscape: [75, 23, 25, '16 / 9', '58% 48%'],
  },
  {
    src: gymPhoto('personal-training-hinge-coaching-landscape-01'),
    desktop: [67.5, 1.5, 14, '4 / 3', '51% 43%'],
  },
  {
    src: gymPhoto('athlete-seated-mat-rest-portrait-01'),
    grayscale: true,
    desktop: [17.5, 36.5, 14, '1 / 1', '48% 51%'],
  },
  {
    src: gymPhoto('group-physique-posing-landscape-02'),
    grayscale: true,
    desktop: [67.5, 37.5, 13.5, '4 / 3', '53% 46%'],
  },
  {
    src: gymPhoto('heavy-bag-boxing-portrait-02'),
    grayscale: true,
    desktop: [0, 18, 13, '3 / 4', '51% 47%'],
  },
  {
    src: gymPhoto('stairmaster-cardio-training-portrait-02'),
    grayscale: true,
    desktop: [85, 16.5, 15, '1 / 1', '57% 50%'],
  },
  {
    src: gymPhoto('group-human-flag-hold-landscape-01'),
    grayscale: true,
    desktop: [17, 1, 15, '16 / 9', '56% 52%'],
  },
  {
    src: gymPhoto('trainer-instructing-group-class-landscape-01'),
    desktop: [0, 38, 15, '16 / 9', '46% 53%'],
  },
] as const
