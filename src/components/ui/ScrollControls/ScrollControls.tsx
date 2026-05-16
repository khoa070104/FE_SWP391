import styles from './ScrollControls.module.css'

interface ScrollControlsProps {
  onPrev: () => void
  onNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
}

export function ScrollControls({
  onPrev,
  onNext,
  canScrollPrev,
  canScrollNext,
}: ScrollControlsProps) {
  return (
    <>
      <button
        type="button"
        className={`${styles.arrow} ${styles.prev}`}
        onClick={onPrev}
        disabled={!canScrollPrev}
        aria-label="Anterior"
      >
        <ChevronIcon direction="left" />
      </button>
      <button
        type="button"
        className={`${styles.arrow} ${styles.next}`}
        onClick={onNext}
        disabled={!canScrollNext}
        aria-label="Siguiente"
      >
        <ChevronIcon direction="right" />
      </button>
    </>
  )
}

function ChevronIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d={direction === 'left' ? 'M15 6L9 12L15 18' : 'M9 6L15 12L9 18'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
