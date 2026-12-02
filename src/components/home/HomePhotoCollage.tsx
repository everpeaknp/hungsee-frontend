import PhotoCollage from './PhotoCollage'
import { collagePhotos } from './home-collage-photos'
import styles from './HomePhotoCollage.module.css'

export default function HomePhotoCollage() {
  return (
    <section className={styles.section} aria-labelledby="home-collage-title">
      <PhotoCollage
        photos={collagePhotos}
        heading={{ id: 'home-collage-title', opening: 'Training alone?', closing: 'Not at Monster.' }}
      />
    </section>
  )
}
