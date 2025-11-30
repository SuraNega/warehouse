import { create } from 'zustand'
import type { ReceiptTransaction } from '../../types/storage/receiptTransaction'

interface ReceiptTransactionState {
  receiptTransactions: ReceiptTransaction[]
  currentTotalQuantity: number
  loading: boolean
  setReceiptTransactions: (transactions: ReceiptTransaction[]) => void
  setCurrentTotalQuantity: (quantity: number) => void
  setLoading: (loading: boolean) => void
  getTransactions: (receiptId: number) => Promise<void>
  addTransaction: (transaction: ReceiptTransaction) => Promise<void>
  updateTransaction: (id: number, transaction: ReceiptTransaction) => Promise<void>
  filterTransactions: (criteria: any) => Promise<void>
  reset: () => void
}

export const useReceiptTransactionStore = create<ReceiptTransactionState>((set, get) => ({
  receiptTransactions: [],
  currentTotalQuantity: 0,
  loading: false,

  setReceiptTransactions: (transactions: ReceiptTransaction[]) => set({ receiptTransactions: transactions }),

  setCurrentTotalQuantity: (quantity: number) => set({ currentTotalQuantity: quantity }),

  setLoading: (loading: boolean) => set({ loading }),

  getTransactions: async (receiptId: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get(`/cats_core/receipt_authorizations/${receiptId}/transactions`)
      // const total = response.data.reduce((sum, t) => sum + t.quantity, 0)
      // set({ receiptTransactions: response.data, currentTotalQuantity: total })
    } catch (error) {
      console.error('Error getting transactions:', error)
    } finally {
      set({ loading: false })
    }
  },

  addTransaction: async (transaction: ReceiptTransaction) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.post('/cats_core/receipt_transactions', { payload: transaction })
      // set(state => ({
      //   receiptTransactions: [...state.receiptTransactions, response.data],
      //   currentTotalQuantity: state.currentTotalQuantity + transaction.quantity
      // }))
    } catch (error) {
      console.error('Error adding transaction:', error)
    } finally {
      set({ loading: false })
    }
  },

  updateTransaction: async (id: number, transaction: ReceiptTransaction) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const prev = get().receiptTransactions.find(t => t.id === id)
      // const response = await api.put(`/cats_core/receipt_transactions/${id}`, { payload: transaction })
      // set(state => ({
      //   receiptTransactions: state.receiptTransactions.map(t => t.id === id ? response.data : t),
      //   currentTotalQuantity: state.currentTotalQuantity - (prev?.quantity || 0) + response.data.quantity
      // }))
    } catch (error) {
      console.error('Error updating transaction:', error)
    } finally {
      set({ loading: false })
    }
  },

  filterTransactions: async (criteria: any) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.post('/cats_core/receipt_transactions/filter', { q: criteria })
      // set({ receiptTransactions: response.data })
    } catch (error) {
      console.error('Error filtering transactions:', error)
    } finally {
      set({ loading: false })
    }
  },

  reset: () => set({ receiptTransactions: [], currentTotalQuantity: 0, loading: false })
}))