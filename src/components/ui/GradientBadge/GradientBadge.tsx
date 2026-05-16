import type { CourseType } from '@/types'
import styles from './GradientBadge.module.css'

interface GradientBadgeProps {
  type: CourseType
}

const LABELS: Record<CourseType, string> = {
  curso: 'Curso',
  diplomado: 'Diplomado',
}

export function GradientBadge({ type }: GradientBadgeProps) {
  return (
    <span
      className={`${styles.badge} ${type === 'diplomado' ? styles.diploma : styles.course}`}
    >
      {LABELS[type]}
    </span>
  )
}
