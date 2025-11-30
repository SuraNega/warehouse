import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/api'
import type { Receipt } from '../types/receipt/receipt'
import type { ReceiptAuthorization } from '../types/receipt/receiptAuthorization'
import { toast } from 'react-toastify'

// Query keys
export const receiptKeys = {
  all: ['receipts'] as const,
  lists: () => [...receiptKeys.all, 'list'] as const,
  list: () => [...receiptKeys.lists()] as const,
  details: () => [...receiptKeys.all, 'detail'] as const,
  detail: (id: number) => [...receiptKeys.details(), id] as const,
}

export const receiptAuthorizationKeys = {
  all: ['receiptAuthorizations'] as const,
  lists: () => [...receiptAuthorizationKeys.all, 'list'] as const,
  list: () => [...receiptAuthorizationKeys.lists()] as const,
  details: () => [...receiptAuthorizationKeys.all, 'detail'] as const,
  detail: (id: number) => [...receiptAuthorizationKeys.details(), id] as const,
}

// API functions
const fetchReceipts = async (): Promise<Receipt[]> => {
  const response = await api.get('/api/receipts')
  return response.data
}

const fetchReceipt = async (id: number): Promise<Receipt> => {
  const response = await api.get(`/api/receipts/${id}`)
  return response.data
}

const createReceipt = async (receipt: Omit<Receipt, 'id'>): Promise<Receipt> => {
  const response = await api.post('/api/receipts', receipt)
  return response.data
}

const fetchReceiptAuthorizations = async (): Promise<ReceiptAuthorization[]> => {
  const response = await api.get('/api/receipt_authorizations')
  return response.data
}

// React Query hooks
export const useReceipts = () => {
  return useQuery({
    queryKey: receiptKeys.list(),
    queryFn: fetchReceipts,
  })
}

export const useReceipt = (id: number) => {
  return useQuery({
    queryKey: receiptKeys.detail(id),
    queryFn: () => fetchReceipt(id),
    enabled: !!id,
  })
}

export const useCreateReceipt = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createReceipt,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: receiptKeys.all })
      toast.success('Receipt created successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to create receipt')
    },
  })
}

export const useReceiptAuthorizations = () => {
  return useQuery({
    queryKey: receiptAuthorizationKeys.list(),
    queryFn: fetchReceiptAuthorizations,
  })
}