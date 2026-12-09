import type { GalleryCategory } from './gallery-content'

type TileArea = readonly [column: number, row: number, columns: number, rows: number]

export type GalleryMosaicPhoto = {
  id: string
  alt: string
  category: Exclude<GalleryCategory, 'All'>
  desktop: TileArea
  mobile: TileArea
  position?: string
  mobilePosition?: string
}

function photo(
  id: string,
  alt: string,
  category: GalleryMosaicPhoto['category'],
  desktop: TileArea,
  mobile: TileArea,
  position?: string,
  mobilePosition?: string,
): GalleryMosaicPhoto {
  return { id, alt, category, desktop, mobile, position, mobilePosition }
}

// Each group fills its tracks at both sizes. Areas are column, row, column span, row span.
export const mosaicBands = [
  [
    photo('barbell-deadlift-training-landscape-01', 'An athlete sets up for a deadlift beside the Monster Gym mural.', 'Training', [1, 1, 8, 6], [1, 1, 6, 4], '50% 55%'),
    photo('monster-wall-physique-posing-portrait-01', 'An athlete flexes under the Monster Gym sign.', 'Gym', [9, 1, 4, 6], [1, 5, 2, 4], '50% 32%'),
    photo('athlete-physique-posing-portrait-02', 'An athlete in a red bandana poses on the gym floor.', 'Gym', [1, 7, 3, 6], [3, 5, 2, 2], '50% 38%', '50% 32%'),
    photo('athlete-flexing-dumbbell-rack-landscape-01', 'An athlete flexes in front of the dumbbell rack and mirror.', 'Gym', [4, 7, 5, 3], [5, 5, 2, 2], '50% 32%'),
    photo('athlete-seated-mat-rest-portrait-01', 'An athlete in a red shirt rests on the turf after training.', 'Lifestyle', [9, 7, 4, 6], [3, 7, 2, 2], '50% 54%', '50% 53%'),
    photo('athlete-portrait-dumbbell-rack-landscape-01', 'An athlete stands between the dumbbell rack and the training floor.', 'Gym', [4, 10, 5, 3], [5, 7, 2, 2], '49% 32%'),
  ],
  [
    photo('trainer-leading-cardio-class-portrait-01', 'A trainer in blue leads a high-knee exercise.', 'Training', [1, 1, 3, 6], [1, 1, 2, 4], '48% 49%'),
    photo('group-cardio-training-landscape-03', 'A fitness class kicks in unison across the indoor turf.', 'Training', [4, 1, 6, 5], [3, 1, 4, 3], '57% 52%'),
    photo('trainer-back-view-portrait-01', 'A trainer watches the class from the front of the studio.', 'Training', [10, 1, 3, 5], [3, 4, 2, 3]),
    photo('group-cardio-training-landscape-02', 'Class participants lift their knees with hands behind their heads.', 'Training', [4, 6, 6, 5], [5, 4, 2, 3], '55% 51%', '54% 53%'),
    photo('trainer-walking-group-class-landscape-01', 'A trainer in a Monster Gym shirt walks among class participants.', 'Training', [1, 7, 3, 4], [1, 5, 2, 2], '55% 31%'),
    photo('trainer-guiding-group-class-landscape-01', 'A trainer guides a group workout from beside a plyometric box.', 'Training', [10, 6, 3, 5], [1, 7, 6, 3], '51% 46%', '50% 44%'),
  ],
  [
    photo('personal-training-cable-coaching-landscape-01', 'A coach supervises an athlete at a cable machine.', 'Training', [1, 1, 5, 4], [1, 1, 4, 3], '49% 40%'),
    photo('stairmaster-cardio-training-portrait-02', 'An athlete smiles during a stair-climber session.', 'Gym', [6, 1, 3, 7], [5, 1, 2, 4], '53% 36%'),
    photo('personal-training-hinge-coaching-landscape-01', 'A coach cues an athlete through a hip hinge.', 'Training', [9, 1, 4, 4], [1, 4, 2, 2], '56% 55%'),
    photo('personal-training-turf-coaching-landscape-01', 'Two athletes rotate and reach upward during a mobility drill on the turf.', 'Training', [1, 5, 5, 6], [3, 4, 2, 2], '63% 50%'),
    photo('personal-training-cable-coaching-landscape-02', 'A coach in yellow helps position an athlete for a cable exercise.', 'Training', [9, 5, 4, 6], [5, 5, 2, 3], '53% 51%'),
    photo('community-arm-wrestling-landscape-02', 'Two members arm wrestle as friends watch.', 'People', [6, 8, 3, 3], [1, 6, 4, 2], '54% 53%'),
  ],
  [
    photo('heavy-bag-boxing-portrait-01', 'A boxer extends a glove toward a heavy bag.', 'Training', [1, 1, 3, 6], [1, 1, 2, 4], '52% 38%'),
    photo('sled-push-training-landscape-01', 'An athlete drives a sled stacked with colorful plates.', 'Training', [4, 1, 9, 6], [3, 1, 4, 4], '54% 51%'),
    photo('dip-bar-calisthenics-portrait-01', 'An athlete holds himself up between parallel dip bars.', 'Training', [1, 7, 3, 5], [1, 5, 2, 5], '55% 41%'),
    photo('stairmaster-cardio-training-portrait-01', 'An athlete climbs a stair machine beside a yellow pillar.', 'Gym', [4, 7, 2, 5], [3, 5, 2, 3], '48% 47%'),
    photo('pullup-bar-calisthenics-portrait-01', 'An athlete supports himself on a high bar by the gym windows.', 'Training', [6, 7, 2, 5], [5, 5, 2, 3], '54% 43%'),
    photo('group-human-flag-hold-landscape-02', 'Training partners pose around an athlete holding a human flag.', 'People', [8, 7, 5, 5], [3, 8, 4, 2], '52% 46%'),
  ],
  [
    photo('group-mat-side-plank-landscape-01', 'A line of class participants reach upward in side planks.', 'Lifestyle', [1, 1, 7, 5], [1, 1, 6, 4], '51% 55%'),
    photo('group-mat-side-plank-portrait-01', 'A participant leads with an outstretched arm during a side plank.', 'Lifestyle', [8, 1, 5, 8], [1, 5, 2, 4], '53% 51%'),
    photo('group-mat-seated-stretch-landscape-01', 'A group reaches forward in a seated stretch.', 'Lifestyle', [1, 6, 4, 5], [3, 5, 4, 3], '38% 49%'),
    photo('group-mat-stretching-portrait-01', 'A class participant lifts her chest in a backbend on the mat.', 'Lifestyle', [5, 6, 3, 5], [3, 8, 2, 3], '48% 59%'),
    photo('group-mat-stretching-landscape-01', 'Participants stretch forward on mats across the turf.', 'Lifestyle', [8, 9, 3, 2], [5, 8, 2, 3], '45% 66%'),
    photo('group-mat-stretching-portrait-02', 'A row of hands reach forward across exercise mats.', 'Lifestyle', [11, 9, 2, 2], [1, 9, 2, 2], '50% 69%'),
  ],
  [
    photo('community-arm-wrestling-celebration-landscape-01', 'Members celebrate around the arm-wrestling table beneath the gym sign.', 'People', [1, 1, 5, 4], [1, 1, 3, 2], '54% 37%'),
    photo('athlete-physique-posing-portrait-03', 'An athlete in a red bandana poses with his back to the camera.', 'Gym', [6, 1, 3, 6], [4, 1, 3, 4], '51% 40%'),
    photo('personal-training-turf-coaching-landscape-02', 'A coach guides a rotational stretch on a mat.', 'Training', [9, 1, 4, 4], [1, 3, 3, 2], '59% 52%', '50% 57%'),
    photo('group-human-flag-hold-landscape-01', 'Training partners hold an acrobatic pose together in the gym.', 'People', [1, 5, 5, 5], [1, 5, 4, 3], '51% 48%'),
    photo('athlete-physique-posing-portrait-01', 'An athlete flexes in the center of the training floor.', 'Gym', [9, 5, 4, 5], [5, 5, 2, 5], '51% 45%'),
    photo('group-physique-posing-landscape-02', 'Three athletes pose together between gym machines.', 'People', [6, 7, 3, 3], [1, 8, 4, 2], '51% 32%'),
  ],
  [
    photo('trainer-standing-portrait-01', 'A trainer stands beside a low wall on the turf.', 'Training', [1, 1, 3, 6], [1, 1, 2, 3], '52% 56%'),
    photo('group-cardio-training-landscape-01', 'A fitness class steps across the turf with knees raised.', 'Training', [4, 1, 9, 6], [3, 1, 4, 3], '55% 50%'),
    photo('group-cardio-squat-hold-landscape-01', 'A fitness class holds a squat with hands behind heads.', 'Training', [1, 7, 3, 4], [1, 4, 3, 2], '53% 49%'),
    photo('group-mat-cooldown-landscape-01', 'Three participants sit on the turf during a class cooldown.', 'Lifestyle', [4, 7, 4, 4], [4, 4, 3, 2], '44% 49%'),
    photo('trainer-instructing-group-class-landscape-01', 'A trainer demonstrates a movement inside a group class.', 'Training', [8, 7, 3, 4], [1, 6, 4, 3], '52% 42%'),
    photo('trainer-stretching-portrait-01', 'A trainer reaches overhead in a standing stretch.', 'Lifestyle', [11, 7, 2, 4], [5, 6, 2, 3], '50% 42%'),
  ],
  [
    photo('community-arm-wrestling-landscape-01', 'Members gather around an arm-wrestling match in the gym.', 'People', [1, 1, 7, 5], [1, 1, 4, 3], '51% 51%'),
    photo('monster-wall-physique-posing-portrait-02', 'An athlete poses with his back to the camera beneath the gym sign.', 'Gym', [8, 1, 5, 7], [5, 1, 2, 4], '51% 38%'),
    photo('heavy-bag-boxing-portrait-02', 'A boxer works a heavy bag on the indoor turf.', 'Training', [1, 6, 3, 6], [1, 4, 2, 4], '53% 41%'),
    photo('personal-training-rack-coaching-portrait-01', 'A coach and athlete stand beside a training rack.', 'Training', [4, 6, 4, 6], [3, 4, 2, 4], '51% 50%'),
    photo('stairmaster-cardio-training-portrait-03', 'An athlete holds the stair-climber rails and smiles.', 'Gym', [8, 8, 2, 4], [5, 5, 2, 3], '58% 36%'),
    photo('sled-push-training-landscape-02', 'An athlete leans into a loaded sled on the training floor.', 'Training', [10, 8, 3, 4], [1, 8, 6, 3], '53% 55%'),
    photo('group-physique-posing-landscape-01', 'Three athletes pose together under the gym lights.', 'People', [1, 12, 12, 7], [1, 11, 6, 4], '51% 37%'),
  ],
] as const

export const exhibitionPhotos = mosaicBands.flat()

export const categoryLabels: Record<GalleryCategory, string> = {
  All: 'All',
  Gym: 'Arena',
  People: 'Community',
  Training: 'Training',
  Lifestyle: 'Lifestyle',
}

export function galleryImage(photo: GalleryMosaicPhoto) {
  return `/images/gallery/${photo.id}.webp`
}

export function tileArea([column, row, columns, rows]: TileArea) {
  return `${row} / ${column} / span ${rows} / span ${columns}`
}

function mosaicSlot(area: TileArea, aspect: number, columns: number, gap: number, rowRatio: number, width: string) {
  const [, , span, rows] = area
  const track = `calc((${width} - ${(columns - 1) * gap}px) / ${columns})`
  // Object-fit cover can consume more source pixels than the tile's visible width.
  return `max(calc(${span} * ${track} + ${(span - 1) * gap}px), calc(${Number((rows * rowRatio * aspect).toFixed(4))} * ${track} + ${(rows - 1) * gap * aspect}px))`
}

export function tileSizes(photo: GalleryMosaicPhoto) {
  const aspect = photo.id.includes('-portrait-') ? 2 / 3 : 3 / 2
  const phone = mosaicSlot(photo.mobile, aspect, 6, 5, .9, '96vw')
  const tablet = mosaicSlot(photo.desktop, aspect, 12, 7, .8, '94vw')
  const desktop = mosaicSlot(photo.desktop, aspect, 12, 10, .8, 'min(89vw, 1440px)')
  return `(width < 640px) ${phone}, (width < 1024px) ${tablet}, ${desktop}`
}
