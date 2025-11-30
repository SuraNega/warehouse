import { create } from 'zustand'
import type { Receipt } from '../../types/receipt/receipt'

interface ReceiptState {
  receipts: Receipt[]
  loading: boolean
  setReceipts: (receipts: Receipt[]) => void
  setLoading: (loading: boolean) => void
  // Add more methods as needed
}

export const useReceiptStore = create<ReceiptState>((set) => ({
  receipts: [],
  loading: false,
  setReceipts: (receipts: Receipt[]) => set({ receipts }),
  setLoading: (loading: boolean) => set({ loading }),
}))