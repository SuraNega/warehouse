import { create } from 'zustand'
import type { DispatchTransaction } from '../../types/report/dispatchTransaction'
import type { Stack } from '../../types/report/stack'

interface DispatchTransactionState {
  transactions: DispatchTransaction[]
  stacks: Stack[]
  selectedAuthorizationId: number | null
  remainingQuantity: number
  loading: boolean
  setTransactions: (transactions: DispatchTransaction[]) => void
  setStacks: (stacks: Stack[]) => void
  setSelectedAuthorizationId: (id: number | null) => void
  setRemainingQuantity: (quantity: number) => void
  setLoading: (loading: boolean) => void
  getTransactions: (authorizationId: number) => Promise<void>
  getStacks: (storeId: number) => Promise<void>
  createTransaction: (transaction: Omit<DispatchTransaction, 'id'>) => Promise<void>
  updateTransaction: (id: number, transaction: Partial<DispatchTransaction>) => Promise<void>
  deleteTransaction: (id: number) => Promise<void>
  validateTransactionQuantity: (quantity: number, stackId: number) => boolean
  calculateRemainingQuantity: () => number
  reset: () => void
}

export const useDispatchTransactionStore = create<DispatchTransactionState>((set, get) => ({
  transactions: [],
  stacks: [],
  selectedAuthorizationId: null,
  remainingQuantity: 0,
  loading: false,

  setTransactions: (transactions: DispatchTransaction[]) => set({ transactions }),

  setStacks: (stacks: Stack[]) => set({ stacks }),

  setSelectedAuthorizationId: (id: number | null) => set({ selectedAuthorizationId: id }),

  setRemainingQuantity: (quantity: number) => set({ remainingQuantity: quantity }),

  setLoading: (loading: boolean) => set({ loading }),

  getTransactions: async (authorizationId: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get('/dispatch-transactions', { params: { dispatch_authorization_id: authorizationId } })
      // set({ transactions: response.data })
    } catch (error) {
      console.error('Error getting dispatch transactions:', error)
    } finally {
      set({ loading: false })
    }
  },

  getStacks: async (storeId: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get('/stacks', { params: { store_id: storeId } })
      // set({ stacks: response.data })
    } catch (error) {
      console.error('Error getting stacks:', error)
    } finally {
      set({ loading: false })
    }
  },

  createTransaction: async (transaction: Omit<DispatchTransaction, 'id'>) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.post('/dispatch-transactions', transaction)
      // set(state => ({ transactions: [...state.transactions, response.data] }))
    } catch (error) {
      console.error('Error creating dispatch transaction:', error)
    } finally {
      set({ loading: false })
    }
  },

  updateTransaction: async (id: number, transaction: Partial<DispatchTransaction>) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.put(`/dispatch-transactions/${id}`, transaction)
      // set(state => ({
      //   transactions: state.transactions.map(t => t.id === id ? { ...t, ...response.data } : t)
      // }))
    } catch (error) {
      console.error('Error updating dispatch transaction:', error)
    } finally {
      set({ loading: false })
    }
  },

  deleteTransaction: async (id: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // await api.delete(`/dispatch-transactions/${id}`)
      // set(state => ({
      //   transactions: state.transactions.filter(t => t.id !== id)
      // }))
    } catch (error) {
      console.error('Error deleting dispatch transaction:', error)
    } finally {
      set({ loading: false })
    }
  },

  validateTransactionQuantity: (quantity: number, stackId: number) => {
    const { stacks } = get()
    const stack = stacks.find(s => s.id === stackId)
    return stack ? quantity <= stack.quantity : false
  },

  calculateRemainingQuantity: () => {
    const { transactions } = get()
    const totalTransacted = transactions.reduce((sum, t) => sum + t.quantity, 0)
    // TODO: Get authorized quantity from authorization
    const authorizedQuantity = 1000 // placeholder
    return Math.max(0, authorizedQuantity - totalTransacted)
  },

  reset: () => set({
    transactions: [],
    stacks: [],
    selectedAuthorizationId: null,
    remainingQuantity: 0,
    loading: false
  })
}))