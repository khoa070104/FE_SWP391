import { useQuery } from '@tanstack/react-query'
import { fetchCourseSections } from '@/features/courses/api/coursesApi'

export const COURSE_SECTIONS_KEY = ['course-sections'] as const

export function useCourseSections() {
  return useQuery({
    queryKey: COURSE_SECTIONS_KEY,
    queryFn: fetchCourseSections,
  })
}
