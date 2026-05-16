export type CourseType = 'curso' | 'diplomado'

export interface Course {
  id: string
  title: string
  instructor: string
  imageUrl: string
  progress: number
  type: CourseType
}

export type CourseSectionId =
  | 'continue-learning'
  | 'learn-new'
  | 'watch-again'

export interface CourseSection {
  id: CourseSectionId
  title: string
  courses: Course[]
}
