import { galleryPhotos, thumbnailUrl } from '@/components/gallery/gallery-content'

function galleryImage(id: string) {
  const photo = galleryPhotos.find(item => item.id === id)
  if (!photo) throw new Error(`Missing gallery photo: ${id}`)
  return thumbnailUrl(photo, 480, 1.5)
}

export const collagePhotos = [
  { src: galleryImage('1777911045218-cd664d5ea632') },
  { src: '/images/arena/conditioning.webp', grayscale: true },
  { src: galleryImage('1517130038641-a774d04afb3c') },
  { src: galleryImage('1758875569118-ca98d110a1fa') },
  { src: galleryImage('1758599879133-e1f34aeccf63') },

  { src: galleryImage('1758875568628-12fc3376f433'), grayscale: true },
  { src: galleryImage('1758875570080-331859e7418f') },
  { src: '/images/arena/strength.webp', grayscale: true },
  { src: '/images/arena/intro.webp' },
  { src: '/images/arena/equipment.webp', grayscale: true },

  { src: '/images/arena/movement.webp' },
  { src: galleryImage('1540496905036-5937c10647cc'), grayscale: true },
  { src: '/images/arena/floor.webp' },
  { src: galleryImage('1567013127542-490d757e51fc'), grayscale: true },
  { src: galleryImage('1623874106686-5be2b325c8f1') },
] as const
