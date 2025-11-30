import { useQuery } from '@tanstack/react-query'
import api from '../api/api'
import type { Stack } from '../types/report/stack'
import type { ReceiptTransaction } from '../types/storage/receiptTransaction'
import type { DispatchTransaction } from '../types/report/dispatchTransaction'

// Query keys
export const stackKeys = {
  all: ['stacks'] as const,
  lists: () => [...stackKeys.all, 'list'] as const,
  list: (storeId: number, filters?: Record<string, any>) => [...stackKeys.lists(), storeId, filters] as const,
}

export const receiptTransactionKeys = {
  all: ['receipt-transactions'] as const,
  lists: () => [...receiptTransactionKeys.all, 'list'] as const,
  list: (criteria: Record<string, any>) => [...receiptTransactionKeys.lists(), criteria] as const,
}

export const dispatchTransactionKeys = {
  all: ['dispatch-transactions'] as const,
  lists: () => [...dispatchTransactionKeys.all, 'list'] as const,
  list: (criteria: Record<string, any>) => [...dispatchTransactionKeys.lists(), criteria] as const,
}

export const stackTransactionKeys = {
  all: ['stack-transactions'] as const,
  lists: () => [...stackTransactionKeys.all, 'list'] as const,
  list: (criteria: Record<string, any>) => [...stackTransactionKeys.lists(), criteria] as const,
}

// API functions
const fetchStacks = async (storeId: number, filters?: Record<string, any>): Promise<Stack[]> => {
  const params = { store_id: storeId, ...filters }
  const response = await api.get('/stacks', { params })
  return response.data.data || response.data
}

const fetchReceiptTransactions = async (criteria: Record<string, any>): Promise<ReceiptTransaction[]> => {
  const response = await api.get('/receipt-transactions', { params: criteria })
  return response.data.data || response.data
}

const fetchDispatchTransactions = async (criteria: Record<string, any>): Promise<DispatchTransaction[]> => {
  const response = await api.get('/dispatch-transactions', { params: criteria })
  return response.data.data || response.data
}

const fetchStackTransactions = async (criteria: Record<string, any>): Promise<any[]> => {
  const response = await api.get('/stack-transactions', { params: criteria })
  return response.data.data || response.data
}

const fetchCurrentUserStores = async (userId: number): Promise<any[]> => {
  const response = await api.get(`/users/${userId}/stores`)
  return response.data.data || response.data
}

// React Query hooks
export const useStacks = (storeId: number, filters?: Record<string, any>) => {
  return useQuery({
    queryKey: stackKeys.list(storeId, filters),
    queryFn: () => fetchStacks(storeId, filters),
    enabled: !!storeId,
  })
}

export const useReceiptTransactions = (criteria: Record<string, any>) => {
  return useQuery({
    queryKey: receiptTransactionKeys.list(criteria),
    queryFn: () => fetchReceiptTransactions(criteria),
    enabled: !!criteria && Object.keys(criteria).length > 0,
  })
}

export const useDispatchTransactions = (criteria: Record<string, any>) => {
  return useQuery({
    queryKey: dispatchTransactionKeys.list(criteria),
    queryFn: () => fetchDispatchTransactions(criteria),
    enabled: !!criteria && Object.keys(criteria).length > 0,
  })
}

export const useStackTransactions = (criteria: Record<string, any>) => {
  return useQuery({
    queryKey: stackTransactionKeys.list(criteria),
    queryFn: () => fetchStackTransactions(criteria),
    enabled: !!criteria && Object.keys(criteria).length > 0,
  })
}

export const useCurrentUserStores = (userId: number) => {
  return useQuery({
    queryKey: ['user-stores', userId],
    queryFn: () => fetchCurrentUserStores(userId),
    enabled: !!userId,
  })
}