import type { CourseSection } from '@/types'

const IMG = {
  c1: 'https://www.figma.com/api/mcp/asset/c3fe571c-6407-4468-823a-a0254be176f2',
  c2: 'https://www.figma.com/api/mcp/asset/f60f4f8a-4b37-4ddc-8122-9f0a54c07e10',
  c3: 'https://www.figma.com/api/mcp/asset/1562b265-bbf2-4d43-8c41-f72e498cfcd9',
  d1: 'https://www.figma.com/api/mcp/asset/99b7242c-1754-4da8-96e3-6cf3bb75bf99',
  c4: 'https://www.figma.com/api/mcp/asset/d8b196c6-7844-4f75-899c-d64dd39e1044',
  w1: 'https://www.figma.com/api/mcp/asset/4b22b1ab-09a0-4588-9936-32d789beca6a',
  w2: 'https://www.figma.com/api/mcp/asset/9345ab6c-1504-4586-9c30-eab1a5c1e9ff',
}

const MOCK_SECTIONS: CourseSection[] = [
  {
    id: 'continue-learning',
    title: 'Continua aprendiendo',
    courses: [
      {
        id: 'cl-1',
        title: 'Nombre del curso puede ser multi líneas.',
        instructor: 'Nombre del profesor',
        imageUrl: IMG.c1,
        progress: 50,
        type: 'curso',
      },
      {
        id: 'cl-2',
        title: 'Nombre del curso puede ser multi líneas.',
        instructor: 'Nombre del profesor',
        imageUrl: IMG.c2,
        progress: 70,
        type: 'curso',
      },
      {
        id: 'cl-3',
        title: 'Nombre del curso puede ser multi líneas.',
        instructor: 'Nombre del profesor',
        imageUrl: IMG.c3,
        progress: 20,
        type: 'curso',
      },
    ],
  },
  {
    id: 'learn-new',
    title: 'Aprende algo nuevo',
    courses: [
      {
        id: 'ln-1',
        title: 'Nombre del diplomado puede ser multi líneas.',
        instructor: 'Nombre del profesor',
        imageUrl: IMG.d1,
        progress: 30,
        type: 'diplomado',
      },
      {
        id: 'ln-2',
        title: 'Nombre del curso puede ser multi líneas.',
        instructor: 'Nombre del profesor',
        imageUrl: IMG.c4,
        progress: 90,
        type: 'curso',
      },
      {
        id: 'ln-3',
        title: 'Nombre del diplomado puede ser multi líneas.',
        instructor: 'Nombre del profesor',
        imageUrl: IMG.d1,
        progress: 0,
        type: 'diplomado',
      },
    ],
  },
  {
    id: 'watch-again',
    title: 'Vuelve a ver',
    courses: [
      {
        id: 'wa-1',
        title: 'Nombre del curso puede ser multi líneas.',
        instructor: 'Nombre del profesor',
        imageUrl: IMG.w1,
        progress: 100,
        type: 'curso',
      },
      {
        id: 'wa-2',
        title: 'Nombre del curso puede ser multi líneas.',
        instructor: 'Nombre del profesor',
        imageUrl: IMG.w2,
        progress: 100,
        type: 'curso',
      },
    ],
  },
]

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function fetchCourseSections(): Promise<CourseSection[]> {
  await delay(300)
  return MOCK_SECTIONS
}

export async function fetchUserProfile() {
  await delay(200)
  return {
    name: 'Nombre de Usuario',
    role: 'Cargo de Usuario',
    avatarUrl:
      'https://www.figma.com/api/mcp/asset/c3fe571c-6407-4468-823a-a0254be176f2',
  }
}
