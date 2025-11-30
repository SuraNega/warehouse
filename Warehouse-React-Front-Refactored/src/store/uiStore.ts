import { create } from 'zustand'

interface UiState {
  sidebarOpen: boolean
  loading: boolean
  theme: 'light' | 'dark'
  setSidebarOpen: (open: boolean) => void
  setLoading: (loading: boolean) => void
  setTheme: (theme: 'light' | 'dark') => void
  toggleSidebar: () => void
}

export const useUiStore = create<UiState>((set, get) => ({
  sidebarOpen: true,
  loading: false,
  theme: 'light',

  setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),

  setLoading: (loading: boolean) => set({ loading }),

  setTheme: (theme: 'light' | 'dark') => set({ theme }),

  toggleSidebar: () => set({ sidebarOpen: !get().sidebarOpen })
}))