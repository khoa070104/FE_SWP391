import { formatProgress } from '@/utils'
import styles from './ProgressBar.module.css'

interface ProgressBarProps {
  progress: number
  className?: string
}

export function ProgressBar({ progress, className }: ProgressBarProps) {
  const safeProgress = Math.min(100, Math.max(0, progress))

  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')}>
      <span className={styles.label}>{formatProgress(safeProgress)}</span>
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{ width: `${safeProgress}%` }}
          role="progressbar"
          aria-valuenow={safeProgress}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  )
}
