export const galleryCategories = ['All', 'Gym', 'People', 'Training', 'Lifestyle'] as const

export type GalleryCategory = (typeof galleryCategories)[number]
