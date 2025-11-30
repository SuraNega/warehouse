import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/api'
import type { RoundPlan } from '../types/dispatch/roundPlan'
import type { DispatchPlan } from '../types/dispatch/dispatchPlan'
import type { DispatchPlanItem } from '../types/dispatch/dispatchPlanItem'
import type { Dispatch } from '../types/dispatch/dispatch'
import type { DispatchAuthorization } from '../types/dispatch/dispatchAuthorization'
import { toast } from 'react-toastify'

// Query keys
export const dispatchKeys = {
  all: ['dispatch'] as const,
  roundPlans: () => [...dispatchKeys.all, 'roundPlans'] as const,
  roundPlan: (id: number) => [...dispatchKeys.roundPlans(), id] as const,
  dispatchPlans: () => [...dispatchKeys.all, 'dispatchPlans'] as const,
  dispatchPlan: (id: number) => [...dispatchKeys.dispatchPlans(), id] as const,
  dispatchPlanItems: () => [...dispatchKeys.all, 'dispatchPlanItems'] as const,
  dispatchPlanItem: (id: number) => [...dispatchKeys.dispatchPlanItems(), id] as const,
  dispatches: () => [...dispatchKeys.all, 'dispatches'] as const,
  dispatch: (id: number) => [...dispatchKeys.dispatches(), id] as const,
  dispatchAuthorizations: () => [...dispatchKeys.all, 'dispatchAuthorizations'] as const,
  dispatchAuthorization: (id: number) => [...dispatchKeys.dispatchAuthorizations(), id] as const,
}

// Round Plan API functions
const fetchRoundPlans = async (status?: string): Promise<RoundPlan[]> => {
  const params = status ? { q: { status_eq: status } } : {}
  const response = await api.post('/cats_core/round_plans/filter', { q: params })
  return response.data.data || response.data
}

const completeRoundPlan = async ({ id, payload }: { id: number; payload: Partial<RoundPlan> }): Promise<RoundPlan> => {
  const response = await api.put(`/cats_core/round_plans/${id}`, { payload })
  return response.data.data || response.data
}

// Dispatch Plan API functions
const fetchDispatchPlans = async (params?: any): Promise<DispatchPlan[]> => {
  const queryParams = params ? { q: params } : {}
  const response = await api.post('/cats_core/dispatch_plans/filter', { q: queryParams })
  return response.data.data || response.data
}

const createDispatchPlan = async (dispatchPlan: DispatchPlan): Promise<DispatchPlan> => {
  const response = await api.post('/cats_core/dispatch_plans', { payload: dispatchPlan })
  return response.data.data || response.data
}

const updateDispatchPlan = async ({ id, dispatchPlan }: { id: number; dispatchPlan: Partial<DispatchPlan> }): Promise<DispatchPlan> => {
  const response = await api.put(`/cats_core/dispatch_plans/${id}`, { payload: dispatchPlan })
  return response.data.data || response.data
}

const approveDispatchPlan = async (id: number): Promise<DispatchPlan> => {
  const response = await api.put(`/cats_core/dispatch_plans/${id}/approve`, {})
  return response.data.data || response.data
}

const generateDispatchPlan = async (params: any): Promise<any> => {
  const response = await api.post('/cats_core/dispatch_plans/generate', { payload: params })
  return response.data.data || response.data
}

const bulkCreateDispatchPlans = async (dispatchPlans: DispatchPlan[]): Promise<DispatchPlan[]> => {
  const response = await api.post('/cats_core/dispatch_plans/bulk_create', { payload: dispatchPlans })
  return response.data.data || response.data
}

// Dispatch Plan Item API functions
const fetchDispatchPlanItems = async (dispatchPlanId: number): Promise<DispatchPlanItem[]> => {
  const response = await api.get(`/cats_core/dispatch_plans/${dispatchPlanId}/dispatch_plan_items`)
  return response.data.data || response.data
}

const fetchDispatchPlan = async (id: number): Promise<DispatchPlan> => {
  const response = await api.get(`/cats_core/dispatch_plans/${id}`)
  return response.data.data || response.data
}

const createDispatchPlanItem = async (dispatchPlanItem: DispatchPlanItem): Promise<DispatchPlanItem> => {
  const response = await api.post('/cats_core/dispatch_plan_items', { payload: dispatchPlanItem })
  return response.data.data || response.data
}

const updateDispatchPlanItem = async ({ id, dispatchPlanItem }: { id: number; dispatchPlanItem: Partial<DispatchPlanItem> }): Promise<DispatchPlanItem> => {
  const response = await api.put(`/cats_core/dispatch_plan_items/${id}`, { payload: dispatchPlanItem })
  return response.data.data || response.data
}

const deleteDispatchPlanItem = async (id: number): Promise<void> => {
  await api.delete(`/cats_core/dispatch_plan_items/${id}`)
}

// Dispatch API functions
const fetchDispatches = async (params?: any): Promise<Dispatch[]> => {
  const queryParams = params ? { q: params } : {}
  const response = await api.post('/cats_core/dispatches/filter', { q: queryParams })
  return response.data.data || response.data
}

// Dispatch Authorization API functions
const fetchDispatchAuthorizations = async (dispatchId: number): Promise<DispatchAuthorization[]> => {
  const response = await api.get(`/cats_core/dispatches/${dispatchId}/dispatch_authorizations`)
  return response.data.data || response.data
}

const createDispatchAuthorization = async (authorization: DispatchAuthorization): Promise<DispatchAuthorization> => {
  const response = await api.post('/cats_core/dispatch_authorizations', { payload: authorization })
  return response.data.data || response.data
}

const updateDispatchAuthorization = async ({ id, authorization }: { id: number; authorization: Partial<DispatchAuthorization> }): Promise<DispatchAuthorization> => {
  const response = await api.put(`/cats_core/dispatch_authorizations/${id}`, { payload: authorization })
  return response.data.data || response.data
}


// Download functions
const downloadAuthorization = async (id: number): Promise<Blob> => {
  const response = await api.get(`/cats_core/dispatch_authorizations/${id}/download`, { responseType: 'blob' })
  return response.data
}

const downloadGIN = async (params: any): Promise<Blob> => {
  const response = await api.post('/cats_core/gin/download', { payload: params }, { responseType: 'blob' })
  return response.data
}

// React Query hooks

// Round Plan hooks
export const useRoundPlans = (status?: string) => {
  return useQuery({
    queryKey: [...dispatchKeys.roundPlans(), status],
    queryFn: () => fetchRoundPlans(status),
  })
}

export const useCompleteRoundPlan = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: completeRoundPlan,
    onSuccess: (data) => {
      // Remove the completed item from the cache
      queryClient.setQueryData(dispatchKeys.roundPlans(), (oldData: RoundPlan[] | undefined) => {
        if (!oldData) return oldData
        return oldData.filter(plan => plan.id !== data.id)
      })
      toast.success('Round plan completed successfully.')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to complete round plan')
    },
  })
}

// Dispatch Plan hooks
export const useDispatchPlans = (params?: any) => {
  return useQuery({
    queryKey: [...dispatchKeys.dispatchPlans(), params],
    queryFn: () => fetchDispatchPlans(params),
  })
}

export const useDispatchPlan = (id: number | undefined) => {
  return useQuery({
    queryKey: dispatchKeys.dispatchPlan(id!),
    queryFn: () => fetchDispatchPlan(id!),
    enabled: !!id,
  })
}

export const useCreateDispatchPlan = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createDispatchPlan,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: dispatchKeys.dispatchPlans() })
      toast.success('Dispatch plan created successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to create dispatch plan')
    },
  })
}

export const useUpdateDispatchPlan = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateDispatchPlan,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: dispatchKeys.dispatchPlans() })
      queryClient.setQueryData(dispatchKeys.dispatchPlan(data.id), data)
      toast.success('Dispatch plan updated successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to update dispatch plan')
    },
  })
}

export const useApproveDispatchPlan = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: approveDispatchPlan,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: dispatchKeys.dispatchPlans() })
      queryClient.setQueryData(dispatchKeys.dispatchPlan(data.id), data)
      toast.success('Dispatch plan approved successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to approve dispatch plan')
    },
  })
}

export const useGenerateDispatchPlan = () => {
  return useMutation({
    mutationFn: generateDispatchPlan,
    onSuccess: () => {
      toast.success('Dispatch plan generated successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to generate dispatch plan')
    },
  })
}

export const useBulkCreateDispatchPlans = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: bulkCreateDispatchPlans,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: dispatchKeys.dispatchPlans() })
      toast.success('Dispatch plans created successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to create dispatch plans')
    },
  })
}

// Dispatch Plan Item hooks
export const useDispatchPlanItems = (dispatchPlanId: number | undefined) => {
  return useQuery({
    queryKey: [...dispatchKeys.dispatchPlanItems(), dispatchPlanId],
    queryFn: () => fetchDispatchPlanItems(dispatchPlanId!),
    enabled: !!dispatchPlanId,
  })
}

export const useCreateDispatchPlanItem = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createDispatchPlanItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: dispatchKeys.dispatchPlanItems() })
      toast.success('Dispatch plan item created successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to create dispatch plan item')
    },
  })
}

export const useUpdateDispatchPlanItem = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateDispatchPlanItem,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: dispatchKeys.dispatchPlanItems() })
      queryClient.setQueryData(dispatchKeys.dispatchPlanItem(data.id), data)
      toast.success('Dispatch plan item updated successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to update dispatch plan item')
    },
  })
}

export const useDeleteDispatchPlanItem = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteDispatchPlanItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: dispatchKeys.dispatchPlanItems() })
      toast.success('Dispatch plan item deleted successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to delete dispatch plan item')
    },
  })
}

// Dispatch hooks
export const useDispatches = (params?: any) => {
  return useQuery({
    queryKey: [...dispatchKeys.dispatches(), params],
    queryFn: () => fetchDispatches(params),
  })
}

// Dispatch Authorization hooks
export const useDispatchAuthorizations = (dispatchId: number | undefined) => {
  return useQuery({
    queryKey: [...dispatchKeys.dispatchAuthorizations(), dispatchId],
    queryFn: () => fetchDispatchAuthorizations(dispatchId!),
    enabled: !!dispatchId,
  })
}

export const useCreateDispatchAuthorization = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createDispatchAuthorization,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: dispatchKeys.dispatchAuthorizations() })
      toast.success('Dispatch authorization created successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to create dispatch authorization')
    },
  })
}

export const useUpdateDispatchAuthorization = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateDispatchAuthorization,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: dispatchKeys.dispatchAuthorizations() })
      queryClient.setQueryData(dispatchKeys.dispatchAuthorization(data.id), data)
      toast.success('Dispatch authorization updated successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to update dispatch authorization')
    },
  })
}

// Download hooks
export const useDownloadAuthorization = () => {
  return useMutation({
    mutationFn: downloadAuthorization,
    onSuccess: (data) => {
      const url = window.URL.createObjectURL(data)
      const link = document.createElement('a')
      link.href = url
      link.download = 'authorization.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to download authorization')
    },
  })
}

export const useDownloadGIN = () => {
  return useMutation({
    mutationFn: downloadGIN,
    onSuccess: (data) => {
      const url = window.URL.createObjectURL(data)
      const link = document.createElement('a')
      link.href = url
      link.download = 'gin.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to download GIN')
    },
  })
}