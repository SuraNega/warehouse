import { create } from 'zustand'
import type { Stack } from '../../types/report/stack'
import type { ReceiptTransaction } from '../../types/storage/receiptTransaction'
import type { DispatchTransaction } from '../../types/report/dispatchTransaction'

interface StackCardReportState {
  stacks: Stack[]
  receiptTransactions: ReceiptTransaction[]
  dispatchTransactions: DispatchTransaction[]
  selectedStore: any
  selectedStack: Stack | null
  selectedStackStatus: string
  balance: number
  loading: boolean
  setStacks: (stacks: Stack[]) => void
  setReceiptTransactions: (transactions: ReceiptTransaction[]) => void
  setDispatchTransactions: (transactions: DispatchTransaction[]) => void
  setSelectedStore: (store: any) => void
  setSelectedStack: (stack: Stack | null) => void
  setSelectedStackStatus: (status: string) => void
  setBalance: (balance: number) => void
  setLoading: (loading: boolean) => void
  getStacks: (storeId: number, filters?: any) => Promise<void>
  getReceiptTransactions: (stackId: number) => Promise<void>
  getDispatchTransactions: (stackId: number) => Promise<void>
  getStackToStackTransactions: (criteria: any, type: string) => Promise<void>
  reset: () => void
}

export const useStackCardReportStore = create<StackCardReportState>((set, get) => ({
  stacks: [],
  receiptTransactions: [],
  dispatchTransactions: [],
  selectedStore: null,
  selectedStack: null,
  selectedStackStatus: '',
  balance: 0,
  loading: false,

  setStacks: (stacks: Stack[]) => set({ stacks }),

  setReceiptTransactions: (transactions: ReceiptTransaction[]) => set({ receiptTransactions: transactions }),

  setDispatchTransactions: (transactions: DispatchTransaction[]) => set({ dispatchTransactions: transactions }),

  setSelectedStore: (store: any) => set({ selectedStore: store }),

  setSelectedStack: (stack: Stack | null) => set({ selectedStack: stack }),

  setSelectedStackStatus: (status: string) => set({ selectedStackStatus: status }),

  setBalance: (balance: number) => set({ balance }),

  setLoading: (loading: boolean) => set({ loading }),

  getStacks: async (_storeId: number, _filters?: any) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get(`/stacks?store_id=${storeId}`, { params: filters })
      // set({ stacks: response.data })
    } catch (error) {
      console.error('Error getting stacks:', error)
    } finally {
      set({ loading: false })
    }
  },

  getReceiptTransactions: async (_stackId: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const criteria = { destination_id_eq: stackId, status_eq: 'Committed' }
      // const response = await api.get('/receipt-transactions', { params: criteria })
      // set({ receiptTransactions: response.data })
    } catch (error) {
      console.error('Error getting receipt transactions:', error)
    } finally {
      set({ loading: false })
    }
  },

  getDispatchTransactions: async (_stackId: number) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const criteria = { source_id_eq: stackId, status_eq: 'Committed' }
      // const response = await api.get('/dispatch-transactions', { params: criteria })
      // set({ dispatchTransactions: response.data })
    } catch (error) {
      console.error('Error getting dispatch transactions:', error)
    } finally {
      set({ loading: false })
    }
  },

  getStackToStackTransactions: async (_criteria: any, _type: string) => {
    set({ loading: true })
    try {
      // TODO: implement API call
      // const response = await api.get('/stack-transactions', { params: criteria })
      // const transactions = response.data.map((t: any) => ({
      //   ...t,
      //   receipt_number: 'STACK_TRANS',
      //   reference_no: 'STACK_TRANS'
      // }))
      // if (type === 'receipt') {
      //   set(state => ({
      //     receiptTransactions: [...state.receiptTransactions, ...transactions]
      //   }))
      // } else {
      //   set(state => ({
      //     dispatchTransactions: [...state.dispatchTransactions, ...transactions]
      //   }))
      // }
    } catch (error) {
      console.error('Error getting stack to stack transactions:', error)
    } finally {
      set({ loading: false })
    }
  },

  reset: () => set({
    stacks: [],
    receiptTransactions: [],
    dispatchTransactions: [],
    selectedStore: null,
    selectedStack: null,
    selectedStackStatus: '',
    balance: 0,
    loading: false
  })
}))