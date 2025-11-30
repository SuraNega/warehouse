import { create } from 'zustand'
import type { InventoryAdjustment } from '../../types/storage/inventoryAdjustment'

interface InventoryAdjustmentState {
  inventoryAdjustments: InventoryAdjustment[]
  loading: boolean
  setInventoryAdjustments: (adjustments: InventoryAdjustment[]) => void
  setLoading: (loading: boolean) => void
  addAdjustment: (adjustment: InventoryAdjustment) => Promise<void>
  updateAdjustment: (id: number, adjustment: InventoryAdjustment) => Promise<void>
  filterAdjustments: (criteria: any) => Promise<void>
  commitAdjustment: (id: number) => Promise<void>
  reset: () => void
}

export const useInventoryAdjustmentStore = create<InventoryAdjustmentState>((set, get) => ({
  inventoryAdjustments: [],
  loading: false,

  setInventoryAdjustments: (adjustments: InventoryAdjustment[]) => set({ inventoryAdjustments: adjustments }),

  setLoading: (loading: boolean) => set({ loading }),

  addAdjustment: async (adjustment: InventoryAdjustment) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.post('/cats_core/inventory_adjustments', { payload: adjustment })
      // set(state => ({ inventoryAdjustments: [...state.inventoryAdjustments, response.data] }))
    } catch (error) {
      console.error('Error adding adjustment:', error)
    } finally {
      set({ loading: false })
    }
  },

  updateAdjustment: async (id: number, adjustment: InventoryAdjustment) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.put(`/cats_core/inventory_adjustments/${id}`, { payload: adjustment })
      // set(state => ({
      //   inventoryAdjustments: state.inventoryAdjustments.map(a => a.id === id ? response.data : a)
      // }))
    } catch (error) {
      console.error('Error updating adjustment:', error)
    } finally {
      set({ loading: false })
    }
  },

  filterAdjustments: async (criteria: any) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.post('/cats_core/inventory_adjustments/filter', { q: criteria })
      // set({ inventoryAdjustments: response.data })
    } catch (error) {
      console.error('Error filtering adjustments:', error)
    } finally {
      set({ loading: false })
    }
  },

  commitAdjustment: async (id: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.post(`/cats_core/inventory_adjustments/${id}/commit`)
      // set(state => ({
      //   inventoryAdjustments: state.inventoryAdjustments.map(a => a.id === id ? response.data : a)
      // }))
    } catch (error) {
      console.error('Error committing adjustment:', error)
    } finally {
      set({ loading: false })
    }
  },

  reset: () => set({ inventoryAdjustments: [], loading: false })
}))