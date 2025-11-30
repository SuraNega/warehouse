import { create } from 'zustand'
import type { StackTransaction } from '../../types/storage/stackTransaction'

interface StackTransactionState {
  stackTransactions: StackTransaction[]
  loading: boolean
  setStackTransactions: (transactions: StackTransaction[]) => void
  setLoading: (loading: boolean) => void
  filterTransactions: (criteria: any) => Promise<void>
  addTransaction: (transaction: StackTransaction) => Promise<void>
  updateTransaction: (id: number, transaction: Partial<StackTransaction>) => Promise<void>
  commitTransaction: (id: number) => Promise<void>
  reset: () => void
}

export const useStackTransactionStore = create<StackTransactionState>((set, get) => ({
  stackTransactions: [],
  loading: false,

  setStackTransactions: (transactions: StackTransaction[]) => set({ stackTransactions: transactions }),

  setLoading: (loading: boolean) => set({ loading }),

  filterTransactions: async (criteria: any) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.post('/cats_core/stack_transactions/filter', { q: criteria })
      // set({ stackTransactions: response.data })
    } catch (error) {
      console.error('Error filtering transactions:', error)
    } finally {
      set({ loading: false })
    }
  },

  addTransaction: async (transaction: StackTransaction) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.post('/cats_core/stack_transactions', { payload: transaction })
      // set(state => ({ stackTransactions: [...state.stackTransactions, response.data] }))
    } catch (error) {
      console.error('Error adding transaction:', error)
    } finally {
      set({ loading: false })
    }
  },

  updateTransaction: async (id: number, transaction: Partial<StackTransaction>) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.put(`/cats_core/stack_transactions/${id}`, { payload: transaction })
      // set(state => ({
      //   stackTransactions: state.stackTransactions.map(t => t.id === id ? { ...t, ...response.data } : t)
      // }))
    } catch (error) {
      console.error('Error updating transaction:', error)
    } finally {
      set({ loading: false })
    }
  },

  commitTransaction: async (id: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.post(`/cats_core/stack_transactions/${id}/commit`)
      // set(state => ({
      //   stackTransactions: state.stackTransactions.map(t => t.id === id ? response.data : t)
      // }))
    } catch (error) {
      console.error('Error committing transaction:', error)
    } finally {
      set({ loading: false })
    }
  },

  reset: () => set({ stackTransactions: [], loading: false })
}))