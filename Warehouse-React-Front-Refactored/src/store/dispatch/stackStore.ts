import { create } from 'zustand'
import type { Stack } from '../../types/report/stack'

interface StackState {
  stacks: Stack[]
  loading: boolean
  setStacks: (stacks: Stack[]) => void
  setLoading: (loading: boolean) => void
  getStacks: (storeId: number, commodityId?: number) => Promise<void>
  getStackById: (id: number) => Promise<void>
  updateStack: (id: number, stack: Partial<Stack>) => Promise<void>
  reset: () => void
}

export const useStackStore = create<StackState>((set, get) => ({
  stacks: [],
  loading: false,

  setStacks: (stacks: Stack[]) => set({ stacks }),

  setLoading: (loading: boolean) => set({ loading }),

  getStacks: async (storeId: number, commodityId?: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const params = { store_id: storeId }
      // if (commodityId) params.commodity_id = commodityId
      // const response = await api.get('/stacks', { params })
      // set({ stacks: response.data })
    } catch (error) {
      console.error('Error getting stacks:', error)
    } finally {
      set({ loading: false })
    }
  },

  getStackById: async (id: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get(`/stacks/${id}`)
      // set(state => ({
      //   stacks: state.stacks.map(s => s.id === id ? response.data : s)
      // }))
    } catch (error) {
      console.error('Error getting stack:', error)
    } finally {
      set({ loading: false })
    }
  },

  updateStack: async (id: number, stack: Partial<Stack>) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.put(`/stacks/${id}`, stack)
      // set(state => ({
      //   stacks: state.stacks.map(s => s.id === id ? { ...s, ...response.data } : s)
      // }))
    } catch (error) {
      console.error('Error updating stack:', error)
    } finally {
      set({ loading: false })
    }
  },

  reset: () => set({ stacks: [], loading: false })
}))