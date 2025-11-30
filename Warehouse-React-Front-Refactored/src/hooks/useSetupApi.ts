import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/api'
import type { Location } from '../types/setup/location'
import type { Store } from '../types/setup/store'
import { toast } from 'react-toastify'

// Location Query keys
export const locationKeys = {
  all: ['locations'] as const,
  lists: () => [...locationKeys.all, 'list'] as const,
  list: (filters: Record<string, any>) => [...locationKeys.lists(), filters] as const,
  details: () => [...locationKeys.all, 'detail'] as const,
  detail: (id: number) => [...locationKeys.details(), id] as const,
}

// Store Query keys
export const storeKeys = {
  all: ['stores'] as const,
  lists: () => [...storeKeys.all, 'list'] as const,
  list: (warehouseId: number) => [...storeKeys.lists(), warehouseId] as const,
  details: () => [...storeKeys.all, 'detail'] as const,
  detail: (id: number) => [...storeKeys.details(), id] as const,
}

// Location API functions
const fetchLocations = async (params?: { location_type?: string; parent_id?: number }): Promise<Location[]> => {
  const response = await api.get('/locations', { params })
  return response.data.data || response.data
}

const createLocation = async (location: Location): Promise<Location> => {
  const response = await api.post('/locations', location)
  return response.data.data || response.data
}

const updateLocation = async ({ id, location }: { id: number; location: Partial<Location> }): Promise<Location> => {
  const response = await api.put(`/locations/${id}`, location)
  return response.data.data || response.data
}

const filterLocations = async (criteria: any): Promise<Location[]> => {
  const response = await api.get('/locations/filter', { params: criteria })
  return response.data.data || response.data
}

// Store API functions
const fetchStores = async (warehouseId: number): Promise<Store[]> => {
  const response = await api.get(`/stores?warehouse_id=${warehouseId}`)
  return response.data.data || response.data
}

const createStore = async (store: Store): Promise<Store> => {
  const response = await api.post('/stores', store)
  return response.data.data || response.data
}

const updateStore = async ({ id, store }: { id: number; store: Partial<Store> }): Promise<Store> => {
  const response = await api.put(`/stores/${id}`, store)
  return response.data.data || response.data
}

const fetchStoreKeepers = async (): Promise<any[]> => {
  const response = await api.get('/users/store-keepers')
  return response.data.data || response.data
}

const fetchCurrentUserWarehouses = async (userId: number): Promise<any[]> => {
  const response = await api.get(`/users/${userId}/warehouses`)
  return response.data.data || response.data
}

// Location React Query hooks
export const useLocations = (params?: { location_type?: string; parent_id?: number }) => {
  return useQuery({
    queryKey: locationKeys.list(params || {}),
    queryFn: () => fetchLocations(params),
    enabled: !!params,
  })
}

export const useCreateLocation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createLocation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: locationKeys.all })
      toast.success('Location created successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to create location')
    },
  })
}

export const useUpdateLocation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateLocation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: locationKeys.all })
      toast.success('Location updated successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to update location')
    },
  })
}

export const useFilterLocations = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: filterLocations,
    onSuccess: (data) => {
      queryClient.setQueryData(locationKeys.lists(), data)
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to filter locations')
    },
  })
}

// Store React Query hooks
export const useStores = (warehouseId: number) => {
  return useQuery({
    queryKey: storeKeys.list(warehouseId),
    queryFn: () => fetchStores(warehouseId),
    enabled: !!warehouseId,
  })
}

export const useCreateStore = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createStore,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storeKeys.all })
      toast.success('Store created successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to create store')
    },
  })
}

export const useUpdateStore = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateStore,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storeKeys.all })
      toast.success('Store updated successfully')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to update store')
    },
  })
}

export const useStoreKeepers = () => {
  return useQuery({
    queryKey: ['store-keepers'],
    queryFn: fetchStoreKeepers,
  })
}

export const useCurrentUserWarehouses = (userId: number) => {
  return useQuery({
    queryKey: ['user-warehouses', userId],
    queryFn: () => fetchCurrentUserWarehouses(userId),
    enabled: !!userId,
  })
}