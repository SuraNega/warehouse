import { create } from 'zustand'
import type { Store } from '../../types/setup/store'

interface StoreState {
  stores: Store[]
  loading: boolean
  storeKeepers: any[]
  currentUserWarehouses: any[]
  setStores: (stores: Store[]) => void
  setLoading: (loading: boolean) => void
  setStoreKeepers: (storeKeepers: any[]) => void
  setCurrentUserWarehouses: (warehouses: any[]) => void
  getStores: (warehouseId: number) => Promise<void>
  addStore: (store: Store) => Promise<void>
  updateStore: (id: number, store: Partial<Store>) => Promise<void>
  getStoreKeepers: () => Promise<void>
  getCurrentUserWarehouses: (userId: number) => Promise<void>
  reset: () => void
}

export const useStoreStore = create<StoreState>((set, get) => ({
  stores: [],
  loading: false,
  storeKeepers: [],
  currentUserWarehouses: [],

  setStores: (stores: Store[]) => set({ stores }),

  setLoading: (loading: boolean) => set({ loading }),

  setStoreKeepers: (storeKeepers: any[]) => set({ storeKeepers }),

  setCurrentUserWarehouses: (warehouses: any[]) => set({ currentUserWarehouses: warehouses }),

  getStores: async (warehouseId: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get(`/stores?warehouse_id=${warehouseId}`)
      // set({ stores: response.data })
    } catch (error) {
      console.error('Error getting stores:', error)
    } finally {
      set({ loading: false })
    }
  },

  addStore: async (store: Store) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.post('/stores', store)
      // set(state => ({ stores: [...state.stores, response.data] }))
    } catch (error) {
      console.error('Error adding store:', error)
    } finally {
      set({ loading: false })
    }
  },

  updateStore: async (id: number, store: Partial<Store>) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.put(`/stores/${id}`, store)
      // set(state => ({
      //   stores: state.stores.map(s => s.id === id ? { ...s, ...response.data } : s)
      // }))
    } catch (error) {
      console.error('Error updating store:', error)
    } finally {
      set({ loading: false })
    }
  },

  getStoreKeepers: async () => {
    try {
      // TODO: implement API call
      // const response = await api.get('/users/store-keepers')
      // set({ storeKeepers: response.data })
    } catch (error) {
      console.error('Error getting store keepers:', error)
    }
  },

  getCurrentUserWarehouses: async (userId: number) => {
    try {
      // TODO: implement API call
      // const response = await api.get(`/users/${userId}/warehouses`)
      // set({ currentUserWarehouses: response.data })
    } catch (error) {
      console.error('Error getting user warehouses:', error)
    }
  },

  reset: () => set({
    stores: [],
    loading: false,
    storeKeepers: [],
    currentUserWarehouses: []
  })
}))