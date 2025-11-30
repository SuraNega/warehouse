import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/api'
import { toast } from 'react-toastify'

// Query keys
export const storageKeys = {
  all: ['storage'] as const,
  stackTransactions: () => [...storageKeys.all, 'stackTransactions'] as const,
  stackTransaction: (id: number) => [...storageKeys.stackTransactions(), id] as const,
  inventoryAdjustments: () => [...storageKeys.all, 'inventoryAdjustments'] as const,
  inventoryAdjustment: (id: number) => [...storageKeys.inventoryAdjustments(), id] as const,
  locations: () => [...storageKeys.all, 'locations'] as const,
  commodities: () => [...storageKeys.all, 'commodities'] as const,
}

// Types
export interface StackTransaction {
  id?: number
  source_location_id: number
  destination_location_id: number
  commodity_id: number
  quantity: number
  reason: string
  transaction_date: string
  performed_by: string
}

export interface InventoryAdjustment {
  id?: number
  commodity_id: number
  location_id: number
  adjustment_type: 'add' | 'remove'
  quantity: number
  reason: string
  adjustment_date: string
  performed_by: string
}

export interface Location {
  id: number
  name: string
  zone: string
  capacity: number
  current_stock: { [commodityId: number]: number }
}

export interface Commodity {
  id: number
  name: string
  unit: string
  current_stock: number
}

// API functions
const fetchStackTransactions = async (): Promise<StackTransaction[]> => {
  const response = await api.get('/api/stack-transactions')
  return response.data
}

const createStackTransaction = async (transaction: StackTransaction): Promise<StackTransaction> => {
  const response = await api.post('/api/stack-transactions', transaction)
  return response.data
}

const fetchInventoryAdjustments = async (): Promise<InventoryAdjustment[]> => {
  const response = await api.get('/api/inventory-adjustments')
  return response.data
}

const createInventoryAdjustment = async (adjustment: InventoryAdjustment): Promise<InventoryAdjustment> => {
  const response = await api.post('/api/inventory-adjustments', adjustment)
  return response.data
}

const fetchLocations = async (): Promise<Location[]> => {
  const response = await api.get('/api/locations')
  return response.data
}

const fetchCommodities = async (): Promise<Commodity[]> => {
  const response = await api.get('/api/commodities')
  return response.data
}

// React Query hooks

// Stack Transaction hooks
export const useStackTransactions = () => {
  return useQuery({
    queryKey: storageKeys.stackTransactions(),
    queryFn: fetchStackTransactions,
  })
}

export const useCreateStackTransaction = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createStackTransaction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storageKeys.stackTransactions() })
      queryClient.invalidateQueries({ queryKey: storageKeys.locations() })
      toast.success('Stack transaction completed successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to complete stack transaction')
    },
  })
}

// Inventory Adjustment hooks
export const useInventoryAdjustments = () => {
  return useQuery({
    queryKey: storageKeys.inventoryAdjustments(),
    queryFn: fetchInventoryAdjustments,
  })
}

export const useCreateInventoryAdjustment = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createInventoryAdjustment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storageKeys.inventoryAdjustments() })
      queryClient.invalidateQueries({ queryKey: storageKeys.commodities() })
      queryClient.invalidateQueries({ queryKey: storageKeys.locations() })
      toast.success('Inventory adjustment completed successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to complete inventory adjustment')
    },
  })
}

// Location and Commodity hooks
export const useLocations = () => {
  return useQuery({
    queryKey: storageKeys.locations(),
    queryFn: fetchLocations,
  })
}

export const useCommodities = () => {
  return useQuery({
    queryKey: storageKeys.commodities(),
    queryFn: fetchCommodities,
  })
}