import { create } from 'zustand'

interface UiState {
  isDarkTheme: boolean
  toggleTheme: () => void
}

export const useUiStore = create<UiState>((set) => ({
  isDarkTheme: true,
  toggleTheme: () => set((state) => ({ isDarkTheme: !state.isDarkTheme })),
}))
