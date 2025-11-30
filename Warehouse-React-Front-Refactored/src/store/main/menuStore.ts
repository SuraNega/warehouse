import { create } from 'zustand'
import type { Menu } from '../../types/main/menu'
import { useAuthStore } from '../auth/authStore'
import { getMenuItems, hasRouteAccess, routeConfig } from '../../config/routes'

interface MenuState {
  menus: Menu[]
  loading: boolean
  setMenus: (menus: Menu[]) => void
  setLoading: (loading: boolean) => void
  fetchMenus: () => Promise<void>
  getFilteredMenus: () => Menu[]
}

export const useMenuStore = create<MenuState>((set, get) => ({
  menus: [],
  loading: false,

  setMenus: (menus: Menu[]) => set({ menus }),

  setLoading: (loading: boolean) => set({ loading }),

  fetchMenus: async () => {
    set({ loading: true })
    try {
      // Get menu items from route config
      const menuRoutes = getMenuItems(routeConfig)
      const allMenus: Menu[] = menuRoutes.map(route => ({
        label: route.title,
        icon: route.icon || '',
        path: `/main/${route.path}`,
        key: route.key
      }))
      set({ menus: allMenus })
    } catch (error) {
      console.error('Error fetching menus:', error)
    } finally {
      set({ loading: false })
    }
  },

  getFilteredMenus: () => {
    const user = useAuthStore.getState().user
    if (!user || !user.role_id) return []

    // Get menu routes from config
    const menuRoutes = getMenuItems(routeConfig)

    // Filter based on user access
    const filteredRoutes = menuRoutes.filter(route =>
      hasRouteAccess(route, user.role_id, user.store_id, user.stores)
    )

    // Convert to menu format
    return filteredRoutes.map(route => ({
      label: route.title,
      icon: route.icon || '',
      path: `/main/${route.path}`,
      key: route.key
    }))
  }
}))