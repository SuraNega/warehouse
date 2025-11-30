import { useQuery } from '@tanstack/react-query'
import api from '../api/api'
import type { FreeSpaceData } from '../types/spaceAvailability/freeSpace'

// Query keys
export const freeSpaceKeys = {
  all: ['free-space'] as const,
  hubs: () => [...freeSpaceKeys.all, 'hubs'] as const,
  hub: (hubId: number) => [...freeSpaceKeys.hubs(), hubId] as const,
  warehouses: () => [...freeSpaceKeys.all, 'warehouses'] as const,
  warehouse: (warehouseId: number) => [...freeSpaceKeys.warehouses(), warehouseId] as const,
  stores: () => [...freeSpaceKeys.all, 'stores'] as const,
  store: (storeId: number) => [...freeSpaceKeys.stores(), storeId] as const,
}

// API functions
const fetchHubFreeSpace = async (hubId: number): Promise<FreeSpaceData> => {
  const response = await api.get(`/hubs/${hubId}/space`)
  return response.data.data || response.data
}

const fetchWarehouseFreeSpace = async (warehouseId: number): Promise<FreeSpaceData> => {
  const response = await api.get(`/warehouses/${warehouseId}/space`)
  return response.data.data || response.data
}

const fetchStoreFreeSpace = async (storeId: number): Promise<FreeSpaceData> => {
  const response = await api.get(`/stores/${storeId}/space`)
  return response.data.data || response.data
}

// React Query hooks
export const useHubFreeSpace = (hubId: number) => {
  return useQuery({
    queryKey: freeSpaceKeys.hub(hubId),
    queryFn: () => fetchHubFreeSpace(hubId),
    enabled: !!hubId,
  })
}

export const useWarehouseFreeSpace = (warehouseId: number) => {
  return useQuery({
    queryKey: freeSpaceKeys.warehouse(warehouseId),
    queryFn: () => fetchWarehouseFreeSpace(warehouseId),
    enabled: !!warehouseId,
  })
}

export const useStoreFreeSpace = (storeId: number) => {
  return useQuery({
    queryKey: freeSpaceKeys.store(storeId),
    queryFn: () => fetchStoreFreeSpace(storeId),
    enabled: !!storeId,
  })
}