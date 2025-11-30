import { create } from 'zustand'
import type { Allocation } from '../../types/receipt/allocation'

interface AllocationState {
  allocations: Allocation[]
  loading: boolean
  setAllocations: (allocations: Allocation[]) => void
  setLoading: (loading: boolean) => void
  // Add more methods as needed
}

export const useAllocationStore = create<AllocationState>((set) => ({
  allocations: [],
  loading: false,
  setAllocations: (allocations: Allocation[]) => set({ allocations }),
  setLoading: (loading: boolean) => set({ loading }),
}))