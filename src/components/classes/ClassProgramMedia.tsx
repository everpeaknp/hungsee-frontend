import Image from 'next/image'
import VisibleTrainingFilm from '@/components/shared/VisibleTrainingFilm'
import type { TrainingProgram } from './classes-content'
import styles from './Classes.module.css'

export default function ClassProgramMedia({
  program, sizes,
}: {
  program: TrainingProgram
  sizes: string
}) {
  if (program.film) return <VisibleTrainingFilm film={program.film} className={styles.photoImage} />

  return (
    <Image
      src={program.photo.src}
      alt={program.photo.alt}
      fill
      sizes={sizes}
      className={styles.photoImage}
    />
  )
}
