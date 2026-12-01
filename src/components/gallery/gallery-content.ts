export const galleryCategories = ['All', 'Gym', 'People', 'Training', 'Lifestyle'] as const

export type GalleryCategory = (typeof galleryCategories)[number]

export type GalleryPhoto = {
  id: string
  category: Exclude<GalleryCategory, 'All'>
  alt: string
  focalY?: number
}

export const galleryPhotos: readonly GalleryPhoto[] = [
  {
    id: '1623874106686-5be2b325c8f1',
    category: 'Gym',
    alt: 'Squat racks and colorful weight plates on an open gym floor.',
  },
  {
    id: '1758875570080-331859e7418f',
    category: 'People',
    alt: 'Two training partners lift kettlebells side by side.',
    focalY: .42,
  },
  {
    id: '1517836357463-d25dfeac3438',
    category: 'Training',
    alt: 'An athlete reaches for a loaded barbell before a lift.',
  },
  {
    id: '1645783916385-1c99860a2a42',
    category: 'Lifestyle',
    alt: 'Two fruit smoothies in tall glasses with berries and gold straws.',
    focalY: .38,
  },
  {
    id: '1571902943202-507ec2618e8f',
    category: 'Gym',
    alt: 'Weight benches and cardio machines beside tall windows in a black-and-white photograph.',
  },
  {
    id: '1601422407692-ec4eeec1d9b3',
    category: 'Training',
    alt: 'An athlete holds a green kettlebell overhead with one hand braced on the floor.',
    focalY: .42,
  },
  {
    id: '1517130038641-a774d04afb3c',
    category: 'People',
    alt: 'Participants exercise together in an indoor fitness class.',
  },
  {
    id: '1758599879133-e1f34aeccf63',
    category: 'Lifestyle',
    alt: 'A woman stretches on a yoga mat in an indoor studio.',
  },
  {
    id: '1775993167571-cd1ff4cadada',
    category: 'Gym',
    alt: 'Treadmills and exercise machines line a gym floor under geometric lights.',
  },
  {
    id: '1758875568628-12fc3376f433',
    category: 'Training',
    alt: 'An athlete lifts a loaded barbell overhead.',
    focalY: .38,
  },
  {
    id: '1603503363848-6952525df449',
    category: 'People',
    alt: 'A trainer holds a kettlebell during a squat.',
    focalY: .34,
  },
  {
    id: '1759302354553-cf87ceb9135c',
    category: 'Lifestyle',
    alt: 'Wooden sauna benches and a stone heater beside a tall window.',
  },
  {
    id: '1775993703558-e7afab02b7bd',
    category: 'Gym',
    alt: 'A long rack of dumbbells beside benches in a mirrored gym.',
  },
  {
    id: '1518611012118-696072aa579a',
    category: 'People',
    alt: 'Class participants lift one leg while balancing on hands and knees on pink mats.',
  },
  {
    id: '1758875569118-ca98d110a1fa',
    category: 'Training',
    alt: 'A woman works out with battle ropes in a gym.',
    focalY: .43,
  },
  {
    id: '1777911045218-cd664d5ea632',
    category: 'Lifestyle',
    alt: 'A runner ties his shoes while sitting on an outdoor track.',
  },
  {
    id: '1540496905036-5937c10647cc',
    category: 'Gym',
    alt: 'Stationary bikes and a squat rack on a bright gym floor.',
  },
  {
    id: '1567013127542-490d757e51fc',
    category: 'People',
    alt: 'A close-up of an athlete leaning forward on the gym floor.',
    focalY: .43,
  },
  {
    id: '1549719386-74dfcbf7dbed',
    category: 'Training',
    alt: 'A close-up of black boxing gloves in a dim training space.',
  },
  {
    id: '1747292718361-c838a9968ec7',
    category: 'Lifestyle',
    alt: 'An overhead view of a salad with avocado, tomatoes, and cheese.',
  },
]

export function thumbnailUrl(photo: GalleryPhoto, width: number, ratio: number) {
  const height = Math.round(width / ratio)
  const focalY = photo.focalY ?? .5
  return `https://images.unsplash.com/photo-${photo.id}?w=${width}&h=${height}&fit=crop&crop=focalpoint&fp-y=${focalY}`
}

export function fullPhotoUrl(photo: GalleryPhoto, width: number) {
  return `https://images.unsplash.com/photo-${photo.id}?w=${width}&fit=max`
}
