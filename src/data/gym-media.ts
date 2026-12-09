export function gymPhoto(name: string) {
  return `/images/gallery/${name}.webp`
}

export type TrainingMedia = {
  poster: string
  video?: string
  detail?: { video: string; width: number; height: number; maxScale: number }
}

export type TrainingFilm = TrainingMedia & { video: string }
export type ResponsiveTrainingMedia = { desktop: TrainingMedia; mobile?: TrainingMedia }

export function trainingClip(name: string): TrainingFilm {
  return {
    poster: `/images/posters/${name}.webp`,
    video: `/videos/training/${name}.mp4`,
  }
}

export function qualityTrainingClip(name: string, [width, height]: [number, number], detailName = `${name}-v2`, maxScale = 1.1): TrainingFilm {
  return {
    ...trainingClip(name),
    detail: { video: trainingClip(detailName).video, width, height, maxScale },
  }
}
