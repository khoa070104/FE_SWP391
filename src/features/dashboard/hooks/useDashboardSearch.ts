import { useMemo, useState } from 'react'
import type { Course, CourseSection } from '@/types'

const matchesQuery = (course: Course, query: string): boolean => {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return (
    course.title.toLowerCase().includes(q) ||
    course.instructor.toLowerCase().includes(q)
  )
}

export function useDashboardSearch(sections: CourseSection[] | undefined) {
  const [query, setQuery] = useState('')

  const filteredSections = useMemo(() => {
    if (!sections) return []
    return sections.map((section) => ({
      ...section,
      courses: section.courses.filter((c) => matchesQuery(c, query)),
    }))
  }, [sections, query])

  return { query, setQuery, filteredSections }
}
