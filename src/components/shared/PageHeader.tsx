/* eslint-disable @next/next/no-img-element -- Render the existing Unsplash crop directly. */
import type { ReactNode } from 'react'
import styles from './PageHeader.module.css'

type PageHeaderProps = {
  title: string
  description?: string
  action?: ReactNode
  photo?: { src: string; width: number; height: number }
}

export default function PageHeader({ title, description, action, photo }: PageHeaderProps) {
  return (
    <header className={styles.header} data-photo={photo ? '' : undefined}>
      {photo && (
        <img
          className={styles.photo}
          src={photo.src}
          alt=""
          width={photo.width}
          height={photo.height}
          fetchPriority="high"
        />
      )}
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Monster Gym · Pokhara</p>
        <h1>{title}</h1>
        {description && <p className={styles.description}>{description}</p>}
        {action}
      </div>
    </header>
  )
}
