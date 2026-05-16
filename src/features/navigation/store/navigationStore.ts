import { create } from 'zustand'
import type { NavItemId } from '@/types'

interface NavigationState {
  activeItemId: NavItemId
  setActiveItem: (id: NavItemId) => void
}

export const useNavigationStore = create<NavigationState>((set) => ({
  activeItemId: 'programs',
  setActiveItem: (id) => set({ activeItemId: id }),
}))
