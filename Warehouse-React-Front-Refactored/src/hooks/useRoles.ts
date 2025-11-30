import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/api'
import type { Role } from '../types/userManagement/role'

// Query keys
export const roleKeys = {
  all: ['roles'] as const,
  lists: () => [...roleKeys.all, 'list'] as const,
  list: (filters: string) => [...roleKeys.lists(), filters] as const,
  details: () => [...roleKeys.all, 'detail'] as const,
  detail: (id: number) => [...roleKeys.details(), id] as const,
}

// API functions
const fetchRoles = async (): Promise<Role[]> => {
  const response = await api.get('/roles')
  return response.data
}

const createRole = async (role: Omit<Role, 'id'>): Promise<Role> => {
  const response = await api.post('/roles', role)
  return response.data
}

const updateRole = async (role: Role): Promise<Role> => {
  const response = await api.put(`/roles/${role.id}`, role)
  return response.data
}

const deleteRole = async (id: number): Promise<void> => {
  await api.delete(`/roles/${id}`)
}

// React Query hooks
export const useRoles = () => {
  return useQuery({
    queryKey: roleKeys.lists(),
    queryFn: fetchRoles,
  })
}

export const useCreateRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createRole,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: roleKeys.all })
    },
  })
}

export const useUpdateRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateRole,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: roleKeys.all })
      queryClient.setQueryData(roleKeys.detail(data.id!), data)
    },
  })
}

export const useDeleteRole = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteRole,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: roleKeys.all })
    },
  })
}