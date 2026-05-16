import { useQuery } from '@tanstack/react-query'
import { fetchUserProfile } from '@/features/courses/api/coursesApi'

export const USER_PROFILE_KEY = ['user-profile'] as const

export function useUserProfile() {
  return useQuery({
    queryKey: USER_PROFILE_KEY,
    queryFn: fetchUserProfile,
  })
}
