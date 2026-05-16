import { useEffect } from 'react'
import type { CourseSection } from '@/types'
import { CourseCard } from '@/components/ui'
import { useHorizontalScroll } from '@/features/dashboard/hooks/useHorizontalScroll'
import styles from './CourseSectionRow.module.css'

interface CourseSectionRowProps {
  section: CourseSection
}

export function CourseSectionRow({ section }: CourseSectionRowProps) {
  const {
    scrollRef,
    canScrollPrev,
    canScrollNext,
    updateScrollState,
    scrollPrev,
    scrollNext,
  } = useHorizontalScroll()

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    updateScrollState()
    el.addEventListener('scroll', updateScrollState)
    window.addEventListener('resize', updateScrollState)
    return () => {
      el.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [scrollRef, updateScrollState, section.courses.length])

  if (section.courses.length === 0) return null

  return (
    <section className={styles.section} aria-labelledby={`section-${section.id}`}>
      <h2 id={`section-${section.id}`} className={styles.title}>
        {section.title}
      </h2>
      <div className={styles.rowWrap}>
        <button
          type="button"
          className={`${styles.arrow} ${styles.prev}`}
          onClick={scrollPrev}
          disabled={!canScrollPrev}
          aria-label="Anterior"
        >
          ‹
        </button>
        <div ref={scrollRef} className={styles.track}>
          {section.courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
        <button
          type="button"
          className={`${styles.arrow} ${styles.next}`}
          onClick={scrollNext}
          disabled={!canScrollNext}
          aria-label="Siguiente"
        >
          ›
        </button>
      </div>
    </section>
  )
}
