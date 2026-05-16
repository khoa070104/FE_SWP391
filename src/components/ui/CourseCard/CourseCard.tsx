import type { Course } from '@/types'
import { GradientBadge } from '@/components/ui/GradientBadge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import styles from './CourseCard.module.css'

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img src={course.imageUrl} alt="" className={styles.image} />
      </div>
      <div className={styles.content}>
        <ProgressBar progress={course.progress} className={styles.progress} />
        <h3 className={styles.title}>{course.title}</h3>
        <p className={styles.instructor}>{course.instructor}</p>
        <div className={styles.badgeWrap}>
          <GradientBadge type={course.type} />
        </div>
      </div>
    </article>
  )
}
