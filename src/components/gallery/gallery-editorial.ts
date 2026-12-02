import { fullPhotoUrl, galleryPhotos } from './gallery-content'
import type { GalleryCategory, GalleryPhoto } from './gallery-content'

export type SpreadLayout = 'lead' | 'reverse' | 'pair' | 'trio' | 'wide'

type Spread = {
  layout: SpreadLayout
  photos: readonly GalleryPhoto[]
}

const byId = new Map(galleryPhotos.map(photo => [photo.id, photo]))

function selectPhotos(...ids: string[]) {
  return ids.map(id => {
    const photo = byId.get(id)
    if (!photo) throw new Error(`Unknown gallery photo: ${id}`)
    return photo
  })
}

export const openingPhotos = selectPhotos(
  '1517130038641-a774d04afb3c',
  '1758875569118-ca98d110a1fa',
)

export const panorama = selectPhotos('1571902943202-507ec2618e8f')[0]

export const beforePanorama: readonly Spread[] = [
  { layout: 'lead', photos: selectPhotos('1517836357463-d25dfeac3438', '1601422407692-ec4eeec1d9b3') },
  { layout: 'reverse', photos: selectPhotos('1567013127542-490d757e51fc', '1623874106686-5be2b325c8f1') },
]

export const inMotion: readonly Spread[] = [
  { layout: 'lead', photos: selectPhotos('1758875570080-331859e7418f', '1758875568628-12fc3376f433') },
  { layout: 'trio', photos: selectPhotos('1518611012118-696072aa579a', '1549719386-74dfcbf7dbed', '1603503363848-6952525df449') },
]

export const betweenSessions: readonly Spread[] = [
  { layout: 'trio', photos: selectPhotos('1759302354553-cf87ceb9135c', '1758599879133-e1f34aeccf63', '1777911045218-cd664d5ea632') },
  { layout: 'wide', photos: selectPhotos('1775993167571-cd1ff4cadada') },
]

export const exhibitionPhotos = [
  ...openingPhotos,
  ...beforePanorama.flatMap(spread => spread.photos),
  panorama,
  ...inMotion.flatMap(spread => spread.photos),
  ...betweenSessions.flatMap(spread => spread.photos),
]

export const categoryLabels: Record<GalleryCategory, string> = {
  All: 'All',
  Gym: 'Arena',
  People: 'Community',
  Training: 'Training',
  Lifestyle: 'Lifestyle',
}

const categoryEdits: Record<Exclude<GalleryCategory, 'All'>, readonly Spread[]> = {
  Gym: [
    { layout: 'pair', photos: selectPhotos('1623874106686-5be2b325c8f1', '1775993167571-cd1ff4cadada') },
    { layout: 'wide', photos: [panorama] },
  ],
  People: [
    { layout: 'lead', photos: selectPhotos('1517130038641-a774d04afb3c', '1567013127542-490d757e51fc') },
    { layout: 'trio', photos: selectPhotos('1758875570080-331859e7418f', '1518611012118-696072aa579a', '1603503363848-6952525df449') },
  ],
  Training: [
    { layout: 'lead', photos: selectPhotos('1517836357463-d25dfeac3438', '1601422407692-ec4eeec1d9b3') },
    { layout: 'trio', photos: selectPhotos('1758875569118-ca98d110a1fa', '1758875568628-12fc3376f433', '1549719386-74dfcbf7dbed') },
  ],
  Lifestyle: [
    { layout: 'trio', photos: selectPhotos('1759302354553-cf87ceb9135c', '1758599879133-e1f34aeccf63', '1777911045218-cd664d5ea632') },
  ],
}

export function categorySpreads(category: Exclude<GalleryCategory, 'All'>) {
  return categoryEdits[category]
}

const localPhotos: Record<string, string> = {
  '1517836357463-d25dfeac3438': '/images/arena/strength.webp',
  '1571902943202-507ec2618e8f': '/images/arena/equipment.webp',
  '1601422407692-ec4eeec1d9b3': '/images/arena/conditioning.webp',
}

export function galleryImage(photo: GalleryPhoto, width: number) {
  return localPhotos[photo.id] ?? fullPhotoUrl(photo, width)
}

export function gallerySourceSet(photo: GalleryPhoto, widths: readonly number[]) {
  if (localPhotos[photo.id]) return undefined
  return widths.map(width => `${galleryImage(photo, width)} ${width}w`).join(', ')
}
